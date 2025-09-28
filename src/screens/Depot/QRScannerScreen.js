import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Animated,
  Alert,
  StatusBar,
} from 'react-native';
import { CameraView, Camera } from 'expo-camera';
import {
  Card,
  Title,
  Paragraph,
  Button,
  Chip,
  Surface,
  ActivityIndicator,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import UniversalIcon from '../../components/common/UniversalIcon';
import { useTranslation } from '../../i18n';
import { colors, spacing, typography, shadows } from '../../config/theme';

const { width, height } = Dimensions.get('window');

const QRScannerScreen = ({ navigation, route }) => {
  const { t } = useTranslation();
  const [hasPermission, setHasPermission] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scannedData, setScannedData] = useState(null);
  const [scanAnimation, setScanAnimation] = useState(new Animated.Value(0));
  const [flashEnabled, setFlashEnabled] = useState(false);
  const scanLinePosition = useRef(new Animated.Value(0)).current;
  const [scannedCodes, setScannedCodes] = useState(new Set()); // Prevent duplicate scans

  // Mock QR data for demonstration
  const mockQRDatabase = {
    'VEND-ECLP-1234567890': {
      componentId: 'VEND-ECLP-1234567890',
      productType: 'ECLP',
      productName: 'Elastic Rail Clips',
      vendorId: 'VENDOR001',
      vendorName: 'Railway Components Ltd.',
      batchNumber: 'ERC-2024-156',
      quantity: 500,
      manufacturingDate: '2024-01-15',
      expiryDate: '2026-01-15',
      qualityGrade: 'A+',
      specifications: {
        material: 'Spring Steel',
        dimensions: '150mm x 25mm x 12mm',
        weight: '0.45kg',
        tensileStrength: '1200 MPa',
      },
      certifications: ['ISO 9001', 'Railway Ministry Approved', 'BIS Certified'],
      shipmentDetails: {
        poNumber: 'PO-2024-789',
        expectedQuantity: 500,
        shipmentDate: '2024-01-20',
        estimatedDelivery: '2024-01-25',
      }
    },
    'VEND-RPDS-9876543210': {
      componentId: 'VEND-RPDS-9876543210',
      productType: 'RPDS',
      productName: 'Rail Pads',
      vendorId: 'VENDOR002',
      vendorName: 'Track Safety Systems',
      batchNumber: 'RPD-2024-089',
      quantity: 250,
      manufacturingDate: '2024-01-10',
      expiryDate: '2026-01-10',
      qualityGrade: 'A',
      specifications: {
        material: 'HDPE Composite',
        dimensions: '160mm x 130mm x 15mm',
        weight: '0.28kg',
        compressionStrength: '25 MPa',
      },
      certifications: ['ISO 14001', 'Railway Safety Certified'],
      shipmentDetails: {
        poNumber: 'PO-2024-456',
        expectedQuantity: 250,
        shipmentDate: '2024-01-18',
        estimatedDelivery: '2024-01-23',
      }
    }
  };

  useEffect(() => {
    getCameraPermissions();
  }, []);

  useEffect(() => {
    if (isScanning) {
      // Start scan line animation
      const scanAnimation = Animated.loop(
        Animated.sequence([
          Animated.timing(scanLinePosition, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: false,
          }),
          Animated.timing(scanLinePosition, {
            toValue: 0,
            duration: 2000,
            useNativeDriver: false,
          }),
        ])
      );
      scanAnimation.start();

      return () => {
        scanAnimation.stop();
      };
    }
  }, [isScanning]);

  const getCameraPermissions = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    setHasPermission(status === 'granted');
  };

  const handleBarCodeScanned = ({ type, data }) => {
    if (scannedCodes.has(data)) {
      return; // Prevent duplicate scans
    }
    
    setScannedCodes(prev => new Set([...prev, data]));
    setIsScanning(false);
    
    // Check if QR code exists in our database
    const qrData = mockQRDatabase[data];
    
    if (qrData) {
      setScannedData(qrData);
      
      // Success feedback
      Animated.sequence([
        Animated.timing(scanAnimation, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(scanAnimation, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // QR code not found in database
      Alert.alert(
        t('scanner.qrNotFound'),
        `${t('scanner.qrCode')}: ${data}\n\n${t('scanner.notRegistered')}`,
        [
          {
            text: t('scanner.manualEntry'),
            onPress: () => manualEntry(data)
          },
          {
            text: t('scanner.scanAgain'),
            onPress: () => {
              setScannedCodes(prev => {
                const newSet = new Set(prev);
                newSet.delete(data);
                return newSet;
              });
              setIsScanning(true);
            }
          }
        ]
      );
    }
  };

  const startScanning = () => {
    if (hasPermission === null) {
      Alert.alert(t('scanner.cameraPermission'), t('scanner.requestingPermission'));
      getCameraPermissions();
      return;
    }
    if (hasPermission === false) {
      Alert.alert(t('scanner.noCameraPermission'), t('scanner.permissionRequired'));
      return;
    }
    setScannedData(null);
    setScannedCodes(new Set());
    setIsScanning(true);
  };

  const stopScanning = () => {
    setIsScanning(false);
    scanLinePosition.setValue(0);
  };

  const proceedToVerification = () => {
    if (scannedData) {
      navigation.navigate('ReceiptVerification', { 
        scannedData,
        source: 'qr_scan' 
      });
    }
  };

  const manualEntry = (qrCode = null) => {
    navigation.navigate('ReceiptVerification', { 
      scannedData: null,
      source: 'manual',
      qrCode: qrCode // Pass the unrecognized QR code if available
    });
  };

  const scanLineTop = scanLinePosition.interpolate({
    inputRange: [0, 1],
    outputRange: [20, 200],
  });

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
          <Title style={styles.headerTitle}>{t('scanner.materialReceiptScanner')}</Title>
          <TouchableOpacity 
            onPress={() => setFlashEnabled(!flashEnabled)}
            style={styles.flashButton}
          >
            <UniversalIcon 
              name={flashEnabled ? 'flash-on' : 'flash-off'} 
              size={24} 
              color={flashEnabled ? colors.railwayOrange : colors.white} 
            />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Scanner Area */}
      <View style={styles.scannerContainer}>
        <View style={styles.cameraFrame}>
          {/* Real Camera */}
          {isScanning && hasPermission ? (
            <CameraView
              onBarcodeScanned={handleBarCodeScanned}
              style={styles.camera}
              enableTorch={flashEnabled}
              barcodeScannerSettings={{
                barcodeTypes: ['qr', 'pdf417'],
              }}
            />
          ) : (
            <View style={styles.camera}>
            {isScanning && (
              <>
                {/* Scan Line Animation */}
                <Animated.View
                  style={[
                    styles.scanLine,
                    {
                      top: scanLineTop,
                    },
                  ]}
                />
                {/* Corner Brackets */}
                <View style={styles.cornerBrackets}>
                  <View style={[styles.bracket, styles.topLeft]} />
                  <View style={[styles.bracket, styles.topRight]} />
                  <View style={[styles.bracket, styles.bottomLeft]} />
                  <View style={[styles.bracket, styles.bottomRight]} />
                </View>
              </>
            )}
            
            {/* Center Focus Area */}
            <View style={styles.focusArea}>
              <View style={styles.focusFrame} />
              {isScanning ? (
                <View style={styles.scanningIndicator}>
                  <ActivityIndicator size="large" color={colors.railwayOrange} />
                  <Text style={styles.scanningText}>{t('scanner.scanningQR')}</Text>
                </View>
              ) : (
                <View style={styles.idleIndicator}>
                  <UniversalIcon name="qr-code-scanner" size={60} color={colors.white} />
                  <Text style={styles.idleText}>{t('scanner.positionQR')}</Text>
                </View>
              )}
            </View>
            </View>
          )}
        </View>

        {/* Control Buttons */}
        <View style={styles.controls}>
          {!isScanning ? (
            <Button
              mode="contained"
              onPress={startScanning}
              style={styles.scanButton}
              contentStyle={styles.scanButtonContent}
              icon="qrcode-scan"
            >
              {t('scanner.startScanning')}
            </Button>
          ) : (
            <Button
              mode="outlined"
              onPress={stopScanning}
              style={styles.stopButton}
              contentStyle={styles.stopButtonContent}
              textColor={colors.error}
              icon="stop"
            >
              {t('scanner.stopScanning')}
            </Button>
          )}
          
          <Button
            mode="text"
            onPress={manualEntry}
            style={styles.manualButton}
            textColor={colors.railwayBlue}
            icon="edit"
          >
            {t('scanner.manualEntry')}
          </Button>
          
          {/* Simulate scan for testing */}
          <Button
            mode="text"
            onPress={() => handleBarCodeScanned({ type: 'qr', data: 'VEND-ECLP-1234567890' })}
            style={styles.manualButton}
            textColor={colors.railwayOrange}
            icon="play-circle"
          >
            {t('scanner.simulateQRScan')}
          </Button>
        </View>
      </View>

      {/* Scanned Result */}
      {scannedData && (
        <Animated.View 
          style={[
            styles.resultContainer,
            {
              opacity: scanAnimation,
              transform: [
                {
                  scale: scanAnimation.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.9, 1],
                  }),
                },
              ],
            },
          ]}
        >
          <Card style={styles.resultCard}>
            <Card.Content>
              <View style={styles.resultHeader}>
                <UniversalIcon name="check-circle" size={24} color={colors.success} />
                <Title style={styles.resultTitle}>{t('scanner.qrDetected')}</Title>
              </View>
              
              <View style={styles.productInfo}>
                <View style={styles.productRow}>
                  <Text style={styles.productLabel}>{t('scanner.product')}:</Text>
                  <Text style={styles.productValue}>{scannedData.productName}</Text>
                </View>
                <View style={styles.productRow}>
                  <Text style={styles.productLabel}>{t('scanner.componentId')}:</Text>
                  <Text style={styles.productValue}>{scannedData.componentId}</Text>
                </View>
                <View style={styles.productRow}>
                  <Text style={styles.productLabel}>{t('scanner.vendor')}:</Text>
                  <Text style={styles.productValue}>{scannedData.vendorName}</Text>
                </View>
                <View style={styles.productRow}>
                  <Text style={styles.productLabel}>{t('scanner.quantity')}:</Text>
                  <Chip
                    style={styles.quantityChip}
                    textStyle={styles.quantityText}
                  >
                    {scannedData.quantity} units
                  </Chip>
                </View>
              </View>

              <View style={styles.resultActions}>
                <Button
                  mode="contained"
                  onPress={proceedToVerification}
                  style={styles.proceedButton}
                  icon="arrow-forward"
                >
                  {t('scanner.proceedToVerification')}
                </Button>
                <Button
                  mode="text"
                  onPress={startScanning}
                  textColor={colors.railwayBlue}
                  icon="refresh"
                >
                  {t('scanner.scanAnother')}
                </Button>
              </View>
            </Card.Content>
          </Card>
        </Animated.View>
      )}

      {/* Instructions */}
      <Card style={styles.instructionsCard}>
        <Card.Content>
          <View style={styles.instructionItem}>
            <UniversalIcon name="info" size={16} color={colors.info} />
            <Text style={styles.instructionText}>
              {t('scanner.holdDeviceSteady')}
            </Text>
          </View>
          <View style={styles.instructionItem}>
            <UniversalIcon name="lightbulb" size={16} color={colors.warning} />
            <Text style={styles.instructionText}>
              {t('scanner.useFlashInLowLight')}
            </Text>
          </View>
        </Card.Content>
      </Card>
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
  flashButton: {
    padding: spacing.sm,
  },
  scannerContainer: {
    flex: 1,
    padding: spacing.lg,
  },
  cameraFrame: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
    ...shadows.medium,
  },
  camera: {
    flex: 1,
    backgroundColor: colors.black,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanLine: {
    position: 'absolute',
    left: 20,
    right: 20,
    height: 2,
    backgroundColor: colors.railwayOrange,
    shadowColor: colors.railwayOrange,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  cornerBrackets: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    bottom: 20,
  },
  bracket: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: colors.railwayOrange,
    borderWidth: 3,
  },
  topLeft: {
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  topRight: {
    top: 0,
    right: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderRightWidth: 0,
    borderTopWidth: 0,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderLeftWidth: 0,
    borderTopWidth: 0,
  },
  focusArea: {
    width: 250,
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
  },
  focusFrame: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderWidth: 2,
    borderColor: colors.white,
    borderStyle: 'dashed',
    borderRadius: 12,
  },
  scanningIndicator: {
    alignItems: 'center',
  },
  scanningText: {
    color: colors.white,
    marginTop: spacing.md,
    fontSize: 16,
    fontWeight: '500',
  },
  idleIndicator: {
    alignItems: 'center',
  },
  idleText: {
    color: colors.white,
    marginTop: spacing.md,
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.8,
  },
  controls: {
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  scanButton: {
    backgroundColor: colors.railwayOrange,
    marginBottom: spacing.md,
  },
  scanButtonContent: {
    paddingVertical: spacing.sm,
  },
  stopButton: {
    borderColor: colors.error,
    marginBottom: spacing.md,
  },
  stopButtonContent: {
    paddingVertical: spacing.sm,
  },
  manualButton: {
    marginTop: spacing.sm,
  },
  resultContainer: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  resultCard: {
    ...shadows.medium,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  resultTitle: {
    marginLeft: spacing.sm,
    color: colors.success,
    fontSize: 18,
  },
  productInfo: {
    marginBottom: spacing.lg,
  },
  productRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  productLabel: {
    fontWeight: '500',
    color: colors.textSecondary,
  },
  productValue: {
    fontWeight: '600',
    color: colors.textPrimary,
    flex: 1,
    textAlign: 'right',
  },
  quantityChip: {
    backgroundColor: colors.success,
  },
  quantityText: {
    color: colors.white,
    fontWeight: 'bold',
  },
  resultActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  proceedButton: {
    backgroundColor: colors.railwayBlue,
    flex: 1,
    marginRight: spacing.sm,
  },
  instructionsCard: {
    margin: spacing.lg,
    marginTop: 0,
    backgroundColor: colors.lightBlue,
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  instructionText: {
    marginLeft: spacing.sm,
    color: colors.textSecondary,
    fontSize: 13,
    flex: 1,
  },
});

// Add missing icons to UniversalIcon mapping
const additionalIcons = {
  'flash-on': { library: 'MaterialIcons', name: 'flash-on' },
  'flash-off': { library: 'MaterialIcons', name: 'flash-off' },
  'lightbulb': { library: 'MaterialIcons', name: 'lightbulb-outline' },
  'stop': { library: 'MaterialIcons', name: 'stop' },
  'arrow-forward': { library: 'MaterialIcons', name: 'arrow-forward' },
};

export default QRScannerScreen;