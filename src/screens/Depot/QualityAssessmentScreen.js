import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  StatusBar,
  PanResponder,
  Alert,
} from 'react-native';
import {
  Button,
  Card,
  Title,
  Paragraph,
  Chip,
  Surface,
  TextInput,
  Divider,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import UniversalIcon from '../../components/common/UniversalIcon';
import { colors, spacing, typography, shadows } from '../../config/theme';

const QualityAssessmentScreen = ({ navigation, route }) => {
  const { verificationData } = route.params || {};
  
  const [assessmentData, setAssessmentData] = useState({
    surfaceFinish: 8,
    dimensions: 9,
    materialIntegrity: 8,
    durability: 7,
    compliance: 9,
    packaging: 6,
    labeling: 8,
    documentation: 9,
    visualInspection: 8,
    functionalTest: 0, // Not tested yet
  });

  const [notes, setNotes] = useState({
    surfaceFinish: '',
    dimensions: '',
    materialIntegrity: '',
    durability: '',
    compliance: '',
    packaging: '',
    labeling: '',
    documentation: '',
    visualInspection: '',
    functionalTest: '',
    general: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentSlider, setCurrentSlider] = useState(null);

  // Quality parameters configuration
  const qualityParameters = [
    {
      key: 'surfaceFinish',
      label: 'Surface Finish',
      icon: 'texture',
      description: 'Surface smoothness, coating quality, corrosion resistance',
      critical: true,
      weight: 0.15,
    },
    {
      key: 'dimensions',
      label: 'Dimensional Accuracy',
      icon: 'straighten',
      description: 'Length, width, height, tolerances within specifications',
      critical: true,
      weight: 0.20,
    },
    {
      key: 'materialIntegrity',
      label: 'Material Integrity',
      icon: 'build',
      description: 'Material composition, strength, absence of defects',
      critical: true,
      weight: 0.20,
    },
    {
      key: 'durability',
      label: 'Durability Assessment',
      icon: 'shield',
      description: 'Expected lifespan, wear resistance, fatigue testing',
      critical: true,
      weight: 0.15,
    },
    {
      key: 'compliance',
      label: 'Standards Compliance',
      icon: 'verified',
      description: 'Railway safety standards, certifications, regulations',
      critical: true,
      weight: 0.15,
    },
    {
      key: 'packaging',
      label: 'Packaging Quality',
      icon: 'inventory',
      description: 'Protection during transport, labeling, handling instructions',
      critical: false,
      weight: 0.05,
    },
    {
      key: 'labeling',
      label: 'Labeling & Marking',
      icon: 'label',
      description: 'Clear identification, batch info, safety warnings',
      critical: false,
      weight: 0.05,
    },
    {
      key: 'documentation',
      label: 'Documentation',
      icon: 'description',
      description: 'Test certificates, warranties, installation guides',
      critical: false,
      weight: 0.03,
    },
    {
      key: 'visualInspection',
      label: 'Visual Inspection',
      icon: 'visibility',
      description: 'Overall appearance, obvious defects, general condition',
      critical: false,
      weight: 0.02,
    }
  ];

  // Create slider component
  const QualitySlider = ({ parameter, value, onValueChange }) => {
    const sliderWidth = 280;
    const knobSize = 24;
    const activeTrackWidth = (value / 10) * (sliderWidth - knobSize);

    const panResponder = useRef(
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderGrant: () => {
          setCurrentSlider(parameter.key);
        },
        onPanResponderMove: (evt, gestureState) => {
          const { locationX } = evt.nativeEvent;
          const newValue = Math.min(10, Math.max(0, Math.round((locationX / sliderWidth) * 10)));
          onValueChange(newValue);
        },
        onPanResponderRelease: () => {
          setCurrentSlider(null);
        },
      })
    ).current;

    const getScoreColor = (score) => {
      if (score >= 9) return colors.success;
      if (score >= 7) return colors.info;
      if (score >= 5) return colors.warning;
      if (score >= 3) return colors.error;
      return colors.gray;
    };

    const getScoreLabel = (score) => {
      if (score === 0) return 'Not Tested';
      if (score >= 9) return 'Excellent';
      if (score >= 7) return 'Good';
      if (score >= 5) return 'Acceptable';
      if (score >= 3) return 'Poor';
      return 'Unacceptable';
    };

    return (
      <View style={styles.sliderContainer}>
        <View style={styles.sliderHeader}>
          <View style={styles.parameterInfo}>
            <View style={styles.parameterTitle}>
              <UniversalIcon
                name={parameter.icon}
                size={20}
                color={parameter.critical ? colors.railwayOrange : colors.info}
              />
              <Text style={[styles.parameterLabel, parameter.critical && styles.criticalParameter]}>
                {parameter.label}
                {parameter.critical && ' *'}
              </Text>
            </View>
            <Text style={styles.parameterDescription}>{parameter.description}</Text>
          </View>
          <View style={styles.scoreDisplay}>
            <Surface style={[styles.scoreBadge, { backgroundColor: getScoreColor(value) }]}>
              <Text style={styles.scoreValue}>{value}</Text>
            </Surface>
            <Text style={[styles.scoreLabel, { color: getScoreColor(value) }]}>
              {getScoreLabel(value)}
            </Text>
          </View>
        </View>

        <View style={styles.sliderTrack} {...panResponder.panHandlers}>
          {/* Background Track */}
          <View style={styles.trackBackground} />
          
          {/* Active Track */}
          <View
            style={[
              styles.trackActive,
              {
                width: activeTrackWidth,
                backgroundColor: getScoreColor(value),
              },
            ]}
          />
          
          {/* Score Markers */}
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((score) => (
            <View
              key={score}
              style={[
                styles.scoreMarker,
                {
                  left: ((score - 1) / 9) * (sliderWidth - knobSize) + knobSize / 2 - 1,
                },
              ]}
            />
          ))}
          
          {/* Slider Knob */}
          <Animated.View
            style={[
              styles.sliderKnob,
              {
                left: activeTrackWidth,
                backgroundColor: getScoreColor(value),
                transform: [
                  {
                    scale: currentSlider === parameter.key ? 1.2 : 1,
                  },
                ],
              },
            ]}
          >
            <Text style={styles.knobText}>{value}</Text>
          </Animated.View>
        </View>

        {/* Score Scale */}
        <View style={styles.scoreScale}>
          <Text style={styles.scaleLabel}>Poor</Text>
          <Text style={styles.scaleLabel}>Acceptable</Text>
          <Text style={styles.scaleLabel}>Good</Text>
          <Text style={styles.scaleLabel}>Excellent</Text>
        </View>

        {/* Notes Input */}
        <TextInput
          label="Notes (Optional)"
          value={notes[parameter.key]}
          onChangeText={(text) => setNotes(prev => ({ ...prev, [parameter.key]: text }))}
          mode="outlined"
          style={styles.notesInput}
          multiline
          numberOfLines={2}
          placeholder={`Add specific notes about ${parameter.label.toLowerCase()}...`}
        />
      </View>
    );
  };

  const updateAssessment = (key, value) => {
    setAssessmentData(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const calculateOverallScore = () => {
    let weightedSum = 0;
    let totalWeight = 0;

    qualityParameters.forEach(param => {
      const score = assessmentData[param.key];
      if (score > 0) { // Only include tested parameters
        weightedSum += score * param.weight;
        totalWeight += param.weight;
      }
    });

    return totalWeight > 0 ? (weightedSum / totalWeight).toFixed(1) : 0;
  };

  const getCriticalParametersStatus = () => {
    const criticalParams = qualityParameters.filter(p => p.critical);
    const failedCritical = criticalParams.filter(p => assessmentData[p.key] < 5);
    const untestedCritical = criticalParams.filter(p => assessmentData[p.key] === 0);
    
    return {
      total: criticalParams.length,
      failed: failedCritical.length,
      untested: untestedCritical.length,
      passed: criticalParams.length - failedCritical.length - untestedCritical.length,
    };
  };

  const getQualityGrade = (score) => {
    if (score >= 9) return 'A+';
    if (score >= 8) return 'A';
    if (score >= 7) return 'B+';
    if (score >= 6) return 'B';
    if (score >= 5) return 'C';
    return 'F';
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const overallScore = calculateOverallScore();
      const criticalStatus = getCriticalParametersStatus();
      
      const finalAssessment = {
        ...verificationData,
        qualityAssessment: {
          scores: assessmentData,
          notes: notes,
          overallScore: parseFloat(overallScore),
          grade: getQualityGrade(overallScore),
          criticalStatus,
          assessmentDate: new Date().toISOString(),
          assessedBy: 'Current User', // In real app, get from auth context
        }
      };

      // Navigate to next step based on quality score
      if (overallScore >= 7 && criticalStatus.failed === 0) {
        navigation.navigate('InventoryGrid', { 
          assessmentData: finalAssessment,
          status: 'accepted'
        });
      } else {
        navigation.navigate('RejectionWorkflow', { 
          assessmentData: finalAssessment,
          status: 'rejected'
        });
      }
      
    } catch (error) {
      Alert.alert('Error', 'Failed to submit quality assessment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const overallScore = calculateOverallScore();
  const criticalStatus = getCriticalParametersStatus();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.railwayBlue} />
      
      {/* Header */}
      <LinearGradient
        colors={[colors.railwayBlue, colors.railwayDarkBlue]}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity 
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <UniversalIcon name="arrow-back" size={24} color={colors.white} />
          </TouchableOpacity>
          <Title style={styles.headerTitle}>Quality Assessment</Title>
          <View style={styles.headerRight}>
            <Chip
              icon="verified"
              textStyle={styles.gradeChipText}
              style={[styles.gradeChip, { 
                backgroundColor: overallScore >= 7 ? colors.success : colors.warning 
              }]}
            >
              {getQualityGrade(overallScore)}
            </Chip>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Product Summary */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.cardTitle}>Product Summary</Title>
            <View style={styles.summaryGrid}>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Product</Text>
                <Text style={styles.summaryValue}>{verificationData?.productName || 'N/A'}</Text>
              </View>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Component ID</Text>
                <Text style={styles.summaryValue}>{verificationData?.componentId || 'N/A'}</Text>
              </View>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Quantity</Text>
                <Text style={styles.summaryValue}>{verificationData?.receivedQuantity || 0} units</Text>
              </View>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Condition</Text>
                <Chip
                  style={styles.conditionChip}
                  textStyle={styles.conditionChipText}
                >
                  {verificationData?.overallCondition || 'Unknown'}
                </Chip>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Quality Overview */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.cardTitle}>Quality Overview</Title>
            
            <View style={styles.overviewMetrics}>
              <Surface style={styles.overviewCard}>
                <Text style={styles.overviewLabel}>Overall Score</Text>
                <Text style={[styles.overviewValue, { color: colors.railwayOrange }]}>
                  {overallScore}/10
                </Text>
                <Text style={styles.overviewGrade}>Grade: {getQualityGrade(overallScore)}</Text>
              </Surface>
              
              <Surface style={styles.overviewCard}>
                <Text style={styles.overviewLabel}>Critical Parameters</Text>
                <View style={styles.criticalStats}>
                  <View style={styles.criticalStat}>
                    <Text style={[styles.criticalCount, { color: colors.success }]}>
                      {criticalStatus.passed}
                    </Text>
                    <Text style={styles.criticalLabel}>Passed</Text>
                  </View>
                  <View style={styles.criticalStat}>
                    <Text style={[styles.criticalCount, { color: colors.error }]}>
                      {criticalStatus.failed}
                    </Text>
                    <Text style={styles.criticalLabel}>Failed</Text>
                  </View>
                  <View style={styles.criticalStat}>
                    <Text style={[styles.criticalCount, { color: colors.warning }]}>
                      {criticalStatus.untested}
                    </Text>
                    <Text style={styles.criticalLabel}>Untested</Text>
                  </View>
                </View>
              </Surface>
            </View>
          </Card.Content>
        </Card>

        {/* Quality Parameters */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.cardTitle}>Quality Parameters</Title>
            <Text style={styles.cardSubtitle}>
              Rate each parameter from 1 (Poor) to 10 (Excellent)
            </Text>
            
            {qualityParameters.map((parameter) => (
              <QualitySlider
                key={parameter.key}
                parameter={parameter}
                value={assessmentData[parameter.key]}
                onValueChange={(value) => updateAssessment(parameter.key, value)}
              />
            ))}
          </Card.Content>
        </Card>

        {/* General Notes */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.cardTitle}>General Assessment Notes</Title>
            <TextInput
              label="Overall Comments"
              value={notes.general}
              onChangeText={(text) => setNotes(prev => ({ ...prev, general: text }))}
              mode="outlined"
              style={styles.generalNotesInput}
              multiline
              numberOfLines={4}
              placeholder="Add any additional observations, recommendations, or concerns about the product quality..."
            />
          </Card.Content>
        </Card>

        {/* Submit Button */}
        <View style={styles.submitContainer}>
          <Button
            mode="contained"
            onPress={handleSubmit}
            loading={isSubmitting}
            disabled={isSubmitting || criticalStatus.untested > 0}
            style={styles.submitButton}
            contentStyle={styles.submitButtonContent}
            icon="check-circle"
          >
            {isSubmitting ? 'Submitting Assessment...' : 'Complete Assessment'}
          </Button>
          
          {criticalStatus.untested > 0 && (
            <Text style={styles.submitNote}>
              Please test all critical parameters before submitting
            </Text>
          )}
        </View>
      </ScrollView>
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
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    padding: spacing.sm,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: colors.white,
    marginHorizontal: spacing.md,
  },
  headerRight: {
    width: 60,
    alignItems: 'flex-end',
  },
  gradeChip: {
    height: 32,
  },
  gradeChipText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
  },
  card: {
    marginHorizontal: spacing.lg,
    marginVertical: spacing.sm,
    ...shadows.light,
  },
  cardTitle: {
    color: colors.railwayBlue,
    marginBottom: spacing.sm,
  },
  cardSubtitle: {
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: spacing.lg,
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  summaryItem: {
    width: '48%',
    marginBottom: spacing.md,
  },
  summaryLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  conditionChip: {
    alignSelf: 'flex-start',
    marginTop: spacing.xs,
    backgroundColor: colors.info,
  },
  conditionChipText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  overviewMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  overviewCard: {
    flex: 1,
    padding: spacing.lg,
    marginHorizontal: spacing.xs,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: colors.white,
    ...shadows.small,
  },
  overviewLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  overviewValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  overviewGrade: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  criticalStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  criticalStat: {
    alignItems: 'center',
    flex: 1,
  },
  criticalCount: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  criticalLabel: {
    fontSize: 10,
    color: colors.textSecondary,
    marginTop: 2,
  },
  sliderContainer: {
    marginBottom: spacing.xl,
  },
  sliderHeader: {
    marginBottom: spacing.lg,
  },
  parameterInfo: {
    marginBottom: spacing.md,
  },
  parameterTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  parameterLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginLeft: spacing.sm,
  },
  criticalParameter: {
    color: colors.railwayOrange,
  },
  parameterDescription: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  scoreDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  scoreBadge: {
    width: 50,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.small,
  },
  scoreValue: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  scoreLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: spacing.md,
  },
  sliderTrack: {
    width: 280,
    height: 40,
    justifyContent: 'center',
    position: 'relative',
    alignSelf: 'center',
  },
  trackBackground: {
    position: 'absolute',
    width: '100%',
    height: 4,
    backgroundColor: colors.lightGray,
    borderRadius: 2,
  },
  trackActive: {
    position: 'absolute',
    height: 4,
    borderRadius: 2,
  },
  scoreMarker: {
    position: 'absolute',
    width: 2,
    height: 8,
    backgroundColor: colors.gray,
    top: 16,
  },
  sliderKnob: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    top: 8,
    ...shadows.medium,
  },
  knobText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
  scoreScale: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
    marginBottom: spacing.md,
    width: 280,
    alignSelf: 'center',
  },
  scaleLabel: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  notesInput: {
    backgroundColor: colors.white,
    marginTop: spacing.sm,
  },
  generalNotesInput: {
    backgroundColor: colors.white,
  },
  submitContainer: {
    padding: spacing.lg,
  },
  submitButton: {
    backgroundColor: colors.success,
  },
  submitButtonContent: {
    paddingVertical: spacing.md,
  },
  submitNote: {
    textAlign: 'center',
    marginTop: spacing.md,
    color: colors.warning,
    fontSize: 12,
    fontStyle: 'italic',
  },
});

export default QualityAssessmentScreen;