import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';

import { colors, spacing, typography, shadows } from '../../config/theme';

const BatchManagementScreen = () => {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.header}>
              <Icon name="inventory" size={60} color={colors.railwayOrange} />
              <Title style={styles.title}>Batch Management</Title>
              <Paragraph style={styles.description}>
                Track and manage product batches through their lifecycle
              </Paragraph>
            </View>
            
            <View style={styles.comingSoon}>
              <Icon name="construction" size={40} color={colors.warning} />
              <Title style={styles.comingSoonTitle}>Coming Soon</Title>
              <Paragraph style={styles.comingSoonText}>
                This feature will be implemented in the next phase of development.
                Stay tuned for updates!
              </Paragraph>
            </View>

            <Button
              mode="outlined"
              onPress={() => console.log('BatchManagementScreen feature coming soon')}
              style={styles.button}
              icon="bell"
            >
              Notify When Ready
            </Button>
          </Card.Content>
        </Card>

        {/* Demo Notice */}
        <Card style={styles.demoCard}>
          <Card.Content>
            <View style={styles.demoContent}>
              <Icon name="info" size={20} color={colors.info} />
              <View style={styles.demoText}>
                <Paragraph style={styles.demoDescription}>
                  This is part of the Railway QR Management System demo. 
                  Full functionality will be available in the production version.
                </Paragraph>
              </View>
            </View>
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
  content: {
    padding: spacing.lg,
  },
  card: {
    marginBottom: spacing.lg,
    ...shadows.light,
  },
  demoCard: {
    backgroundColor: colors.lightGray,
    borderWidth: 1,
    borderColor: colors.info,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    ...typography.h3,
    color: colors.railwayBlue,
    marginTop: spacing.lg,
    textAlign: 'center',
  },
  description: {
    textAlign: 'center',
    color: colors.textSecondary,
    marginTop: spacing.md,
  },
  comingSoon: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    backgroundColor: colors.lightGray,
    borderRadius: 12,
    marginBottom: spacing.lg,
  },
  comingSoonTitle: {
    color: colors.warning,
    marginTop: spacing.md,
  },
  comingSoonText: {
    textAlign: 'center',
    color: colors.textSecondary,
    marginTop: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  button: {
    marginTop: spacing.lg,
  },
  demoContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  demoText: {
    marginLeft: spacing.md,
    flex: 1,
  },
  demoDescription: {
    color: colors.textSecondary,
    fontSize: 14,
  },
});

export default BatchManagementScreen;
