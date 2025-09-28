import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  List,
  Divider,
  Switch,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useTranslation } from '../../i18n';
import { colors, spacing, typography, shadows } from '../../config/theme';

const ProfileScreen = () => {
  const { user, logout } = useAuth();
  const { toggleLanguage } = useTheme();
  const { t } = useTranslation();

  const handleLogout = () => {
    Alert.alert(
      t('auth.logoutConfirmation'),
      t('auth.logoutMessage'),
      [
        {
          text: t('common.cancel'),
          style: 'cancel',
        },
        {
          text: t('common.logout'),
          style: 'destructive',
          onPress: logout,
        },
      ]
    );
  };

  const handleLanguageToggle = () => {
    toggleLanguage();
  };
  
  const profileOptions = [
    {
      title: t('profile.language'),
      description: t('profile.languageDescription'),
      icon: 'translate',
      onPress: handleLanguageToggle,
      showSwitch: true,
      switchValue: t('profile.languageDescription') === 'हिंदी',
    },
    {
      title: t('profile.notifications'),
      description: t('profile.notificationsDescription'),
      icon: 'bell',
      onPress: () => Alert.alert(t('common.info'), t('profile.notificationSettings')),
    },
    {
      title: t('profile.security'),
      description: t('profile.securityDescription'),
      icon: 'security',
      onPress: () => Alert.alert(t('common.info'), t('profile.securitySettings')),
    },
    {
      title: t('profile.helpSupport'),
      description: t('profile.helpSupportDescription'),
      icon: 'help',
      onPress: () => Alert.alert(t('profile.helpSupport'), t('profile.contactSupport')),
    },
    {
      title: t('profile.about'),
      description: t('profile.aboutDescription'),
      icon: 'information',
      onPress: () => Alert.alert(t('profile.about'), t('profile.aboutApp')),
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Profile Header */}
      <LinearGradient
        colors={[colors.railwayBlue, colors.railwayDarkBlue]}
        style={styles.header}
      >
        <View style={styles.profileInfo}>
          <View style={styles.avatar}>
            <Icon name="person" size={60} color={colors.white} />
          </View>
          <Title style={styles.name}>{user?.name || 'User'}</Title>
          <Paragraph style={styles.role}>
            {user?.role ? `${user.role.charAt(0).toUpperCase()}${user.role.slice(1)}` : 'User'}
          </Paragraph>
          <Paragraph style={styles.userId}>ID: {user?.userId}</Paragraph>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {/* User Info Card */}
        <Card style={styles.infoCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>{t('profile.accountInformation')}</Title>
            <View style={styles.infoRow}>
              <Icon name="badge" size={20} color={colors.railwayOrange} />
              <View style={styles.infoContent}>
                <Paragraph style={styles.infoLabel}>{t('profile.employeeId')}</Paragraph>
                <Paragraph style={styles.infoValue}>{user?.userId}</Paragraph>
              </View>
            </View>
            <View style={styles.infoRow}>
              <Icon name="work" size={20} color={colors.railwayOrange} />
              <View style={styles.infoContent}>
                <Paragraph style={styles.infoLabel}>{t('profile.role')}</Paragraph>
                <Paragraph style={styles.infoValue}>
                  {user?.role ? `${user.role.charAt(0).toUpperCase()}${user.role.slice(1)}` : 'N/A'}
                </Paragraph>
              </View>
            </View>
            <View style={styles.infoRow}>
              <Icon name="access-time" size={20} color={colors.railwayOrange} />
              <View style={styles.infoContent}>
                <Paragraph style={styles.infoLabel}>{t('profile.loginTime')}</Paragraph>
                <Paragraph style={styles.infoValue}>
                  {user?.loginTime ? new Date(user.loginTime).toLocaleString() : 'N/A'}
                </Paragraph>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Settings */}
        <Card style={styles.settingsCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>{t('common.settings')}</Title>
            {profileOptions.map((option, index) => (
              <View key={index}>
                <List.Item
                  title={option.title}
                  description={option.description}
                  left={(props) => <List.Icon {...props} icon={option.icon} />}
                  right={() => 
                    option.showSwitch ? (
                      <Switch
                        value={option.switchValue}
                        onValueChange={() => option.onPress()}
                        color={colors.railwayOrange}
                      />
                    ) : (
                      <List.Icon icon="chevron-right" />
                    )
                  }
                  onPress={option.onPress}
                  style={styles.listItem}
                />
                {index < profileOptions.length - 1 && <Divider />}
              </View>
            ))}
          </Card.Content>
        </Card>

        {/* Logout Button */}
        <Button
          mode="contained"
          onPress={handleLogout}
          style={styles.logoutButton}
          contentStyle={styles.logoutButtonContent}
          labelStyle={styles.logoutButtonLabel}
          buttonColor={colors.error}
        >
          <Icon name="logout" size={20} color={colors.white} />
          {' '}{t('common.logout')}
        </Button>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Paragraph style={styles.appInfoText}>
            Railway QR Management System v1.0
          </Paragraph>
          <Paragraph style={styles.appInfoText}>
            Indian Railways Digital Platform
          </Paragraph>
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
    alignItems: 'center',
  },
  profileInfo: {
    alignItems: 'center',
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.railwayOrange,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  name: {
    ...typography.h3,
    color: colors.white,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  role: {
    color: colors.railwayOrange,
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  userId: {
    color: colors.white,
    opacity: 0.8,
    textAlign: 'center',
  },
  content: {
    padding: spacing.lg,
  },
  infoCard: {
    marginBottom: spacing.lg,
    ...shadows.light,
  },
  settingsCard: {
    marginBottom: spacing.lg,
    ...shadows.light,
  },
  cardTitle: {
    ...typography.h4,
    color: colors.railwayBlue,
    marginBottom: spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  infoContent: {
    marginLeft: spacing.md,
    flex: 1,
  },
  infoLabel: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  infoValue: {
    color: colors.textPrimary,
    fontWeight: '500',
  },
  listItem: {
    paddingHorizontal: 0,
  },
  logoutButton: {
    marginBottom: spacing.xl,
  },
  logoutButtonContent: {
    paddingVertical: spacing.sm,
  },
  logoutButtonLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  appInfo: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  appInfoText: {
    color: colors.textSecondary,
    fontSize: 12,
    textAlign: 'center',
  },
});

export default ProfileScreen;