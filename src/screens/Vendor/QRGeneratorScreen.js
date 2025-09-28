import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import {
  TextInput,
  Button,
  Card,
  Title,
  Paragraph,
  Chip,
  ActivityIndicator,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import UniversalIcon from '../../components/common/UniversalIcon';
import QRCode from 'react-native-qrcode-svg';

const { width } = Dimensions.get('window');

import { useAuth } from '../../contexts/AuthContext';
import { useTranslation } from '../../i18n';
import { colors, spacing, typography, shadows } from '../../config/theme';

const QRGeneratorScreen = () => {
  const { user } = useAuth();
  const { t } = useTranslation();
  const [isGenerating, setIsGenerating] = useState(false);
  const [formData, setFormData] = useState({
    vendorId: user?.userId || 'VENDOR001',
    productType: '',
    componentId: '',
    serialNumber: '',
    manufacturingDate: new Date().toISOString().split('T')[0],
    expiryDate: '',
    qualityNotes: '',
  });
  const [generatedQR, setGeneratedQR] = useState(null);

  const productTypes = [
    { id: 'ECLP', name: 'Elastic Rail Clips', icon: 'attach-file' },
    { id: 'RPDS', name: 'Rail Pads', icon: 'layers' },
    { id: 'RLNR', name: 'Rail Liners', icon: 'straighten' },
    { id: 'INSL', name: 'Rail Insulators', icon: 'electrical-services' },
    { id: 'TBLT', name: 'Track Bolts', icon: 'construction' },
    { id: 'SLPR', name: 'Sleepers', icon: 'crop-landscape' },
  ];

  const generateAlphanumericKey = (vendorId, productType) => {
    const vendCode = vendorId.slice(0, 4).toUpperCase();
    const productCode = productType;
    const serialNumber = Math.floor(Math.random() * 9000000000) + 1000000000; // 10-digit random number
    return `${vendCode}-${productCode}-${serialNumber}`;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));

    // Auto-generate alphanumeric component ID when product type changes
    if (field === 'productType' && value) {
      const alphanumericKey = generateAlphanumericKey(formData.vendorId, value);
      setFormData(prev => ({
        ...prev,
        componentId: alphanumericKey,
        serialNumber: alphanumericKey.split('-')[2], // Extract serial number
      }));
    }

    // Auto-calculate expiry date (2 years from manufacturing)
    if (field === 'manufacturingDate' && value) {
      const mfgDate = new Date(value);
      const expiry = new Date(mfgDate);
      expiry.setFullYear(expiry.getFullYear() + 2);
      setFormData(prev => ({
        ...prev,
        expiryDate: expiry.toISOString().split('T')[0],
      }));
    }
  };

  const generateQRCode = async () => {
    // Validation
    if (!formData.productType || !formData.manufacturingDate) {
      Alert.alert('Validation Error', 'Please fill in all required fields');
      return;
    }

    setIsGenerating(true);

    // Generate QR code with only the alphanumeric key
    setTimeout(() => {
      // QR code contains ONLY the alphanumeric key for database reference
      const qrCodeData = formData.componentId; // Just the key: VEND-FITG-1234567890
      
      // Full data would be stored in database with this key as primary key
      const databaseRecord = {
        alphanumericKey: formData.componentId, // Primary key
        vendorId: formData.vendorId,
        productType: formData.productType,
        productName: productTypes.find(p => p.id === formData.productType)?.name,
        serialNumber: formData.serialNumber,
        manufacturingDate: formData.manufacturingDate,
        expiryDate: formData.expiryDate,
        qualityNotes: formData.qualityNotes,
        timestamp: Date.now(),
        version: '1.0',
      };

      setGeneratedQR({
        id: `QR-${formData.componentId}`,
        data: qrCodeData, // Only the alphanumeric key goes in QR
        displayData: formData.componentId,
        componentId: formData.componentId,
        productName: productTypes.find(p => p.id === formData.productType)?.name,
        databaseRecord: databaseRecord, // This would be saved to database
        createdAt: new Date(),
      });

      setIsGenerating(false);
      Alert.alert('Success', `QR code generated successfully!\nComponent ID: ${formData.componentId}\n\nThis key will be stored as primary key in database.`);
    }, 2000);
  };

  const resetForm = () => {
    setFormData({
      vendorId: user?.userId || 'VENDOR001',
      productType: '',
      componentId: '',
      serialNumber: '',
      manufacturingDate: new Date().toISOString().split('T')[0],
      expiryDate: '',
      qualityNotes: '',
    });
    setGeneratedQR(null);
  };

  const downloadQR = () => {
    Alert.alert('Download', 'QR code would be saved to device gallery in a real implementation');
  };

  const shareQR = () => {
    Alert.alert('Share', 'QR code sharing functionality would be implemented here');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        {/* Form Card */}
        <Card style={styles.formCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>{t('qrGenerator.title')}</Title>
            
            {/* Vendor ID */}
            <View style={styles.inputContainer}>
              <TextInput
                label={t('qrGenerator.vendorId')}
                value={formData.vendorId}
                mode="outlined"
                disabled
                left={<TextInput.Icon icon="domain" />}
              />
            </View>

            {/* Product Type Selector */}
            <View style={styles.inputContainer}>
              <Text style={styles.pickerLabel}>{t('qrGenerator.productType')} *</Text>
              <View style={styles.productTypeContainer}>
                {productTypes.map((product) => (
                  <TouchableOpacity 
                    key={product.id} 
                    onPress={() => handleInputChange('productType', product.id)}
                    style={styles.productTypeWrapper}
                  >
                    <LinearGradient
                      colors={formData.productType === product.id ? 
                        [colors.railwayOrange, colors.railwayDarkBlue] : 
                        [colors.white, colors.lightGray]}
                      style={[styles.productTypeButton, 
                        formData.productType === product.id && styles.selectedProductType]}
                    >
                      <UniversalIcon 
                        name={product.icon} 
                        size={20} 
                        color={formData.productType === product.id ? colors.white : colors.textPrimary} 
                      />
                      <Text style={[styles.productTypeText, 
                        formData.productType === product.id && styles.selectedProductTypeText]}>
                        {product.name}
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Component ID and Serial Number */}
            <View style={styles.inputContainer}>
              <TextInput
                label={t('qrGenerator.componentId')}
                value={formData.componentId}
                mode="outlined"
                disabled
                left={<TextInput.Icon icon="qrcode" />}
                style={styles.textInput}
              />
            </View>

            <View style={styles.inputContainer}>
              <TextInput
                label={t('qrGenerator.serialNumber')}
                value={formData.serialNumber}
                mode="outlined"
                disabled
                left={<TextInput.Icon icon="tag" />}
                style={styles.textInput}
              />
            </View>

            {/* Manufacturing Date */}
            <View style={styles.inputContainer}>
              <TextInput
                label={`${t('qrGenerator.manufacturingDate')} *`}
                value={formData.manufacturingDate}
                onChangeText={(value) => handleInputChange('manufacturingDate', value)}
                mode="outlined"
                left={<TextInput.Icon icon="calendar-today" />}
                style={styles.textInput}
              />
            </View>

            {/* Expiry Date */}
            <View style={styles.inputContainer}>
              <TextInput
                label={t('qrGenerator.expiryDate')}
                value={formData.expiryDate}
                mode="outlined"
                disabled
                left={<TextInput.Icon icon="calendar" />}
                style={styles.textInput}
              />
            </View>

            {/* Quality Notes */}
            <View style={styles.inputContainer}>
                <TextInput
                label={t('qrGenerator.qualityNotes')}
                value={formData.qualityNotes}
                onChangeText={(value) => handleInputChange('qualityNotes', value)}
                mode="outlined"
                multiline
                numberOfLines={3}
                left={<TextInput.Icon icon="note" />}
                style={styles.textInput}
              />
            </View>

            {/* Buttons */}
            <View style={styles.buttonRow}>
              <Button
                mode="contained"
                onPress={generateQRCode}
                style={[styles.button, styles.primaryButton]}
                disabled={isGenerating}
                icon="qrcode"
              >
                {isGenerating ? t('qrGenerator.generating') : t('qrGenerator.generateQR')}
              </Button>
              <Button
                mode="outlined"
                onPress={resetForm}
                style={styles.button}
                disabled={isGenerating}
                icon="refresh"
              >
                {t('qrGenerator.reset')}
              </Button>
            </View>

            {isGenerating && (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.railwayOrange} />
                <Text style={styles.loadingText}>{t('qrGenerator.generating')}</Text>
              </View>
            )}
          </Card.Content>
        </Card>

        {/* QR Preview Card */}
        {generatedQR && (
          <Card style={styles.previewCard}>
            <Card.Content>
              <Title style={styles.cardTitle}>{t('qrGenerator.qrPreview')}</Title>
              
              {/* Real QR Code */}
              <View style={styles.qrContainer}>
                <View style={styles.qrCode}>
                  <QRCode 
                    value={generatedQR.data}
                    size={180}
                    color={colors.railwayBlue}
                    backgroundColor={colors.white}
                  />
                </View>
                <Text style={styles.qrLabel}>Component ID: {generatedQR.displayData}</Text>
                <Text style={styles.qrSubLabel}>Primary Database Key</Text>
              </View>

              {/* QR Info */}
              <View style={styles.qrInfo}>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Product:</Text>
                  <Text style={styles.infoValue}>{generatedQR.productName}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Serial:</Text>
                  <Text style={styles.infoValue}>{formData.serialNumber}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Date:</Text>
                  <Text style={styles.infoValue}>{new Date(formData.manufacturingDate).toLocaleDateString()}</Text>
                </View>
              </View>

              {/* Actions */}
              <View style={styles.actionRow}>
                <TouchableOpacity style={styles.actionButton} onPress={downloadQR}>
                  <UniversalIcon name="download" size={24} color={colors.white} />
                  <Text style={styles.actionText}>{t('qrGenerator.download')}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionButton, styles.shareButton]} onPress={shareQR}>
                  <UniversalIcon name="share" size={24} color={colors.white} />
                  <Text style={styles.actionText}>{t('qrGenerator.share')}</Text>
                </TouchableOpacity>
              </View>
            </Card.Content>
          </Card>
        )}

        {/* Demo Notice */}
        <Card style={styles.demoCard}>
          <Card.Content>
            <View style={styles.demoContent}>
              <UniversalIcon name="info" size={20} color={colors.info} />
              <View style={styles.demoText}>
                <Text style={styles.demoTitle}>Demo Mode</Text>
                <Text style={styles.demoDescription}>
                  This is a demonstration of QR code generation. In a real implementation, 
                  actual QR codes would be generated and stored.
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightGray,
  },
  content: {
    padding: spacing.lg,
  },
  formCard: {
    marginBottom: spacing.lg,
    ...shadows.light,
  },
  previewCard: {
    marginBottom: spacing.lg,
    ...shadows.light,
  },
  demoCard: {
    backgroundColor: colors.lightGray,
    borderWidth: 1,
    borderColor: colors.info,
  },
  cardTitle: {
    ...typography.h4,
    color: colors.railwayBlue,
    marginBottom: spacing.lg,
  },
  inputContainer: {
    marginBottom: spacing.lg,
  },
  textInput: {
    backgroundColor: colors.white,
  },
  pickerLabel: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  productTypeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  productTypeWrapper: {
    width: '48%',
    marginBottom: spacing.sm,
  },
  productTypeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: spacing.md,
    borderRadius: 8,
    ...shadows.small,
  },
  selectedProductType: {
    ...shadows.medium,
  },
  productTypeText: {
    marginLeft: spacing.sm,
    fontSize: 13,
    fontWeight: '500',
    color: colors.textPrimary,
    flex: 1,
  },
  selectedProductTypeText: {
    color: colors.white,
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  halfWidth: {
    width: '48%',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
  },
  button: {
    width: '48%',
  },
  primaryButton: {
    backgroundColor: colors.railwayOrange,
  },
  loadingContainer: {
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  loadingText: {
    marginTop: spacing.sm,
    color: colors.textSecondary,
  },
  qrContainer: {
    alignItems: 'center',
    marginVertical: spacing.lg,
  },
  qrCode: {
    width: 200,
    height: 200,
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.gray,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  qrLabel: {
    marginTop: spacing.sm,
    color: colors.railwayBlue,
    textAlign: 'center',
    fontWeight: '700',
    fontSize: 16,
  },
  qrSubLabel: {
    marginTop: spacing.xs,
    color: colors.textSecondary,
    textAlign: 'center',
    fontSize: 12,
  },
  qrInfo: {
    backgroundColor: colors.lightGray,
    padding: spacing.md,
    borderRadius: 8,
    marginBottom: spacing.lg,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  infoLabel: {
    fontWeight: '600',
    color: colors.textSecondary,
  },
  infoValue: {
    color: colors.textPrimary,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    backgroundColor: colors.railwayOrange,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: 8,
    alignItems: 'center',
    minWidth: 100,
  },
  shareButton: {
    backgroundColor: colors.info,
  },
  actionText: {
    color: colors.white,
    marginTop: spacing.xs,
    fontWeight: '600',
  },
  demoContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  demoText: {
    marginLeft: spacing.md,
    flex: 1,
  },
  demoTitle: {
    fontWeight: '600',
    color: colors.info,
    marginBottom: spacing.xs,
  },
  demoDescription: {
    color: colors.textSecondary,
    fontSize: 14,
  },
});

export default QRGeneratorScreen;