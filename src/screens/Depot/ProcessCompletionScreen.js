import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  StatusBar,
  BackHandler,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  Chip,
  Surface,
  Divider,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import UniversalIcon from '../../components/common/UniversalIcon';
import { useTranslation } from '../../i18n';
import { colors, spacing, typography, shadows } from '../../config/theme';

const { width } = Dimensions.get('window');

const ProcessCompletionScreen = ({ navigation, route }) => {
  const { t } = useTranslation();
  const { 
    verificationData, 
    qualityData, 
    documentationData, 
    locationData 
  } = route.params || {};

  const [fadeAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(0.8));
  const [slideAnim] = useState(new Animated.Value(50));

  useEffect(() => {
    // Animate the success screen
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();

    // Handle back button to prevent going back
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      navigateToDashboard();
      return true;
    });

    return () => backHandler.remove();
  }, []);

  const navigateToDashboard = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'DepotDashboard' }],
    });
  };

  const getQualityGrade = (score) => {
    if (score >= 9) return { grade: 'A+', color: colors.success };
    if (score >= 8) return { grade: 'A', color: colors.success };
    if (score >= 7) return { grade: 'B+', color: colors.info };
    if (score >= 6) return { grade: 'B', color: colors.warning };
    return { grade: 'C', color: colors.error };
  };

  const overallGrade = getQualityGrade(qualityData?.overallScore || 8.5);

  // Generate completion summary
  const processedDate = new Date().toLocaleDateString('en-IN');
  const processedTime = new Date().toLocaleTimeString('en-IN', { 
    hour: '2-digit', 
    minute: '2-digit' 
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.success} />
      
      {/* Success Header */}
      <LinearGradient
        colors={[colors.success, '#218838']}
        style={styles.header}
      >
        <Animated.View 
          style={[
            styles.successIndicator,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <View style={styles.successIcon}>
            <UniversalIcon name="check-circle" size={80} color={colors.white} />
          </View>
          <Title style={styles.successTitle}>{t('completion.processComplete')}</Title>
          <Paragraph style={styles.successSubtitle}>
            {t('completion.itemSuccessfullyProcessed')}
          </Paragraph>
        </Animated.View>
      </LinearGradient>

      <Animated.ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        opacity={fadeAnim}
        transform={[{ translateY: slideAnim }]}
      >
        {/* Process Summary */}
        <Card style={styles.summaryCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>{t('completion.processSummary')}</Title>
            
            <View style={styles.summaryGrid}>
              <View style={styles.summaryItem}>
                <View style={styles.summaryIcon}>
                  <UniversalIcon name="qr-code" size={24} color={colors.railwayBlue} />
                </View>
                <Text style={styles.summaryLabel}>{t('completion.itemVerified')}</Text>
                <Text style={styles.summaryValue}>
                  {verificationData?.productName || 'Railway Component'}
                </Text>
              </View>

              <View style={styles.summaryItem}>
                <View style={styles.summaryIcon}>
                  <UniversalIcon name="verified" size={24} color={overallGrade.color} />
                </View>
                <Text style={styles.summaryLabel}>{t('completion.qualityAssessed')}</Text>
                <Chip 
                  style={[styles.gradeChip, { backgroundColor: overallGrade.color }]}
                  textStyle={styles.gradeText}
                >
                  {overallGrade.grade}
                </Chip>
              </View>

              <View style={styles.summaryItem}>
                <View style={styles.summaryIcon}>
                  <UniversalIcon name="photo-camera" size={24} color={colors.info} />
                </View>
                <Text style={styles.summaryLabel}>{t('completion.documented')}</Text>
                <Text style={styles.summaryValue}>
                  {documentationData?.photos?.length || 3} {t('completion.photos')}
                </Text>
              </View>

              <View style={styles.summaryItem}>
                <View style={styles.summaryIcon}>
                  <UniversalIcon name="location-on" size={24} color={colors.railwayOrange} />
                </View>
                <Text style={styles.summaryLabel}>{t('completion.locationAssigned')}</Text>
                <Text style={styles.summaryValue}>
                  {locationData?.zoneName || 'Zone A-12'}
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Item Details */}
        <Card style={styles.detailsCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>{t('completion.itemDetails')}</Title>
            
            <View style={styles.detailsList}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>{t('scanner.componentId')}:</Text>
                <Text style={styles.detailValue}>
                  {verificationData?.componentId || 'VEND-ECLP-1234567890'}
                </Text>
              </View>
              
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>{t('scanner.vendor')}:</Text>
                <Text style={styles.detailValue}>
                  {verificationData?.vendor || 'RailTech Solutions'}
                </Text>
              </View>
              
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>{t('scanner.quantity')}:</Text>
                <Text style={styles.detailValue}>
                  {verificationData?.quantity || 50} {t('dashboard.items')}
                </Text>
              </View>
              
              <Divider style={styles.divider} />
              
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>{t('completion.processedDate')}:</Text>
                <Text style={styles.detailValue}>{processedDate}</Text>
              </View>
              
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>{t('completion.processedTime')}:</Text>
                <Text style={styles.detailValue}>{processedTime}</Text>
              </View>
              
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>{t('completion.processedBy')}:</Text>
                <Text style={styles.detailValue}>Quality Inspector</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Quality Scores */}
        {qualityData && (
          <Card style={styles.qualityCard}>
            <Card.Content>
              <Title style={styles.cardTitle}>{t('completion.qualityScores')}</Title>
              
              <View style={styles.scoreRow}>
                <Text style={styles.scoreLabel}>{t('completion.overallScore')}:</Text>
                <Text style={[styles.scoreValue, { color: overallGrade.color }]}>
                  {qualityData.overallScore || 8.5}/10
                </Text>
              </View>
              
              <View style={styles.parametersList}>
                {Object.entries(qualityData?.parameters || {}).slice(0, 4).map(([param, score]) => (
                  <View key={param} style={styles.parameterRow}>
                    <Text style={styles.parameterName}>
                      {param.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </Text>
                    <Text style={styles.parameterScore}>{score}/10</Text>
                  </View>
                ))}
              </View>
            </Card.Content>
          </Card>
        )}

        {/* Next Steps */}
        <Card style={styles.nextStepsCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>{t('completion.nextSteps')}</Title>
            
            <View style={styles.stepsList}>
              <View style={styles.stepItem}>
                <UniversalIcon name="check-circle" size={20} color={colors.success} />
                <Text style={styles.stepText}>{t('completion.itemAddedToInventory')}</Text>
              </View>
              
              <View style={styles.stepItem}>
                <UniversalIcon name="check-circle" size={20} color={colors.success} />
                <Text style={styles.stepText}>{t('completion.qualityRecordsUpdated')}</Text>
              </View>
              
              <View style={styles.stepItem}>
                <UniversalIcon name="check-circle" size={20} color={colors.success} />
                <Text style={styles.stepText}>{t('completion.locationMappingComplete')}</Text>
              </View>
              
              <View style={styles.stepItem}>
                <UniversalIcon name="notification" size={20} color={colors.info} />
                <Text style={styles.stepText}>{t('completion.vendorNotificationSent')}</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <Button
            mode="outlined"
            onPress={() => navigation.navigate('QualityReports')}
            style={styles.secondaryButton}
            contentStyle={styles.buttonContent}
          >
            {t('completion.viewReports')}
          </Button>
          
          <Button
            mode="contained"
            onPress={navigateToDashboard}
            style={styles.primaryButton}
            contentStyle={styles.buttonContent}
          >
            {t('completion.backToDashboard')}
          </Button>
        </View>

        <View style={{ height: 50 }} />
      </Animated.ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightGray,
  },
  header: {
    paddingTop: 60,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
  },
  successIndicator: {
    alignItems: 'center',
  },
  successIcon: {
    marginBottom: spacing.lg,
  },
  successTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  successSubtitle: {
    fontSize: 16,
    color: colors.white,
    opacity: 0.9,
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
  },
  summaryCard: {
    marginBottom: spacing.lg,
    ...shadows.medium,
  },
  cardTitle: {
    color: colors.railwayBlue,
    marginBottom: spacing.md,
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  summaryItem: {
    width: '48%',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  summaryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  summaryLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  gradeChip: {
    height: 28,
  },
  gradeText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 14,
  },
  detailsCard: {
    marginBottom: spacing.lg,
    ...shadows.medium,
  },
  detailsList: {
    gap: spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    flex: 1,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    flex: 1,
    textAlign: 'right',
  },
  divider: {
    marginVertical: spacing.sm,
  },
  qualityCard: {
    marginBottom: spacing.lg,
    ...shadows.medium,
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  scoreLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  scoreValue: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  parametersList: {
    gap: spacing.sm,
  },
  parameterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  parameterName: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  parameterScore: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.railwayBlue,
  },
  nextStepsCard: {
    marginBottom: spacing.lg,
    ...shadows.medium,
  },
  stepsList: {
    gap: spacing.md,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  stepText: {
    fontSize: 14,
    color: colors.textPrimary,
    flex: 1,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: colors.success,
  },
  secondaryButton: {
    flex: 1,
    borderColor: colors.railwayBlue,
  },
  buttonContent: {
    paddingVertical: spacing.sm,
  },
});

export default ProcessCompletionScreen;