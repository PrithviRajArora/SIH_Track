import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  ScrollView,
  Animated,
} from 'react-native';
import {
  Card,
  Title,
  ActivityIndicator,
  Chip,
  Button,
} from 'react-native-paper';
import { CameraView } from 'expo-camera';
import { useCameraPermissions } from 'expo-camera';
import UniversalIcon from '../../components/common/UniversalIcon';

import { useAuth } from '../../contexts/AuthContext';
import { colors, spacing, typography, shadows } from '../../config/theme';

const QRScannerInspectionScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [scannedData, setScannedData] = useState(null);
  const [flashMode, setFlashMode] = useState('off');
  const [processing, setProcessing] = useState(false);
  const cameraRef = useRef(null);
  const scanLineAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!permission) {
      requestPermission();
    }
  }, []);

  useEffect(() => {
    const animateScanLine = () => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(scanLineAnimation, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: false, // Changed to false since we're animating 'top'
          }),
          Animated.timing(scanLineAnimation, {
            toValue: 0,
            duration: 2000,
            useNativeDriver: false, // Changed to false since we're animating 'top'
          }),
        ])
      ).start();
    };

    if (!processing && !scannedData) {
      animateScanLine();
    }
    
    return () => scanLineAnimation.stopAnimation();
  }, [processing, scannedData]);

  const handleBarCodeScanned = ({ data }) => {
    // Prevent scanning if already processing or scanned
    if (scanned || processing || scannedData) {
      return;
    }
    
    setScanned(true);
    setProcessing(true);
    
    // Simulate processing delay
    setTimeout(() => {
      const result = parseComponentData(data);
      
      setScannedData(result);
      setProcessing(false);
    }, 1500);
  };

  const parseComponentData = (qrData) => {
    const predefinedComponents = {
      'PRIT-ECLP-5361346512': {
        componentId: 'PRIT-ECLP-5361346512',
        productName: 'Elastic Rail Clips',
        vendor: 'Prithviraj and Sons',
        qualityStatus: 'Excellent',
        qualityColor: colors.success,
        warrantyExpiresOn: 'December 15, 2032'
      },
      'MANI-RPDS-7162664245': {
        componentId: 'MANI-RPDS-7162664245',
        productName: 'Rail Pads',
        vendor: 'Manish Srivastav Ltd.',
        qualityStatus: 'Excellent',
        qualityColor: colors.success,
        warrantyExpiresOn: 'March 22, 2031'
      },
      'PART-RLNR-5926716901': {
        componentId: 'PART-RLNR-5926716901',
        productName: 'Rail Liners',
        vendor: 'Parthie Path Illuminators Ltd.',
        qualityStatus: 'Fair',
        qualityColor: colors.error,
        warrantyExpiresOn: 'August 8, 2029'
      },
      'SHRE-SLPR-7295100816': {
        componentId: 'SHRE-SLPR-7295100816',
        productName: 'Sleepers',
        vendor: 'Shreya and Sons',
        qualityStatus: 'Good',
        qualityColor: colors.warning,
        warrantyExpiresOn: 'November 30, 2035'
      }
    };

    const componentData = predefinedComponents[qrData];
    
    if (componentData) {
      return {
        ...componentData,
        status: 'Inspection Complete',
        inspectionDate: new Date().toLocaleString(),
        scannedAt: new Date().toLocaleString(),
        inspectionResult: componentData.qualityStatus === 'Excellent' || componentData.qualityStatus === 'Good' ? 'Passed' : 'Attention Required',
      };
    } else {
      // Unknown QR code - potentially counterfeit
      return {
        componentId: qrData,
        productName: 'Unknown Component',
        vendor: 'Unknown Vendor',
        status: 'WARNING: Not in Database',
        inspectionDate: new Date().toLocaleString(),
        scannedAt: new Date().toLocaleString(),
        qualityStatus: 'Suspicious',
        qualityColor: colors.error,
        warrantyExpiresOn: 'Unknown',
        inspectionResult: 'FAILED - Potential Counterfeit',
        isCounterfeitWarning: true,
        warningMessage: 'This component is not in our database and may be counterfeit. Do not install and report to authorities.'
      };
    }
  };

  const resetScanner = () => {
    setScanned(false);
    setScannedData(null);
    setProcessing(false);
  };

  const toggleFlash = () => {
    // Don't trigger scanning when toggling flash
    setFlashMode(current => current === 'off' ? 'torch' : 'off');
  };

  if (!permission) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.permissionContainer}>
          <ActivityIndicator size="large" color={colors.railwayOrange} />
          <Text style={styles.permissionText}>Requesting camera permission...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.container}>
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
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      
      <ScrollView style={styles.scrollView} bounces={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <UniversalIcon name="arrow-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Inspection Scanner</Text>
          <TouchableOpacity
            style={[styles.flashButton, flashMode === 'torch' && styles.flashActive]}
            onPress={toggleFlash}
          >
            <UniversalIcon
              name={flashMode === 'torch' ? "flash-on" : "flash-off"}
              size={24}
              color={flashMode === 'torch' ? colors.white : colors.textPrimary}
            />
          </TouchableOpacity>
        </View>

        {/* Camera Scanner */}
        <View style={styles.cameraContainer}>
          <CameraView
            ref={cameraRef}
            style={styles.camera}
            facing="back"
            flash={flashMode}
            onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
            barcodeScannerSettings={{
              barcodeTypes: ['qr'],
            }}
          />
          
          {/* Scanner Overlay */}
          <View style={styles.overlay}>
            {/* Just the animated scanning line */}
            {!processing && !scannedData && (
              <Animated.View
                style={[
                  styles.animatedLine,
                  {
                    top: scanLineAnimation.interpolate({
                      inputRange: [0, 1],
                      outputRange: [80, 220] // Move across the center area of camera
                    })
                  }
                ]}
              />
            )}
            
            {/* Processing indicator */}
            {processing && (
              <View style={styles.processingIndicator}>
                <ActivityIndicator size={40} color={colors.railwayOrange} />
                <Text style={styles.processingText}>Processing...</Text>
              </View>
            )}
          </View>
        </View>
        
        {/* Instructions */}
        <View style={styles.instructionsContainer}>
          <Text style={styles.instructionsText}>
            Position the QR code within the frame to scan for inspection
          </Text>
        </View>

        {/* Results - Shown inline below scanner */}
        {scannedData && (
          <View style={styles.resultsSection}>
            <Card style={styles.resultCard}>
              <Card.Content style={styles.cardContent}>
                <View style={styles.resultHeader}>
                  <UniversalIcon 
                    name={scannedData.isCounterfeitWarning ? "warning" : "check-circle"} 
                    size={32} 
                    color={scannedData.isCounterfeitWarning ? colors.error : colors.success} 
                  />
                  <Title style={[
                    styles.resultTitle, 
                    { color: scannedData.isCounterfeitWarning ? colors.error : colors.success }
                  ]}>
                    {scannedData.isCounterfeitWarning ? 'WARNING: Potential Counterfeit' : 'Inspection Complete'}
                  </Title>
                </View>
                
                <View style={styles.resultDetails}>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Component ID</Text>
                    <Text style={styles.detailValue}>{scannedData.componentId}</Text>
                  </View>
                  
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Product</Text>
                    <Text style={styles.detailValue}>{scannedData.productName}</Text>
                  </View>
                  
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Vendor</Text>
                    <Text style={styles.detailValue}>{scannedData.vendor}</Text>
                  </View>
                  
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Inspection Date</Text>
                    <Text style={styles.detailValue}>{scannedData.inspectionDate}</Text>
                  </View>
                  
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Quality Status</Text>
                    <Chip
                      style={[
                        styles.qualityChip,
                        { backgroundColor: scannedData.qualityColor }
                      ]}
                      textStyle={styles.chipText}
                    >
                      {scannedData.qualityStatus}
                    </Chip>
                  </View>
                  
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Inspection Result</Text>
                    <Chip
                      style={[
                        styles.statusChip, 
                        { backgroundColor: scannedData.inspectionResult === 'Passed' ? colors.success : colors.warning }
                      ]}
                      textStyle={styles.chipText}
                    >
                      {scannedData.inspectionResult}
                    </Chip>
                  </View>
                  
                  {scannedData.warrantyExpiresOn && (
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Warranty Expires On</Text>
                      <Text style={styles.detailValue}>{scannedData.warrantyExpiresOn}</Text>
                    </View>
                  )}
                </View>
                
                {/* Warning message for counterfeit */}
                {scannedData.isCounterfeitWarning && (
                  <View style={styles.warningContainer}>
                    <Text style={styles.warningText}>
                      {scannedData.warningMessage}
                    </Text>
                  </View>
                )}
              </Card.Content>
            </Card>
            
            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <Button
                mode="contained"
                onPress={resetScanner}
                style={[styles.actionButton, styles.scanAnotherButton]}
                contentStyle={styles.buttonContent}
              >
                Scan Another
              </Button>
              <Button
                mode="outlined"
                onPress={() => navigation.goBack()}
                style={[styles.actionButton, styles.doneButton]}
                contentStyle={styles.buttonContent}
              >
                Done
              </Button>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
    backgroundColor: colors.white,
  },
  permissionText: {
    ...typography.body1,
    textAlign: 'center',
    marginVertical: spacing.lg,
    color: colors.textSecondary,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.lightGray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    ...typography.h4,
    color: colors.textPrimary,
    fontWeight: 'bold',
  },
  flashButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.lightGray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flashActive: {
    backgroundColor: colors.railwayOrange,
  },
  cameraContainer: {
    height: 300,
    margin: spacing.lg,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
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
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  animatedLine: {
    position: 'absolute',
    left: 40,
    right: 40,
    height: 3,
    backgroundColor: colors.railwayOrange,
    borderRadius: 2,
    shadowColor: colors.railwayOrange,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 6,
    elevation: 6,
  },
  processingIndicator: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  processingText: {
    ...typography.body1,
    color: colors.white,
    fontWeight: 'bold',
    marginTop: spacing.sm,
    textShadowColor: 'rgba(0,0,0,0.7)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  instructionsContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.lightGray,
    marginHorizontal: spacing.lg,
    borderRadius: 12,
  },
  instructionsText: {
    ...typography.body2,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  resultsSection: {
    padding: spacing.lg,
  },
  resultCard: {
    backgroundColor: colors.white,
    ...shadows.medium,
    borderRadius: 12,
  },
  cardContent: {
    paddingVertical: spacing.lg,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  resultTitle: {
    ...typography.h5,
    marginLeft: spacing.md,
    color: colors.success,
    fontWeight: 'bold',
  },
  resultDetails: {
    marginTop: spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  detailLabel: {
    ...typography.body2,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  detailValue: {
    ...typography.body2,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  qualityChip: {
    height: 28,
  },
  chipText: {
    ...typography.caption,
    color: colors.white,
    fontWeight: 'bold',
  },
  statusChip: {
    height: 28,
  },
  actionButtons: {
    flexDirection: 'row',
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  actionButton: {
    flex: 1,
  },
  buttonContent: {
    paddingVertical: spacing.sm,
  },
  scanAnotherButton: {
    backgroundColor: colors.railwayOrange,
  },
  doneButton: {
    borderColor: colors.railwayOrange,
  },
  warningContainer: {
    marginTop: spacing.lg,
    padding: spacing.md,
    backgroundColor: colors.error + '20', // Light red background
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.error,
  },
  warningText: {
    ...typography.body2,
    color: colors.error,
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: 20,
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
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 20,
  },
  headerTitle: {
    ...typography.h5,
    color: colors.white,
    marginLeft: spacing.sm,
    fontWeight: 'bold',
  },
  flashButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  flashActive: {
    backgroundColor: 'rgba(255, 107, 53, 0.3)',
  },
  scanningArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  scanFrame: {
    width: 280,
    height: 280,
    position: 'relative',
  },
  cornerMarker: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderColor: colors.railwayOrange,
    borderWidth: 4,
  },
  topLeftCorner: {
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    borderTopLeftRadius: 12,
  },
  topRightCorner: {
    top: 0,
    right: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
    borderTopRightRadius: 12,
  },
  bottomLeftCorner: {
    bottom: 0,
    left: 0,
    borderRightWidth: 0,
    borderTopWidth: 0,
    borderBottomLeftRadius: 12,
  },
  bottomRightCorner: {
    bottom: 0,
    right: 0,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderBottomRightRadius: 12,
  },
  animatedLine: {
    position: 'absolute',
    top: '50%',
    left: 20,
    right: 20,
    height: 3,
    backgroundColor: colors.railwayOrange,
    borderRadius: 2,
    shadowColor: colors.railwayOrange,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 8,
  },
  processingIndicator: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -50 }, { translateY: -50 }],
    alignItems: 'center',
  },
  processingCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(0,0,0,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  processingLabel: {
    ...typography.body1,
    color: colors.white,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  instructionsContainer: {
    marginTop: spacing.xl,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 16,
  },
  instructionsText: {
    ...typography.body2,
    color: colors.white,
    textAlign: 'center',
    opacity: 0.9,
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
  backButtonFallback: {
    backgroundColor: colors.railwayOrange,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: 8,
    marginTop: spacing.lg,
  },
  backButtonText: {
    color: colors.white,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default QRScannerInspectionScreen;
