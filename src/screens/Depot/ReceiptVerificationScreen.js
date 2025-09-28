import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  StatusBar,
} from 'react-native';
import {
  TextInput,
  Button,
  Card,
  Title,
  Paragraph,
  Checkbox,
  Chip,
  Divider,
  Surface,
  RadioButton,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import UniversalIcon from '../../components/common/UniversalIcon';
import { colors, spacing, typography, shadows } from '../../config/theme';

const ReceiptVerificationScreen = ({ navigation, route }) => {
  const { scannedData, source } = route.params || {};
  
  const [formData, setFormData] = useState({
    // Basic Info
    componentId: scannedData?.componentId || '',
    productName: scannedData?.productName || '',
    vendorName: scannedData?.vendorName || '',
    batchNumber: scannedData?.batchNumber || '',
    
    // Quantity Verification
    expectedQuantity: scannedData?.quantity || 0,
    receivedQuantity: scannedData?.quantity || 0,
    quantityDiscrepancy: false,
    discrepancyReason: '',
    
    // Physical Condition Assessment
    overallCondition: 'excellent',
    damageAssessment: {
      packaging: false,
      surface: false,
      structural: false,
      contamination: false,
      labeling: false,
      documentation: false,
    },
    damageNotes: '',
    
    // Documentation
    deliveryNote: '',
    invoiceNumber: '',
    transportDetails: '',
    receivedBy: '',
    receivedDate: new Date().toISOString().split('T')[0],
    
    // Status
    verificationStatus: 'pending',
    requiresPhotos: false,
    requiresQualityTest: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});

  useEffect(() => {
    // Auto-detect quantity discrepancy
    const discrepancy = Math.abs(formData.expectedQuantity - formData.receivedQuantity) > 0;
    setFormData(prev => ({
      ...prev,
      quantityDiscrepancy: discrepancy,
    }));
  }, [formData.expectedQuantity, formData.receivedQuantity]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
    
    // Clear validation error when user starts typing
    if (validationErrors[field]) {
      setValidationErrors(prev => ({
        ...prev,
        [field]: null,
      }));
    }
  };

  const handleDamageToggle = (type) => {
    setFormData(prev => ({
      ...prev,
      damageAssessment: {
        ...prev.damageAssessment,
        [type]: !prev.damageAssessment[type],
      },
    }));
  };

  const validateForm = () => {
    const errors = {};
    
    if (!formData.componentId.trim()) {
      errors.componentId = 'Component ID is required';
    }
    
    if (!formData.productName.trim()) {
      errors.productName = 'Product name is required';
    }
    
    if (formData.receivedQuantity <= 0) {
      errors.receivedQuantity = 'Received quantity must be greater than 0';
    }
    
    if (!formData.receivedBy.trim()) {
      errors.receivedBy = 'Receiver name is required';
    }
    
    if (formData.quantityDiscrepancy && !formData.discrepancyReason.trim()) {
      errors.discrepancyReason = 'Please explain quantity discrepancy';
    }
    
    const hasDamage = Object.values(formData.damageAssessment).some(val => val);
    if (hasDamage && !formData.damageNotes.trim()) {
      errors.damageNotes = 'Please describe the damage';
    }
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      Alert.alert('Validation Error', 'Please fix the errors before submitting');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const hasDamage = Object.values(formData.damageAssessment).some(val => val);
      const hasDiscrepancy = formData.quantityDiscrepancy;
      
      if (hasDamage || hasDiscrepancy) {
        // Navigate to photo documentation or quality assessment
        navigation.navigate('PhotoDocumentation', {
          verificationData: formData,
          requiresPhotos: hasDamage,
          requiresQualityTest: hasDiscrepancy,
        });
      } else {
        // Direct to quality assessment
        navigation.navigate('QualityAssessment', {
          verificationData: formData,
        });
      }
      
    } catch (error) {
      Alert.alert('Error', 'Failed to submit verification. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getConditionColor = (condition) => {
    switch (condition) {
      case 'excellent': return colors.success;
      case 'good': return colors.info;
      case 'fair': return colors.warning;
      case 'poor': return colors.error;
      default: return colors.gray;
    }
  };

  const getDamageCount = () => {
    return Object.values(formData.damageAssessment).filter(val => val).length;
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.railwayBlue} />
      
      {/* Header */}
      <LinearGradient
        colors={[colors.railwayBlue, colors.railwayDarkBlue]}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity 
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <UniversalIcon name="arrow-back" size={24} color={colors.white} />
          </TouchableOpacity>
          <Title style={styles.headerTitle}>Receipt Verification</Title>
          <View style={styles.headerRight}>
            <Chip
              icon="qrcode"
              textStyle={styles.sourceChipText}
              style={[styles.sourceChip, { 
                backgroundColor: source === 'qr_scan' ? colors.success : colors.warning 
              }]}
            >
              {source === 'qr_scan' ? 'QR Scanned' : 'Manual Entry'}
            </Chip>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Product Information Card */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.cardTitle}>Product Information</Title>
            
            <View style={styles.inputContainer}>
              <TextInput
                label="Component ID *"
                value={formData.componentId}
                onChangeText={(value) => handleInputChange('componentId', value)}
                mode="outlined"
                error={!!validationErrors.componentId}
                left={<TextInput.Icon icon="qrcode" />}
                style={styles.input}
              />
              {validationErrors.componentId && (
                <Text style={styles.errorText}>{validationErrors.componentId}</Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <TextInput
                label="Product Name *"
                value={formData.productName}
                onChangeText={(value) => handleInputChange('productName', value)}
                mode="outlined"
                error={!!validationErrors.productName}
                left={<TextInput.Icon icon="inventory" />}
                style={styles.input}
              />
              {validationErrors.productName && (
                <Text style={styles.errorText}>{validationErrors.productName}</Text>
              )}
            </View>

            <View style={styles.row}>
              <View style={styles.halfWidth}>
                <TextInput
                  label="Vendor Name"
                  value={formData.vendorName}
                  onChangeText={(value) => handleInputChange('vendorName', value)}
                  mode="outlined"
                  left={<TextInput.Icon icon="domain" />}
                  style={styles.input}
                />
              </View>
              <View style={styles.halfWidth}>
                <TextInput
                  label="Batch Number"
                  value={formData.batchNumber}
                  onChangeText={(value) => handleInputChange('batchNumber', value)}
                  mode="outlined"
                  left={<TextInput.Icon icon="tag" />}
                  style={styles.input}
                />
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Quantity Verification Card */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.cardTitle}>Quantity Verification</Title>
            
            <View style={styles.quantityRow}>
              <View style={styles.quantityItem}>
                <Text style={styles.quantityLabel}>Expected</Text>
                <Surface style={[styles.quantitySurface, styles.expectedQuantity]}>
                  <Text style={styles.quantityValue}>{formData.expectedQuantity}</Text>
                  <Text style={styles.quantityUnit}>units</Text>
                </Surface>
              </View>
              
              <UniversalIcon name="arrow-forward" size={24} color={colors.gray} />
              
              <View style={styles.quantityItem}>
                <Text style={styles.quantityLabel}>Received</Text>
                <TextInput
                  value={formData.receivedQuantity.toString()}
                  onChangeText={(value) => handleInputChange('receivedQuantity', parseInt(value) || 0)}
                  mode="outlined"
                  keyboardType="numeric"
                  style={[styles.quantityInput, 
                    formData.quantityDiscrepancy && styles.discrepancyInput]}
                  contentStyle={styles.quantityInputContent}
                />
              </View>
            </View>

            {formData.quantityDiscrepancy && (
              <View style={styles.discrepancyAlert}>
                <UniversalIcon name="warning" size={20} color={colors.warning} />
                <Text style={styles.discrepancyText}>
                  Quantity Discrepancy: {Math.abs(formData.expectedQuantity - formData.receivedQuantity)} units
                </Text>
              </View>
            )}

            {formData.quantityDiscrepancy && (
              <View style={styles.inputContainer}>
                <TextInput
                  label="Discrepancy Reason *"
                  value={formData.discrepancyReason}
                  onChangeText={(value) => handleInputChange('discrepancyReason', value)}
                  mode="outlined"
                  multiline
                  numberOfLines={2}
                  error={!!validationErrors.discrepancyReason}
                  left={<TextInput.Icon icon="description" />}
                  style={styles.input}
                />
                {validationErrors.discrepancyReason && (
                  <Text style={styles.errorText}>{validationErrors.discrepancyReason}</Text>
                )}
              </View>
            )}
          </Card.Content>
        </Card>

        {/* Physical Condition Assessment Card */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.cardTitle}>Physical Condition Assessment</Title>
            
            <Text style={styles.sectionLabel}>Overall Condition</Text>
            <View style={styles.conditionOptions}>
              {[
                { value: 'excellent', label: 'Excellent', icon: 'star' },
                { value: 'good', label: 'Good', icon: 'thumb-up' },
                { value: 'fair', label: 'Fair', icon: 'remove' },
                { value: 'poor', label: 'Poor', icon: 'thumb-down' },
              ].map((option) => (
                <TouchableOpacity
                  key={option.value}
                  onPress={() => handleInputChange('overallCondition', option.value)}
                  style={[
                    styles.conditionOption,
                    formData.overallCondition === option.value && {
                      backgroundColor: getConditionColor(option.value),
                      ...shadows.small,
                    },
                  ]}
                >
                  <UniversalIcon
                    name={option.icon}
                    size={20}
                    color={formData.overallCondition === option.value ? colors.white : colors.gray}
                  />
                  <Text style={[
                    styles.conditionLabel,
                    formData.overallCondition === option.value && styles.selectedConditionLabel,
                  ]}>
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Divider style={styles.divider} />

            <View style={styles.damageHeader}>
              <Text style={styles.sectionLabel}>Damage Assessment</Text>
              {getDamageCount() > 0 && (
                <Chip
                  icon="warning"
                  style={styles.damageCountChip}
                  textStyle={styles.damageCountText}
                >
                  {getDamageCount()} issues
                </Chip>
              )}
            </View>

            <View style={styles.damageCheckboxes}>
              {[
                { key: 'packaging', label: 'Packaging Damage', icon: 'inventory' },
                { key: 'surface', label: 'Surface Defects', icon: 'texture' },
                { key: 'structural', label: 'Structural Issues', icon: 'construction' },
                { key: 'contamination', label: 'Contamination', icon: 'warning' },
                { key: 'labeling', label: 'Label Problems', icon: 'label' },
                { key: 'documentation', label: 'Missing Documents', icon: 'description' },
              ].map((damage) => (
                <View key={damage.key} style={styles.checkboxRow}>
                  <Checkbox
                    status={formData.damageAssessment[damage.key] ? 'checked' : 'unchecked'}
                    onPress={() => handleDamageToggle(damage.key)}
                    color={colors.railwayOrange}
                  />
                  <UniversalIcon
                    name={damage.icon}
                    size={18}
                    color={formData.damageAssessment[damage.key] ? colors.railwayOrange : colors.gray}
                    style={styles.damageIcon}
                  />
                  <Text style={[
                    styles.checkboxLabel,
                    formData.damageAssessment[damage.key] && styles.selectedCheckboxLabel,
                  ]}>
                    {damage.label}
                  </Text>
                </View>
              ))}
            </View>

            {getDamageCount() > 0 && (
              <View style={styles.inputContainer}>
                <TextInput
                  label="Damage Description *"
                  value={formData.damageNotes}
                  onChangeText={(value) => handleInputChange('damageNotes', value)}
                  mode="outlined"
                  multiline
                  numberOfLines={3}
                  error={!!validationErrors.damageNotes}
                  left={<TextInput.Icon icon="note" />}
                  style={styles.input}
                  placeholder="Describe the damage in detail..."
                />
                {validationErrors.damageNotes && (
                  <Text style={styles.errorText}>{validationErrors.damageNotes}</Text>
                )}
              </View>
            )}
          </Card.Content>
        </Card>

        {/* Documentation Card */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.cardTitle}>Documentation Details</Title>
            
            <View style={styles.row}>
              <View style={styles.halfWidth}>
                <TextInput
                  label="Delivery Note"
                  value={formData.deliveryNote}
                  onChangeText={(value) => handleInputChange('deliveryNote', value)}
                  mode="outlined"
                  left={<TextInput.Icon icon="receipt" />}
                  style={styles.input}
                />
              </View>
              <View style={styles.halfWidth}>
                <TextInput
                  label="Invoice Number"
                  value={formData.invoiceNumber}
                  onChangeText={(value) => handleInputChange('invoiceNumber', value)}
                  mode="outlined"
                  left={<TextInput.Icon icon="receipt-long" />}
                  style={styles.input}
                />
              </View>
            </View>

            <View style={styles.inputContainer}>
              <TextInput
                label="Transport Details"
                value={formData.transportDetails}
                onChangeText={(value) => handleInputChange('transportDetails', value)}
                mode="outlined"
                left={<TextInput.Icon icon="local-shipping" />}
                style={styles.input}
                placeholder="Vehicle number, driver details, etc."
              />
            </View>

            <View style={styles.row}>
              <View style={styles.halfWidth}>
                <TextInput
                  label="Received By *"
                  value={formData.receivedBy}
                  onChangeText={(value) => handleInputChange('receivedBy', value)}
                  mode="outlined"
                  error={!!validationErrors.receivedBy}
                  left={<TextInput.Icon icon="person" />}
                  style={styles.input}
                />
                {validationErrors.receivedBy && (
                  <Text style={styles.errorText}>{validationErrors.receivedBy}</Text>
                )}
              </View>
              <View style={styles.halfWidth}>
                <TextInput
                  label="Received Date"
                  value={formData.receivedDate}
                  onChangeText={(value) => handleInputChange('receivedDate', value)}
                  mode="outlined"
                  left={<TextInput.Icon icon="calendar-today" />}
                  style={styles.input}
                />
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Submit Button */}
        <View style={styles.submitContainer}>
          <Button
            mode="contained"
            onPress={handleSubmit}
            loading={isSubmitting}
            disabled={isSubmitting}
            style={styles.submitButton}
            contentStyle={styles.submitButtonContent}
            icon="arrow-forward"
          >
            {isSubmitting ? 'Processing...' : 'Proceed to Quality Assessment'}
          </Button>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightGray,
  },
  header: {
    paddingTop: 50,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    padding: spacing.sm,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: colors.white,
    marginHorizontal: spacing.md,
  },
  headerRight: {
    width: 80,
    alignItems: 'flex-end',
  },
  sourceChip: {
    height: 24,
  },
  sourceChipText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
  },
  card: {
    marginHorizontal: spacing.lg,
    marginVertical: spacing.sm,
    ...shadows.light,
  },
  cardTitle: {
    color: colors.railwayBlue,
    marginBottom: spacing.md,
  },
  inputContainer: {
    marginBottom: spacing.md,
  },
  input: {
    backgroundColor: colors.white,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  halfWidth: {
    width: '48%',
  },
  errorText: {
    color: colors.error,
    fontSize: 12,
    marginTop: spacing.xs,
    marginLeft: spacing.sm,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  quantityItem: {
    flex: 1,
    alignItems: 'center',
  },
  quantityLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  quantitySurface: {
    padding: spacing.md,
    borderRadius: 8,
    alignItems: 'center',
    minWidth: 80,
  },
  expectedQuantity: {
    backgroundColor: colors.lightBlue,
    borderWidth: 1,
    borderColor: colors.info,
  },
  quantityValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.railwayBlue,
  },
  quantityUnit: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  quantityInput: {
    backgroundColor: colors.white,
    width: 100,
  },
  quantityInputContent: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  },
  discrepancyInput: {
    backgroundColor: colors.lightRed,
  },
  discrepancyAlert: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.lightYellow,
    padding: spacing.md,
    borderRadius: 8,
    marginBottom: spacing.md,
  },
  discrepancyText: {
    marginLeft: spacing.sm,
    color: colors.warning,
    fontWeight: '500',
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  conditionOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  conditionOption: {
    flex: 1,
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: 8,
    backgroundColor: colors.white,
    marginHorizontal: 2,
  },
  conditionLabel: {
    marginTop: spacing.xs,
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  selectedConditionLabel: {
    color: colors.white,
    fontWeight: 'bold',
  },
  divider: {
    marginVertical: spacing.lg,
  },
  damageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  damageCountChip: {
    backgroundColor: colors.warning,
    height: 24,
  },
  damageCountText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: 'bold',
  },
  damageCheckboxes: {
    marginBottom: spacing.md,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  damageIcon: {
    marginLeft: spacing.sm,
    marginRight: spacing.md,
  },
  checkboxLabel: {
    flex: 1,
    fontSize: 14,
    color: colors.textSecondary,
  },
  selectedCheckboxLabel: {
    color: colors.railwayOrange,
    fontWeight: '500',
  },
  submitContainer: {
    padding: spacing.lg,
  },
  submitButton: {
    backgroundColor: colors.railwayOrange,
  },
  submitButtonContent: {
    paddingVertical: spacing.md,
  },
});

export default ReceiptVerificationScreen;