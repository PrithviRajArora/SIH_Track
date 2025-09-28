import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Title, Paragraph, ActivityIndicator } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

import { colors, spacing, typography } from '../../config/theme';

const LoadingScreen = () => {
  return (
    <LinearGradient
      colors={[colors.railwayBlue, colors.railwayDarkBlue]}
      style={styles.container}
    >
      <View style={styles.content}>
        <Icon name="train" size={100} color={colors.railwayOrange} />
        <Title style={styles.title}>Railway QR System</Title>
        <Paragraph style={styles.subtitle}>
          Indian Railways Digital Platform
        </Paragraph>
        <ActivityIndicator 
          size="large" 
          color={colors.railwayOrange} 
          style={styles.loader}
        />
        <Paragraph style={styles.loadingText}>
          Initializing system...
        </Paragraph>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  title: {
    ...typography.h2,
    color: colors.white,
    marginTop: spacing.lg,
    textAlign: 'center',
  },
  subtitle: {
    color: colors.white,
    opacity: 0.9,
    textAlign: 'center',
    marginBottom: spacing.xxl,
  },
  loader: {
    marginVertical: spacing.lg,
  },
  loadingText: {
    color: colors.white,
    opacity: 0.8,
    textAlign: 'center',
  },
});

export default LoadingScreen;