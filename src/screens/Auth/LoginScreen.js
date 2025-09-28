import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  Dimensions,
  Image,
  TouchableOpacity,
} from 'react-native';
import {
  TextInput,
  Button,
  Card,
  Title,
  Paragraph,
  ActivityIndicator,
  Divider,
  Chip,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import UniversalIcon from '../../components/common/UniversalIcon';

import { useAuth } from '../../contexts/AuthContext';
import { colors, spacing, typography, shadows } from '../../config/theme';

const { width, height } = Dimensions.get('window');

const LoginScreen = () => {
  const { login, isLoading, error, clearError } = useAuth();
  
  const [formData, setFormData] = useState({
    userId: '',
    password: '',
    userRole: '',
  });

  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (error) {
      Alert.alert('Login Failed', error, [
        { text: 'OK', onPress: clearError }
      ]);
    }
  }, [error]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleLogin = async () => {
    if (!formData.userId.trim() || !formData.password.trim() || !formData.userRole) {
      Alert.alert('Validation Error', 'Please fill in all fields');
      return;
    }

    const result = await login(formData);
    if (result.success) {
      // Navigation will happen automatically via AuthContext
      console.log('Login successful');
    }
  };

  const userRoles = [
    { value: '', label: 'Select Your Role' },
    { value: 'vendor', label: 'Vendor', icon: 'business' },
    { value: 'trackman', label: 'Trackman', icon: 'search' },
    { value: 'engineer', label: 'Field Engineer', icon: 'build' },
    { value: 'authority', label: 'Railway Authority', icon: 'admin-panel-settings' },
    { value: 'depot', label: 'Depot Manager', icon: 'warehouse' },
    { value: 'recycler', label: 'Recycling Partner', icon: 'recycling' },
  ];

  return (
    <LinearGradient
      colors={[colors.railwayBlue, colors.railwayDarkBlue]}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <UniversalIcon name="train" size={80} color={colors.railwayOrange} />
            <Title style={styles.appTitle}>Railway QR System</Title>
            <Paragraph style={styles.appSubtitle}>
              Indian Railways Digital Platform
            </Paragraph>
          </View>
        </View>

        {/* Login Card */}
        <Card style={styles.loginCard}>
          <Card.Content style={styles.cardContent}>
            <Title style={styles.loginTitle}>Welcome Back</Title>
            <Paragraph style={styles.loginSubtitle}>
              Sign in to access your Railway QR dashboard
            </Paragraph>

            <Divider style={styles.divider} />

            {/* User ID Input */}
            <View style={styles.inputContainer}>
              <TextInput
                label="User ID / Employee ID"
                value={formData.userId}
                onChangeText={(value) => handleInputChange('userId', value)}
                mode="outlined"
                style={styles.textInput}
                left={<TextInput.Icon icon="account" />}
                autoCapitalize="none"
                autoCorrect={false}
                disabled={isLoading}
              />
            </View>

            {/* Password Input */}
            <View style={styles.inputContainer}>
              <TextInput
                label="Password"
                value={formData.password}
                onChangeText={(value) => handleInputChange('password', value)}
                mode="outlined"
                secureTextEntry={!showPassword}
                style={styles.textInput}
                left={<TextInput.Icon icon="lock" />}
                right={
                  <TextInput.Icon
                    icon={showPassword ? 'eye-off' : 'eye'}
                    onPress={() => setShowPassword(!showPassword)}
                  />
                }
                disabled={isLoading}
              />
            </View>

            {/* Role Selector Buttons */}
            <View style={styles.inputContainer}>
              <Text style={styles.pickerLabel}>Select Your Role</Text>
              <View style={styles.roleButtonsContainer}>
                {userRoles.slice(1).map((role) => (
                  <TouchableOpacity 
                    key={role.value} 
                    onPress={() => handleInputChange('userRole', role.value)}
                    disabled={isLoading}
                  >
                    <LinearGradient
                      colors={formData.userRole === role.value ? 
                        [colors.railwayBlue, colors.railwayDarkBlue] : 
                        [colors.white, colors.lightGray]}
                      style={[styles.roleButton, 
                        formData.userRole === role.value && styles.selectedRoleButton]}
                    >
                      <UniversalIcon 
                        name={role.icon} 
                        size={24} 
                        color={formData.userRole === role.value ? colors.white : colors.textPrimary} 
                      />
                      <Text style={[styles.roleButtonText, 
                        formData.userRole === role.value && styles.selectedRoleButtonText]}>
                        {role.label}
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Login Button */}
            <Button
              mode="contained"
              onPress={handleLogin}
              style={styles.loginButton}
              contentStyle={styles.loginButtonContent}
              labelStyle={styles.loginButtonLabel}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator size="small" color={colors.white} />
              ) : (
                'Sign In'
              )}
            </Button>

            {/* Demo Notice */}
            <View style={styles.demoNotice}>
              <UniversalIcon name="info" size={16} color={colors.info} />
              <Text style={styles.demoText}>
                Demo Mode: Use any credentials to login
              </Text>
            </View>
          </Card.Content>
        </Card>

        {/* Footer */}
        <View style={styles.footer}>
          <Paragraph style={styles.footerText}>
            Indian Railways QR Management System v1.0
          </Paragraph>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  appTitle: {
    ...typography.h2,
    color: colors.white,
    marginTop: spacing.md,
    textAlign: 'center',
  },
  appSubtitle: {
    color: colors.white,
    opacity: 0.9,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  loginCard: {
    borderRadius: 16,
    ...shadows.medium,
    marginBottom: spacing.xl,
  },
  cardContent: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxl,
  },
  loginTitle: {
    ...typography.h3,
    textAlign: 'center',
    color: colors.railwayBlue,
    marginBottom: spacing.xs,
  },
  loginSubtitle: {
    textAlign: 'center',
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  divider: {
    marginBottom: spacing.xl,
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
    marginLeft: spacing.xs,
  },
  roleButtonsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  roleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
    borderRadius: 12,
    margin: spacing.xs,
    width: (width - spacing.lg * 2 - spacing.xl * 2 - spacing.xs * 4) / 2,
    marginBottom: spacing.sm,
    ...shadows.small,
  },
  selectedRoleButton: {
    ...shadows.medium,
  },
  roleButtonText: {
    marginLeft: spacing.sm,
    fontSize: 14,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  selectedRoleButtonText: {
    color: colors.white,
    fontWeight: '700',
  },
  loginButton: {
    backgroundColor: colors.railwayOrange,
    marginTop: spacing.lg,
    borderRadius: 8,
  },
  loginButtonContent: {
    paddingVertical: spacing.sm,
  },
  loginButtonLabel: {
    ...typography.button,
    fontSize: 16,
  },
  demoNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.lightGray,
    borderRadius: 8,
  },
  demoText: {
    marginLeft: spacing.xs,
    color: colors.textSecondary,
    fontSize: 14,
  },
  footer: {
    alignItems: 'center',
  },
  footerText: {
    color: colors.white,
    opacity: 0.7,
    textAlign: 'center',
    fontSize: 12,
  },
});

export default LoginScreen;