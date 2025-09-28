import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Platform,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  IconButton,
  ActivityIndicator,
  Chip,
} from 'react-native-paper';
import { CameraView, Camera } from 'expo-camera';
import { useCameraPermissions } from 'expo-camera';
import { LinearGradient } from 'expo-linear-gradient';
import UniversalIcon from '../../components/common/UniversalIcon';

import { useAuth } from '../../contexts/AuthContext';
import { colors, spacing, typography, shadows } from '../../config/theme';

const { width, height } = Dimensions.get('window');

const QRScannerScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scannedData, setScannedData] = useState(null);
  const [flashMode, setFlashMode] = useState('off');
  const [cameraReady, setCameraReady] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastScannedCode, setLastScannedCode] = useState('');
  const cameraRef = useRef(null);

  useEffect(() => {
    if (!permission) {
      requestPermission();
    }
  }, []);

  const handleBarCodeScanned = (scanningResult) => {
    // Prevent duplicate scans and processing
    if (scanned || isProcessing || lastScannedCode === scanningResult.data) {
      return;
    }
    
    setScanned(true);
    setIsScanning(false);
    setIsProcessing(true);
    setLastScannedCode(scanningResult.data);
    
    // Process the scanned QR code
    processScannedCode(scanningResult.data);
  };

  const processScannedCode = async (data) => {
    try {
      // Parse the QR code data (in real implementation, this would query database)
      const componentData = await parseQRData(data);
      setScannedData(componentData);
      setIsProcessing(false);
    } catch (error) {
      setIsProcessing(false);
      Alert.alert(
        'Invalid QR Code',
        'This QR code is not a valid railway component code.',
        [
          { text: 'Scan Again', onPress: resetScanner },
          { text: 'Cancel', onPress: () => navigation.goBack(), style: 'cancel' }
        ]
      );
    }
  };

  const parseQRData = async (qrData) => {
    // Simulate database lookup
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // For demo purposes, we'll be more lenient with QR codes
    
    // Check if it's our railway component format (e.g., VEND-ECLP-1234567890)
    const railwayPattern = /^[A-Z0-9]{3,4}-[A-Z]{4}-\d{8,}$/;
    
    if (railwayPattern.test(qrData)) {
      const parts = qrData.split('-');
      const [vendorCode, productType, serialNumber] = parts;
      
      const productTypes = {
        'ECLP': 'Elastic Rail Clips',
        'RPDS': 'Rail Pads',
        'RLNR': 'Rail Liners',
        'INSL': 'Rail Insulators',
        'TBLT': 'Track Bolts',
        'SLPR': 'Sleepers',
      };

      return {
        valid: true,
        componentId: qrData,
        vendorCode,
        productType,
        productName: productTypes[productType] || 'Railway Component',
        serialNumber,
        manufacturingDate: '2024-01-15', // Simulated data
        expiryDate: '2026-01-15',
        qualityScore: Math.floor(Math.random() * 30) + 70, // 70-99
        batchId: `BATCH-${Math.floor(Math.random() * 1000) + 1000}`,
        status: 'Active',
        vendor: getVendorName(vendorCode),
      };
    } 
    
    // For demo purposes, accept any QR code and create a generic result
    if (qrData && qrData.length > 0) {
      return {
        valid: true,
        componentId: qrData,
        productName: 'Generic Railway Component',
        manufacturingDate: '2024-01-15',
        expiryDate: '2026-01-15',
        qualityScore: Math.floor(Math.random() * 30) + 70,
        status: 'Active',
        vendor: 'Demo Vendor',
        type: 'generic',
        note: 'This is a demo scan result'
      };
    }
    
    throw new Error('Invalid QR code format');
  };

  const getVendorName = (vendorCode) => {
    const vendors = {
      'VEND': 'Railway Components Ltd.',
      'RAIL': 'Indian Rail Parts Co.',
      'COMP': 'Component Suppliers Inc.',
      'PART': 'Parts & Materials Corp.',
    };
    return vendors[vendorCode] || 'Unknown Vendor';
  };

  const resetScanner = () => {
    setScanned(false);
    setScannedData(null);
    setIsScanning(true);
    setIsProcessing(false);
    setLastScannedCode('');
  };

  const toggleFlash = () => {
    setFlashMode(current => 
      current === 'off' ? 'torch' : 'off'
    );
  };

  const startScanning = () => {
    setIsScanning(true);
    setScanned(false);
    setScannedData(null);
    setIsProcessing(false);
    setLastScannedCode('');
  };

  const viewComponentDetails = () => {
    // Navigate to component details screen (would be implemented)
    Alert.alert(
      'Component Details',
      `Component ID: ${scannedData.componentId}\nProduct: ${scannedData.productName}\nQuality Score: ${scannedData.qualityScore}%`,
      [
        { text: 'OK' },
        { text: 'Scan Another', onPress: resetScanner }
      ]
    );
  };

  if (!permission) {
    return (
      <View style={styles.permissionContainer}>
        <ActivityIndicator size="large" color={colors.railwayOrange} />
        <Text style={styles.permissionText}>Requesting camera permission...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <UniversalIcon name="camera-off" size={64} color={colors.error} />
        <Text style={styles.permissionText}>Camera permission denied</Text>
        <Button mode="contained" onPress={requestPermission}>
          Grant Permission
        </Button>
        <Button mode="outlined" onPress={() => navigation.goBack()} style={{ marginTop: 8 }}>
          Go Back
        </Button>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Scanner View */}
      {!scannedData && (
        <View style={styles.scannerContainer}>
          {isScanning ? (
            <>
              <CameraView
                ref={cameraRef}
                style={styles.camera}
                facing="back"
                flash={flashMode}
                onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
                barcodeScannerSettings={{
                  barcodeTypes: ['qr'],
                }}
                onCameraReady={() => setCameraReady(true)}
              />
              
              {/* Overlay positioned absolutely */}
              <View style={styles.overlay}>
                {/* Top */}
                <View style={styles.overlayTop}>
                  <LinearGradient
                    colors={[colors.railwayBlue, colors.railwayDarkBlue]}
                    style={styles.headerGradient}
                  >
                    <Text style={styles.headerText}>Scan Railway Component QR Code</Text>
                    <Text style={styles.subHeaderText}>Position the QR code within the frame</Text>
                  </LinearGradient>
                </View>

                {/* Middle - Scanner Frame */}
                <View style={styles.overlayMiddle}>
                  <View style={styles.scannerFrame}>
                    <View style={[styles.corner, styles.topLeft]} />
                    <View style={[styles.corner, styles.topRight]} />
                    <View style={[styles.corner, styles.bottomLeft]} />
                    <View style={[styles.corner, styles.bottomRight]} />
                    
                    {/* Scanning line animation */}
                    {!isProcessing && <View style={styles.scanningLine} />}
                    
                    {/* Processing indicator */}
                    {isProcessing && (
                      <View style={styles.processingContainer}>
                        <ActivityIndicator size="large" color={colors.railwayOrange} />
                        <Text style={styles.processingText}>Processing...</Text>
                      </View>
                    )}
                  </View>
                </View>

                {/* Bottom - Controls */}
                <View style={styles.overlayBottom}>
                  <View style={styles.controlsContainer}>
                    <TouchableOpacity
                      style={[styles.controlButton, flashMode === 'torch' && styles.flashActiveButton]}
                      onPress={toggleFlash}
                    >
                      <UniversalIcon
                        name={flashMode === 'torch' ? "flash-on" : "flash-off"}
                        size={24}
                        color={flashMode === 'torch' ? colors.railwayOrange : colors.white}
                      />
                      <Text style={[styles.controlText, flashMode === 'torch' && styles.flashActiveText]}>Flash</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity
                      style={styles.controlButton}
                      onPress={() => navigation.goBack()}
                    >
                      <UniversalIcon name="close" size={24} color={colors.white} />
                      <Text style={styles.controlText}>Close</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </>
          ) : (
            // Initial state - not scanning
            <View style={styles.initialState}>
              <LinearGradient
                colors={[colors.railwayBlue, colors.railwayDarkBlue]}
                style={styles.initialGradient}
              >
                <UniversalIcon name="qr-code-scanner" size={120} color={colors.white} />
                <Text style={styles.initialTitle}>QR Code Scanner</Text>
                <Text style={styles.initialDescription}>
                  Scan railway component QR codes to verify authenticity and view component details
                </Text>
                
                <Button
                  mode="contained"
                  onPress={startScanning}
                  style={styles.startButton}
                  contentStyle={styles.startButtonContent}
                >
                  Start Scanning
                </Button>
              </LinearGradient>
            </View>
          )}
        </View>
      )}

      {/* Results View */}
      {scannedData && (
        <View style={styles.resultsContainer}>
          <Card style={styles.resultCard}>
            <Card.Content>
              {scannedData.valid ? (
                <>
                  <View style={styles.resultHeader}>
                    <UniversalIcon name="check-circle" size={48} color={colors.success} />
                    <Title style={styles.resultTitle}>Valid Component</Title>
                  </View>
                  
                  <View style={styles.resultDetails}>
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Component ID:</Text>
                      <Text style={styles.detailValue}>{scannedData.componentId}</Text>
                    </View>
                    
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Product:</Text>
                      <Text style={styles.detailValue}>{scannedData.productName}</Text>
                    </View>
                    
                    {scannedData.vendor && (
                      <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Vendor:</Text>
                        <Text style={styles.detailValue}>{scannedData.vendor}</Text>
                      </View>
                    )}
                    
                    {scannedData.qualityScore && (
                      <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Quality Score:</Text>
                        <Chip
                          style={[
                            styles.qualityChip,
                            { backgroundColor: scannedData.qualityScore >= 90 ? colors.success : 
                              scannedData.qualityScore >= 70 ? colors.warning : colors.error }
                          ]}
                          textStyle={styles.qualityText}
                        >
                          {scannedData.qualityScore}%
                        </Chip>
                      </View>
                    )}
                    
                    {scannedData.status && (
                      <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Status:</Text>
                        <Chip
                          style={[styles.statusChip, { backgroundColor: colors.success }]}
                          textStyle={styles.statusText}
                        >
                          {scannedData.status}
                        </Chip>
                      </View>
                    )}
                  </View>
                </>
              ) : (
                <>
                  <View style={styles.resultHeader}>
                    <UniversalIcon name="error" size={48} color={colors.error} />
                    <Title style={styles.resultTitle}>Invalid Code</Title>
                  </View>
                  <Paragraph style={styles.errorText}>
                    This QR code is not recognized as a valid railway component.
                  </Paragraph>
                </>
              )}
            </Card.Content>
            
            <Card.Actions style={styles.cardActions}>
              {scannedData.valid && (
                <Button
                  mode="contained"
                  onPress={viewComponentDetails}
                  style={styles.actionButton}
                >
                  View Details
                </Button>
              )}
              <Button
                mode="outlined"
                onPress={resetScanner}
                style={styles.actionButton}
              >
                Scan Another
              </Button>
            </Card.Actions>
          </Card>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
    backgroundColor: colors.lightGray,
  },
  permissionText: {
    ...typography.body1,
    textAlign: 'center',
    marginVertical: spacing.lg,
    color: colors.textSecondary,
  },
  scannerContainer: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'transparent',
  },
  overlayTop: {
    flex: 1,
    maxHeight: 120,
  },
  headerGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  headerText: {
    ...typography.h4,
    color: colors.white,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  subHeaderText: {
    ...typography.body2,
    color: colors.white,
    textAlign: 'center',
    opacity: 0.9,
    marginTop: spacing.xs,
  },
  overlayMiddle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  scannerFrame: {
    width: 250,
    height: 250,
    position: 'relative',
    backgroundColor: 'transparent',
    borderColor: colors.railwayOrange,
  },
  corner: {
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
  scanningLine: {
    position: 'absolute',
    top: '45%',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: colors.railwayOrange,
    opacity: 0.8,
  },
  overlayBottom: {
    flex: 1,
    maxHeight: 120,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  controlButton: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
  },
  controlText: {
    color: colors.white,
    marginTop: spacing.xs,
    fontSize: 12,
  },
  flashActiveButton: {
    backgroundColor: 'rgba(255, 107, 53, 0.2)',
    borderRadius: 8,
  },
  flashActiveText: {
    color: colors.railwayOrange,
    fontWeight: 'bold',
  },
  processingContainer: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -50 }, { translateY: -50 }],
    alignItems: 'center',
    justifyContent: 'center',
  },
  processingText: {
    color: colors.white,
    marginTop: spacing.sm,
    fontSize: 14,
    fontWeight: 'bold',
  },
  initialState: {
    flex: 1,
  },
  initialGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  initialTitle: {
    ...typography.h2,
    color: colors.white,
    marginTop: spacing.lg,
    textAlign: 'center',
  },
  initialDescription: {
    ...typography.body1,
    color: colors.white,
    textAlign: 'center',
    marginTop: spacing.md,
    opacity: 0.9,
    lineHeight: 22,
  },
  startButton: {
    marginTop: spacing.xl,
    backgroundColor: colors.railwayOrange,
  },
  startButtonContent: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  resultsContainer: {
    flex: 1,
    backgroundColor: colors.lightGray,
    padding: spacing.lg,
    justifyContent: 'center',
  },
  resultCard: {
    ...shadows.medium,
  },
  resultHeader: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  resultTitle: {
    ...typography.h3,
    marginTop: spacing.md,
    color: colors.railwayBlue,
  },
  resultDetails: {
    marginTop: spacing.lg,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray,
  },
  detailLabel: {
    ...typography.body1,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  detailValue: {
    ...typography.body1,
    color: colors.textSecondary,
    flex: 1,
    textAlign: 'right',
  },
  qualityChip: {
    marginLeft: spacing.md,
  },
  qualityText: {
    color: colors.white,
    fontWeight: 'bold',
  },
  statusChip: {
    marginLeft: spacing.md,
  },
  statusText: {
    color: colors.white,
    fontWeight: 'bold',
  },
  errorText: {
    textAlign: 'center',
    color: colors.error,
    marginTop: spacing.md,
  },
  cardActions: {
    justifyContent: 'space-around',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: spacing.xs,
  },
});

export default QRScannerScreen;