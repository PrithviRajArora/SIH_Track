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

const TrackmanDashboardScreen = ({ navigation }) => {
  const { user } = useAuth();
  const { t, language } = useTranslation();

  const trackmanStats = {
    inspectionsToday: '24',
    installationsToday: '18',
    componentsScanned: '187',
    syncPending: '12',
    recentActivity: [
      { text: 'Component ERC-123456 installed successfully', time: '5 mins ago', icon: 'check-circle' },
      { text: 'Quality inspection completed for RPD-789012', time: '30 mins ago', icon: 'search' },
      { text: 'Installation recorded for TBL-345678', time: '1 hour ago', icon: 'build' },
      { text: 'Offline data synchronized', time: '2 hours ago', icon: 'sync' },
    ]
  };

  const scannerOptions = [
    {
      id: 'installation',
      title: 'Installation Scanner',
      description: 'Scan components before track installation',
      icon: 'build',
      color: colors.railwayOrange,
      gradient: [colors.railwayOrange, '#E55A2B'],
      screen: 'QRScannerInstallation',
      badge: 'Install'
    },
    {
      id: 'inspection',
      title: 'Inspection Scanner',
      description: 'Scan installed components for quality checks',
      icon: 'search',
      color: colors.railwayBlue,
      gradient: [colors.railwayBlue, colors.railwayDarkBlue],
      screen: 'QRScannerInspection',
      badge: 'Inspect'
    }
  ];

  const quickActions = [
    {
      title: 'Inspection History',
      icon: 'history',
      color: colors.info,
      screen: 'InspectionHistory'
    },
    {
      title: 'Condition Rating',
      icon: 'star-rate',
      color: colors.success,
      screen: 'ConditionRating'
    }
  ];

  const handleScannerPress = (scanner) => {
    navigation.navigate(scanner.screen);
  };

  const handleQuickAction = (action) => {
    navigation.navigate(action.screen);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header with gradient */}
      <LinearGradient
        colors={[colors.railwayBlue, colors.railwayDarkBlue]}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View style={styles.headerText}>
            <Title style={styles.greeting}>
              Hello, {user?.name?.split(' ')[0] || 'Trackman'}
            </Title>
            <Paragraph style={styles.subtitle}>
              Railway Track Management
            </Paragraph>
          </View>
          <View style={styles.headerStats}>
            <Chip icon="build" style={styles.headerChip} textStyle={styles.headerChipText}>
              {trackmanStats.installationsToday} Installations
            </Chip>
            <Chip icon="search" style={styles.headerChip} textStyle={styles.headerChipText}>
              {trackmanStats.inspectionsToday} Inspections
            </Chip>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {/* QR Scanner Options */}
        <Title style={styles.sectionTitle}>QR Scanner Tools</Title>
        <View style={styles.scannersContainer}>
          {scannerOptions.map((scanner) => (
            <TouchableOpacity
              key={scanner.id}
              style={styles.scannerCard}
              onPress={() => handleScannerPress(scanner)}
            >
              <LinearGradient
                colors={scanner.gradient}
                style={styles.scannerCardGradient}
              >
                <View style={styles.scannerCardContent}>
                  <View style={styles.scannerIcon}>
                    <UniversalIcon 
                      name={scanner.icon} 
                      size={32} 
                      color={colors.white} 
                    />
                  </View>
                  <Title style={styles.scannerTitle}>{scanner.title}</Title>
                  <Paragraph style={styles.scannerDescription}>
                    {scanner.description}
                  </Paragraph>
                  <View style={styles.scannerBadge}>
                    <Text style={styles.scannerBadgeText}>{scanner.badge}</Text>
                  </View>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>

        {/* Stats Cards */}
        <Title style={styles.sectionTitle}>Today's Summary</Title>
        <View style={styles.statsContainer}>
          <View style={styles.statsGrid}>
            <Card style={[styles.statCard, { backgroundColor: colors.railwayOrange }]}>
              <Card.Content style={styles.statCardContent}>
                <UniversalIcon name="build" size={24} color={colors.white} />
                <Text style={styles.statValue}>{trackmanStats.installationsToday}</Text>
                <Text style={styles.statLabel}>Installations</Text>
              </Card.Content>
            </Card>
            
            <Card style={[styles.statCard, { backgroundColor: colors.railwayBlue }]}>
              <Card.Content style={styles.statCardContent}>
                <UniversalIcon name="search" size={24} color={colors.white} />
                <Text style={styles.statValue}>{trackmanStats.inspectionsToday}</Text>
                <Text style={styles.statLabel}>Inspections</Text>
              </Card.Content>
            </Card>
            
            <Card style={[styles.statCard, { backgroundColor: colors.success }]}>
              <Card.Content style={styles.statCardContent}>
                <UniversalIcon name="qr-code-scanner" size={24} color={colors.white} />
                <Text style={styles.statValue}>{trackmanStats.componentsScanned}</Text>
                <Text style={styles.statLabel}>Scanned</Text>
              </Card.Content>
            </Card>
            
            <Card style={[styles.statCard, { backgroundColor: colors.warning }]}>
              <Card.Content style={styles.statCardContent}>
                <UniversalIcon name="sync" size={24} color={colors.white} />
                <Text style={styles.statValue}>{trackmanStats.syncPending}</Text>
                <Text style={styles.statLabel}>Sync Pending</Text>
              </Card.Content>
            </Card>
          </View>
        </View>

        {/* Quick Actions */}
        <Title style={styles.sectionTitle}>Quick Actions</Title>
        <View style={styles.quickActionsContainer}>
          {quickActions.map((action, index) => (
            <TouchableOpacity
              key={index}
              style={styles.quickActionCard}
              onPress={() => handleQuickAction(action)}
            >
              <Card style={styles.quickActionCardStyle}>
                <Card.Content style={styles.quickActionContent}>
                  <UniversalIcon 
                    name={action.icon} 
                    size={28} 
                    color={action.color} 
                  />
                  <Text style={styles.quickActionText}>{action.title}</Text>
                </Card.Content>
              </Card>
            </TouchableOpacity>
          ))}
        </View>

        {/* Recent Activity */}
        <Title style={styles.sectionTitle}>Recent Activity</Title>
        <Card style={styles.activityCard}>
          <Card.Content>
            {trackmanStats.recentActivity.map((activity, index) => (
              <View key={index} style={styles.activityItem}>
                <View style={styles.activityIcon}>
                  <UniversalIcon 
                    name={activity.icon} 
                    size={20} 
                    color={colors.railwayBlue} 
                  />
                </View>
                <View style={styles.activityContent}>
                  <Text style={styles.activityText}>{activity.text}</Text>
                  <Text style={styles.activityTime}>{activity.time}</Text>
                </View>
              </View>
            ))}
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
  header: {
    paddingTop: 50,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  headerContent: {
    flexDirection: 'column',
  },
  headerText: {
    marginBottom: spacing.lg,
  },
  greeting: {
    ...typography.h2,
    color: colors.white,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.body1,
    color: colors.white,
    opacity: 0.9,
  },
  headerStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  headerChip: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    flex: 0.48,
  },
  headerChipText: {
    color: colors.white,
    fontSize: 12,
  },
  content: {
    padding: spacing.lg,
  },
  sectionTitle: {
    ...typography.h4,
    color: colors.railwayBlue,
    marginBottom: spacing.md,
    marginTop: spacing.lg,
  },
  scannersContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  scannerCard: {
    width: (width - spacing.lg * 3) / 2,
    height: 180,
    marginBottom: spacing.md,
  },
  scannerCardGradient: {
    flex: 1,
    borderRadius: 12,
    padding: spacing.md,
    ...shadows.medium,
  },
  scannerCardContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scannerIcon: {
    marginBottom: spacing.sm,
  },
  scannerTitle: {
    ...typography.h5,
    color: colors.white,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  scannerDescription: {
    ...typography.caption,
    color: colors.white,
    textAlign: 'center',
    opacity: 0.9,
    marginBottom: spacing.sm,
  },
  scannerBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
  },
  scannerBadgeText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  statsContainer: {
    marginBottom: spacing.lg,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: (width - spacing.lg * 3) / 2,
    height: 100,
    marginBottom: spacing.sm,
    ...shadows.light,
  },
  statCardContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    ...typography.h3,
    color: colors.white,
    fontWeight: 'bold',
    marginTop: spacing.xs,
  },
  statLabel: {
    ...typography.caption,
    color: colors.white,
    marginTop: spacing.xs,
  },
  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  quickActionCard: {
    width: (width - spacing.lg * 3) / 2,
  },
  quickActionCardStyle: {
    ...shadows.light,
  },
  quickActionContent: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  quickActionText: {
    ...typography.body2,
    marginTop: spacing.sm,
    textAlign: 'center',
    color: colors.textPrimary,
  },
  activityCard: {
    marginBottom: spacing.xl,
    ...shadows.light,
  },
  activityItem: {
    flexDirection: 'row',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray,
  },
  activityIcon: {
    marginRight: spacing.md,
    paddingTop: spacing.xs,
  },
  activityContent: {
    flex: 1,
  },
  activityText: {
    ...typography.body2,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  activityTime: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});

export default TrackmanDashboardScreen;