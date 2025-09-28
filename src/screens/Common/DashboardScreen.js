import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  Chip,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import UniversalIcon from '../../components/common/UniversalIcon';

import { useAuth } from '../../contexts/AuthContext';
import { useTranslation } from '../../i18n';
import { colors, spacing, typography, shadows } from '../../config/theme';

const { width } = Dimensions.get('window');
const cardWidth = (width - spacing.xl * 3) / 2;

const DashboardScreen = ({ navigation }) => {
  const { user } = useAuth();
  const { t, language } = useTranslation();

  const getDashboardData = (role) => {
    const baseData = {
      greeting: `${t('dashboard.welcome')}, ${user?.name?.split(' ')[0] || 'User'}`,
      subtitle: `${user?.permissions?.includes('admin') ? t('dashboard.adminDashboard') : t('dashboard.userDashboard')}`,
    };

    switch (role) {
      case 'vendor':
        return {
          ...baseData,
          metrics: [
            { title: t('vendor.totalBatches'), value: '156', icon: 'inventory-2', color: colors.railwayBlue },
            { title: t('vendor.qrGenerated'), value: '142', icon: 'qr-code', color: colors.railwayOrange },
            { title: t('vendor.pendingApproval'), value: '8', icon: 'hourglass-empty', color: colors.warning },
            { title: t('vendor.qualityScore'), value: '9.2', icon: 'star', color: colors.success },
          ],
          quickActions: [
            { title: t('dashboard.generateQR'), icon: 'qr-code', color: colors.railwayOrange, screen: 'QRGenerator' },
            { title: t('dashboard.newBatch'), icon: 'add-box', color: colors.success, screen: 'BatchManagement' },
            { title: t('dashboard.qualityCheck'), icon: 'fact-check', color: colors.info, screen: 'QualityControl' },
          ],
          recentActivity: [
            { text: 'QR code generated for batch ERC-123456', time: '2 mins ago', icon: 'qr-code' },
            { text: 'Quality check completed for batch RPD-789012', time: '15 mins ago', icon: 'check-circle' },
            { text: 'New batch RLN-345678 created', time: '1 hour ago', icon: 'add-box' },
          ],
        };

      case 'trackman':
        return {
          ...baseData,
          metrics: [
            { title: t('trackman.inspectionsToday'), value: '24', icon: 'search', color: colors.railwayBlue },
            { title: t('trackman.installationsToday'), value: '18', icon: 'build', color: colors.success },
            { title: t('trackman.componentsScanned'), value: '187', icon: 'qr-code-scanner', color: colors.railwayOrange },
            { title: t('trackman.syncPending'), value: '12', icon: 'sync', color: colors.warning },
          ],
          quickActions: [
            { title: 'Installation Scanner', icon: 'build', color: colors.railwayOrange, screen: 'QRScannerInstallation' },
            { title: 'Inspection Scanner', icon: 'search', color: colors.railwayBlue, screen: 'QRScannerInspection' },
            { title: t('dashboard.syncData'), icon: 'sync', color: colors.info, screen: 'OfflineSync' },
          ],
          recentActivity: [
            { text: 'Component ERC-123456 installed successfully', time: '5 mins ago', icon: 'check-circle' },
            { text: 'Quality inspection completed for RPD-789012', time: '30 mins ago', icon: 'search' },
            { text: 'Offline data synchronized', time: '2 hours ago', icon: 'sync' },
          ],
        };

      case 'engineer':
        return {
          ...baseData,
          metrics: [
            { title: t('engineer.activeSites'), value: '8', icon: 'location-on', color: colors.railwayBlue },
            { title: t('engineer.crewMembers'), value: '32', icon: 'group', color: colors.info },
            { title: t('engineer.completedToday'), value: '15', icon: 'done-all', color: colors.success },
            { title: t('engineer.safetyScore'), value: '98%', icon: 'shield', color: colors.success },
          ],
          quickActions: [
            { title: t('dashboard.gpsTracker'), icon: 'my-location', color: colors.railwayOrange, screen: 'GPSCoordinates' },
            { title: t('dashboard.safetyCheck'), icon: 'shield', color: colors.success, screen: 'SafetyCompliance' },
            { title: t('dashboard.installation'), icon: 'build', color: colors.info, screen: 'InstallationTracker' },
          ],
          recentActivity: [
            { text: 'Installation completed at Site A-12', time: '10 mins ago', icon: 'done' },
            { text: 'Safety inspection passed for crew B-5', time: '45 mins ago', icon: 'shield' },
            { text: 'GPS coordinates updated for 8 locations', time: '1 hour ago', icon: 'my-location' },
          ],
        };

      case 'authority':
        return {
          ...baseData,
          metrics: [
            { title: t('authority.activeVendors'), value: '25', icon: 'business', color: colors.railwayBlue },
            { title: t('authority.systemEfficiency'), value: '94%', icon: 'trending-up', color: colors.success },
            { title: t('authority.totalComponents'), value: '12.5K', icon: 'inventory-2', color: colors.railwayOrange },
            { title: t('authority.sustainability'), value: '87%', icon: 'eco', color: colors.success },
          ],
          quickActions: [
            { title: t('dashboard.analytics'), icon: 'analytics', color: colors.railwayOrange, screen: 'Analytics' },
            { title: t('dashboard.vendorMgmt'), icon: 'business', color: colors.info, screen: 'VendorManagement' },
            { title: t('dashboard.depotOps'), icon: 'warehouse', color: colors.success, screen: 'DepotOperations' },
          ],
          recentActivity: [
            { text: 'System performance report generated', time: '1 hour ago', icon: 'analytics' },
            { text: 'New vendor ABC Corp approved', time: '2 hours ago', icon: 'business' },
            { text: 'Weekly sustainability metrics updated', time: '3 hours ago', icon: 'eco' },
          ],
        };

      case 'recycler':
        return {
          ...baseData,
          metrics: [
            { title: t('recycler.itemsProcessed'), value: '1,245', icon: 'recycling', color: colors.railwayBlue },
            { title: t('recycler.materialRecovery'), value: '78%', icon: 'restore', color: colors.success },
            { title: t('recycler.co2Saved'), value: '2.4T', icon: 'eco', color: colors.success },
            { title: t('recycler.revenue'), value: '₹8.7L', icon: 'attach-money', color: colors.railwayOrange },
          ],
          quickActions: [
            { title: t('dashboard.processMaterial'), icon: 'recycling', color: colors.railwayOrange, screen: 'RecyclingWorkflow' },
            { title: t('dashboard.carbonCalc'), icon: 'calculate', color: colors.success, screen: 'CarbonCalculator' },
            { title: t('dashboard.recoveryTrack'), icon: 'restore', color: colors.info, screen: 'MaterialRecovery' },
          ],
          recentActivity: [
            { text: 'Recycled 150 kg of rail components', time: '30 mins ago', icon: 'recycling' },
            { text: 'Carbon footprint report updated', time: '2 hours ago', icon: 'eco' },
            { text: 'Material recovery target achieved', time: '4 hours ago', icon: 'restore' },
          ],
        };

      default:
        return {
          ...baseData,
          metrics: [],
          quickActions: [],
          recentActivity: [],
        };
    }
  };

  const dashboardData = getDashboardData(user?.role);

  const handleQuickAction = (screen) => {
    if (navigation && screen) {
      // Navigate to the appropriate tab stack first, then to the specific screen
      const role = user?.role;
      
      // Map screen names to their respective tab stacks
      const screenToStackMap = {
        // Vendor screens
        'QRGenerator': 'VendorTabs',
        'BatchManagement': 'VendorTabs', 
        'QualityControl': 'VendorTabs',
        // Trackman screens
        'QRScannerInstallation': 'TrackmanTabs',
        'QRScannerInspection': 'TrackmanTabs',
        'ConditionRating': 'TrackmanTabs',
        'OfflineSync': 'TrackmanTabs',
        // Engineer screens  
        'GPSCoordinates': 'EngineerTabs',
        'SafetyCompliance': 'EngineerTabs',
        'InstallationTracker': 'EngineerTabs',
        // Authority screens
        'Analytics': 'AuthorityTabs',
        'VendorManagement': 'AuthorityTabs',
        'DepotOperations': 'AuthorityTabs',
        // Recycler screens
        'RecyclingWorkflow': 'RecyclerTabs',
        'CarbonCalculator': 'RecyclerTabs',
        'MaterialRecovery': 'RecyclerTabs',
      };
      
      const stackName = screenToStackMap[screen];
      if (stackName) {
        navigation.navigate(stackName, { screen });
      } else {
        navigation.navigate(screen);
      }
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header with gradient */}
      <LinearGradient
        colors={[colors.railwayBlue, colors.railwayDarkBlue]}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View style={styles.greetingSection}>
            <Title style={styles.greeting}>{dashboardData.greeting}</Title>
            <Paragraph style={styles.subtitle}>{dashboardData.subtitle}</Paragraph>
          </View>
          <View style={styles.roleChip}>
            <Chip
              icon="account"
              textStyle={styles.chipText}
              style={styles.chip}
            >
              {user?.role?.toUpperCase()}
            </Chip>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {/* Quick Actions */}
        <View style={styles.section}>
          <Title style={styles.sectionTitle}>{t('dashboard.quickActions')}</Title>
          <View style={styles.quickActionsGrid}>
            {dashboardData.quickActions.map((action, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.actionCard, { backgroundColor: action.color }]}
                onPress={() => handleQuickAction(action.screen)}
              >
                <UniversalIcon name={action.icon} size={32} color={colors.white} />
                <Text style={styles.actionTitle}>{action.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Metrics Cards */}
        <View style={styles.section}>
          <Title style={styles.sectionTitle}>{t('dashboard.keyMetrics')}</Title>
          <View style={styles.metricsGrid}>
            {dashboardData.metrics.map((metric, index) => (
              <Card key={index} style={[styles.metricCard, { width: cardWidth }]}>
                <Card.Content style={styles.metricCardContent}>
                  <View style={styles.metricHeader}>
                    <UniversalIcon
                      name={metric.icon}
                      size={24}
                      color={metric.color}
                    />
                    <Text style={[styles.metricValue, { color: metric.color }]}>
                      {metric.value}
                    </Text>
                  </View>
                  <Text style={styles.metricTitle}>{metric.title}</Text>
                </Card.Content>
              </Card>
            ))}
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <Title style={styles.sectionTitle}>{t('dashboard.recentActivity')}</Title>
          <Card style={styles.activityCard}>
            <Card.Content>
              {dashboardData.recentActivity.map((activity, index) => (
                <View key={index} style={styles.activityItem}>
                  <UniversalIcon
                    name={activity.icon}
                    size={20}
                    color={colors.railwayOrange}
                    style={styles.activityIcon}
                  />
                  <View style={styles.activityContent}>
                    <Text style={styles.activityText}>{activity.text}</Text>
                    <Text style={styles.activityTime}>{activity.time}</Text>
                  </View>
                </View>
              ))}
            </Card.Content>
          </Card>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightGray,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    paddingTop: spacing.xxl,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  greetingSection: {
    flex: 1,
  },
  greeting: {
    ...typography.h3,
    color: colors.white,
    marginBottom: spacing.xs,
  },
  subtitle: {
    color: colors.white,
    opacity: 0.9,
  },
  roleChip: {
    marginLeft: spacing.md,
  },
  chip: {
    backgroundColor: colors.railwayOrange,
  },
  chipText: {
    color: colors.white,
    fontWeight: 'bold',
  },
  content: {
    padding: spacing.lg,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h4,
    color: colors.railwayBlue,
    marginBottom: spacing.md,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  metricCard: {
    marginBottom: spacing.md,
    ...shadows.light,
  },
  metricCardContent: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  metricHeader: {
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  metricValue: {
    ...typography.h2,
    fontWeight: 'bold',
    marginTop: spacing.xs,
  },
  metricTitle: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.lg,
    marginHorizontal: spacing.xs,
    borderRadius: 12,
    ...shadows.light,
  },
  actionTitle: {
    color: colors.white,
    fontWeight: '600',
    marginTop: spacing.sm,
    fontSize: 12,
    textAlign: 'center',
  },
  activityCard: {
    ...shadows.light,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray,
  },
  activityIcon: {
    marginRight: spacing.md,
    marginTop: spacing.xs,
  },
  activityContent: {
    flex: 1,
  },
  activityText: {
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  activityTime: {
    color: colors.textSecondary,
    fontSize: 12,
  },
});

export default DashboardScreen;