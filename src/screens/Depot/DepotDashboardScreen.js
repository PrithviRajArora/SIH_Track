import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  RefreshControl,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Chip,
  Surface,
  FAB,
  Button,
  ProgressBar,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import UniversalIcon from '../../components/common/UniversalIcon';
import { useTranslation } from '../../i18n';
import { colors, spacing, typography, shadows } from '../../config/theme';

const { width } = Dimensions.get('window');
const cardWidth = (width - spacing.lg * 3) / 2;

const DepotDashboardScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const [dashboardData, setDashboardData] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Mock depot data
  const depotStats = {
    todayReceipts: 24,
    pendingQA: 8,
    completedQA: 16,
    rejectedItems: 3,
    averageQualityScore: 8.4,
    inventoryItems: 1847,
    criticalStock: 4,
    lowStock: 12,
    totalValue: 2847650,
    recentActivities: [
      {
        id: 1,
        type: 'receipt',
        description: 'Rail Clips batch ERC-156 received and verified',
        time: '10 mins ago',
        icon: 'receipt',
        color: colors.success,
      },
      {
        id: 2,
        type: 'quality',
        description: 'Quality assessment completed for RPD-089',
        time: '25 mins ago',
        icon: 'verified',
        color: colors.info,
      },
      {
        id: 3,
        type: 'rejection',
        description: 'Track Bolts TBL-045 rejected due to surface defects',
        time: '45 mins ago',
        icon: 'error',
        color: colors.error,
      },
      {
        id: 4,
        type: 'inventory',
        description: 'Sleepers stock level reached reorder point',
        time: '1 hour ago',
        icon: 'warning',
        color: colors.warning,
      },
      {
        id: 5,
        type: 'assignment',
        description: 'Rail Liners assigned to storage zone C-15-2',
        time: '2 hours ago',
        icon: 'location-on',
        color: colors.railwayBlue,
      },
    ],
    qualityMetrics: {
      surfaceFinish: 8.2,
      dimensions: 9.1,
      materialIntegrity: 8.7,
      durability: 7.9,
      compliance: 9.3,
    }
  };

  const quickActions = [
    {
      id: 'scan',
      title: t('depot.scanner'),
      subtitle: t('depot.reception'),
      icon: 'qr-code-scanner',
      color: colors.railwayOrange,
      screen: 'QRScanner',
      gradient: [colors.railwayOrange, '#E55A2B'],
    },
    {
      id: 'inventory',
      title: t('depot.inventory'),
      subtitle: t('depot.viewStock'),
      icon: 'inventory',
      color: colors.railwayBlue,
      screen: 'InventoryGrid',
      gradient: [colors.railwayBlue, colors.railwayDarkBlue],
    },
    {
      id: 'quality',
      title: t('depot.qualityReports'),
      subtitle: t('depot.assessmentSummary'),
      icon: 'analytics',
      color: colors.success,
      screen: 'QualityReports',
      gradient: [colors.success, '#218838'],
    },
    {
      id: 'rejected',
      title: t('depot.rejectedItems'),
      subtitle: t('depot.reviewRejections'),
      icon: 'error',
      color: colors.error,
      screen: 'RejectedItems',
      gradient: [colors.error, '#C82333'],
    },
  ];

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setDashboardData(depotStats);
    setIsRefreshing(false);
  };

  const handleQuickAction = (action) => {
    if (action.screen === 'RejectedItems') {
      // For demo, navigate to inventory for now
      navigation.navigate('InventoryGrid', { 
        assessmentData: null,
        status: 'rejected'
      });
    } else {
      navigation.navigate(action.screen);
    }
  };

  const getQualityGrade = (score) => {
    if (score >= 9) return { grade: 'A+', color: colors.success };
    if (score >= 8) return { grade: 'A', color: colors.success };
    if (score >= 7) return { grade: 'B+', color: colors.info };
    if (score >= 6) return { grade: 'B', color: colors.warning };
    return { grade: 'C', color: colors.error };
  };

  const overallGrade = getQualityGrade(depotStats.averageQualityScore);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.railwayBlue} />
      
      {/* Header */}
      <LinearGradient
        colors={[colors.railwayBlue, colors.railwayDarkBlue]}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View style={styles.headerText}>
            <Title style={styles.headerTitle}>{t('depot.management')}</Title>
            <Paragraph style={styles.headerSubtitle}>
              {t('depot.qualityAssurance')}
            </Paragraph>
          </View>
          <View style={styles.headerStats}>
            <Surface style={styles.todayCard}>
              <Text style={styles.todayCount}>{depotStats.todayReceipts}</Text>
              <Text style={styles.todayLabel}>{t('depot.todaysReceipts')}</Text>
            </Surface>
          </View>
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={loadDashboardData}
            colors={[colors.railwayOrange]}
          />
        }
      >
        {/* Quick Actions */}
        <View style={styles.section}>
          <Title style={styles.sectionTitle}>{t('dashboard.quickActions')}</Title>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={styles.actionCard}
                onPress={() => handleQuickAction(action)}
              >
                <LinearGradient
                  colors={action.gradient}
                  style={styles.actionGradient}
                >
                  <UniversalIcon 
                    name={action.icon} 
                    size={28} 
                    color={colors.white} 
                  />
                  <Text style={styles.actionTitle}>{action.title}</Text>
                  <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Stock Alerts */}
        <View style={styles.section}>
          <Title style={styles.sectionTitle}>{t('depot.stockAlerts')}</Title>
          <View style={styles.alertsContainer}>
            <Surface style={[styles.alertCard, styles.criticalAlert]}>
              <UniversalIcon name="error" size={24} color={colors.error} />
              <View style={styles.alertContent}>
                <Text style={styles.alertTitle}>{t('depot.criticalStock')}</Text>
                <Text style={styles.alertValue}>{depotStats.criticalStock} {t('dashboard.items')}</Text>
              </View>
              <TouchableOpacity 
                style={styles.alertButton}
                onPress={() => navigation.navigate('InventoryGrid', { filter: 'critical' })}
              >
                <UniversalIcon name="arrow-forward" size={16} color={colors.error} />
              </TouchableOpacity>
            </Surface>

            <Surface style={[styles.alertCard, styles.warningAlert]}>
              <UniversalIcon name="warning" size={24} color={colors.warning} />
              <View style={styles.alertContent}>
                <Text style={styles.alertTitle}>{t('depot.lowStock')}</Text>
                <Text style={styles.alertValue}>{depotStats.lowStock} {t('dashboard.items')}</Text>
              </View>
              <TouchableOpacity 
                style={styles.alertButton}
                onPress={() => navigation.navigate('InventoryGrid', { filter: 'low' })}
              >
                <UniversalIcon name="arrow-forward" size={16} color={colors.warning} />
              </TouchableOpacity>
            </Surface>
          </View>
        </View>

        {/* Key Metrics */}
        <View style={styles.section}>
          <Title style={styles.sectionTitle}>{t('depot.keyMetrics')}</Title>
          
          <View style={styles.metricsGrid}>
            <Card style={styles.metricCard}>
              <Card.Content style={styles.metricContent}>
                <View style={styles.metricHeader}>
                  <UniversalIcon name="pending" size={24} color={colors.warning} />
                  <Text style={styles.metricValue}>{depotStats.pendingQA}</Text>
                </View>
                <Text style={styles.metricLabel}>{t('depot.pendingQA')}</Text>
                <ProgressBar 
                  progress={depotStats.pendingQA / depotStats.todayReceipts} 
                  color={colors.warning}
                  style={styles.progressBar}
                />
              </Card.Content>
            </Card>

            <Card style={styles.metricCard}>
              <Card.Content style={styles.metricContent}>
                <View style={styles.metricHeader}>
                  <UniversalIcon name="check-circle" size={24} color={colors.success} />
                  <Text style={styles.metricValue}>{depotStats.completedQA}</Text>
                </View>
                <Text style={styles.metricLabel}>{t('depot.completedQA')}</Text>
                <ProgressBar 
                  progress={depotStats.completedQA / depotStats.todayReceipts} 
                  color={colors.success}
                  style={styles.progressBar}
                />
              </Card.Content>
            </Card>

            <Card style={styles.metricCard}>
              <Card.Content style={styles.metricContent}>
                <View style={styles.metricHeader}>
                  <UniversalIcon name="inventory" size={24} color={colors.railwayBlue} />
                  <Text style={styles.metricValue}>{depotStats.inventoryItems.toLocaleString()}</Text>
                </View>
                <Text style={styles.metricLabel}>{t('dashboard.inventoryItems')}</Text>
                <Text style={styles.metricSubtext}>
                  ₹{(depotStats.totalValue / 1000000).toFixed(1)}M {t('inventory.value')}
                </Text>
              </Card.Content>
            </Card>

            <Card style={styles.metricCard}>
              <Card.Content style={styles.metricContent}>
                <View style={styles.metricHeader}>
                  <UniversalIcon name="verified" size={24} color={overallGrade.color} />
                  <Chip style={[styles.gradeChip, { backgroundColor: overallGrade.color }]}>
                    <Text style={styles.gradeText}>{overallGrade.grade}</Text>
                  </Chip>
                </View>
                <Text style={styles.metricLabel}>{t('depot.qualityGrade')}</Text>
                <Text style={styles.metricSubtext}>
                  {t('dashboard.average')}: {depotStats.averageQualityScore}/10
                </Text>
              </Card.Content>
            </Card>
          </View>
        </View>

        {/* Quality Metrics Breakdown */}
        <View style={styles.section}>
          <Title style={styles.sectionTitle}>{t('dashboard.qualityParameters')}</Title>
          <Card style={styles.qualityCard}>
            <Card.Content>
              {Object.entries(depotStats.qualityMetrics).map(([param, score]) => (
                <View key={param} style={styles.qualityRow}>
                  <View style={styles.qualityInfo}>
                    <Text style={styles.qualityParam}>
                      {param.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </Text>
                    <Text style={styles.qualityScore}>{score}/10</Text>
                  </View>
                  <View style={styles.qualityBarContainer}>
                    <ProgressBar 
                      progress={score / 10} 
                      color={score >= 8 ? colors.success : score >= 6 ? colors.warning : colors.error}
                      style={styles.qualityBar}
                    />
                  </View>
                </View>
              ))}
            </Card.Content>
          </Card>
        </View>


        {/* Recent Activity */}
        <View style={styles.section}>
          <Title style={styles.sectionTitle}>{t('dashboard.recentActivity')}</Title>
          <Card style={styles.activityCard}>
            <Card.Content>
              {depotStats.recentActivities.map((activity) => (
                <View key={activity.id} style={styles.activityItem}>
                  <Surface style={[styles.activityIcon, { backgroundColor: activity.color }]}>
                    <UniversalIcon name={activity.icon} size={16} color={colors.white} />
                  </Surface>
                  <View style={styles.activityContent}>
                    <Text style={styles.activityText}>{activity.description}</Text>
                    <Text style={styles.activityTime}>{activity.time}</Text>
                  </View>
                </View>
              ))}
            </Card.Content>
          </Card>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Floating Action Button */}
      <FAB
        icon="qrcode-scan"
        style={styles.fab}
        onPress={() => navigation.navigate('QRScanner')}
        color={colors.white}
      />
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
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    ...typography.h3,
    color: colors.white,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    color: colors.white,
    opacity: 0.9,
    fontSize: 14,
  },
  headerStats: {
    marginLeft: spacing.md,
  },
  todayCard: {
    padding: spacing.md,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: colors.white,
    ...shadows.medium,
    minWidth: 80,
  },
  todayCount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.railwayOrange,
  },
  todayLabel: {
    fontSize: 11,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h4,
    color: colors.railwayBlue,
    marginBottom: spacing.md,
    marginHorizontal: spacing.lg,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.lg,
    justifyContent: 'space-between',
  },
  actionCard: {
    width: cardWidth,
    marginBottom: spacing.md,
    borderRadius: 16,
    overflow: 'hidden',
    ...shadows.medium,
  },
  actionGradient: {
    padding: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 120,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.white,
    marginTop: spacing.md,
    textAlign: 'center',
  },
  actionSubtitle: {
    fontSize: 12,
    color: colors.white,
    opacity: 0.9,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.lg,
    justifyContent: 'space-between',
  },
  metricCard: {
    width: cardWidth,
    marginBottom: spacing.md,
    ...shadows.light,
  },
  metricContent: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  metricHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: spacing.sm,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.railwayBlue,
  },
  metricLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  metricSubtext: {
    fontSize: 11,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  progressBar: {
    width: '100%',
    height: 6,
    borderRadius: 3,
  },
  gradeChip: {
    height: 24,
    minWidth: 40,
    justifyContent: 'center',
  },
  gradeText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  qualityCard: {
    marginHorizontal: spacing.lg,
    ...shadows.light,
  },
  qualityRow: {
    marginBottom: spacing.md,
  },
  qualityInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  qualityParam: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  qualityScore: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.railwayBlue,
  },
  qualityBarContainer: {
    width: '100%',
  },
  qualityBar: {
    height: 4,
    borderRadius: 2,
  },
  alertsContainer: {
    paddingHorizontal: spacing.lg,
  },
  alertCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.sm,
    ...shadows.light,
  },
  criticalAlert: {
    backgroundColor: colors.lightRed,
  },
  warningAlert: {
    backgroundColor: colors.lightYellow,
  },
  alertContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  alertTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  alertValue: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  alertButton: {
    padding: spacing.sm,
  },
  activityCard: {
    marginHorizontal: spacing.lg,
    ...shadows.light,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  activityIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.small,
  },
  activityContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  activityText: {
    fontSize: 14,
    color: colors.textPrimary,
    lineHeight: 18,
  },
  activityTime: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  fab: {
    position: 'absolute',
    margin: spacing.lg,
    right: 0,
    bottom: 0,
    backgroundColor: colors.railwayOrange,
  },
});

export default DepotDashboardScreen;