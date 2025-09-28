import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  Chip,
  Surface,
  ProgressBar,
  Divider,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import UniversalIcon from '../../components/common/UniversalIcon';
import { useTranslation } from '../../i18n';
import { colors, spacing, typography, shadows } from '../../config/theme';
import { LineChart, BarChart } from 'react-native-chart-kit';

const { width } = Dimensions.get('window');

const QualityReportsScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [reportData, setReportData] = useState({});

  // Mock quality data
  const qualityMetrics = {
    overallScore: 8.4,
    totalAssessments: 156,
    passedItems: 142,
    failedItems: 14,
    gradingDistribution: {
      'A+': 45,
      'A': 67,
      'B+': 30,
      'B': 10,
      'C': 4,
    },
    parameterScores: {
      surfaceFinish: 8.2,
      dimensions: 9.1,
      materialIntegrity: 8.7,
      durability: 7.9,
      compliance: 9.3,
      strength: 8.5,
      coating: 7.8,
      corrosionResistance: 8.9,
      tolerance: 8.6,
    },
    trendData: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [
        {
          data: [8.1, 8.3, 8.0, 8.2, 8.4, 8.6],
          color: (opacity = 1) => `rgba(134, 65, 244, ${opacity})`,
          strokeWidth: 3,
        },
      ],
    },
    categoryPerformance: {
      labels: ['Clips', 'Pads', 'Bolts', 'Sleepers'],
      datasets: [
        {
          data: [8.5, 8.2, 7.8, 9.1],
          backgroundColor: (opacity = 1) => [
            `rgba(134, 65, 244, ${opacity})`,
            `rgba(67, 56, 202, ${opacity})`,
            `rgba(59, 130, 246, ${opacity})`,
            `rgba(16, 185, 129, ${opacity})`,
          ],
        },
      ],
    },
  };

  const recentAssessments = [
    {
      id: 'QA001',
      componentId: 'VEND-ECLP-1234567890',
      productName: 'Elastic Rail Clips',
      grade: 'A+',
      score: 9.2,
      assessedBy: 'Inspector John',
      date: '2024-01-25',
      status: 'passed',
    },
    {
      id: 'QA002',
      componentId: 'VEND-RPDS-9876543210',
      productName: 'Rail Pads',
      grade: 'A',
      score: 8.7,
      assessedBy: 'Inspector Sarah',
      date: '2024-01-25',
      status: 'passed',
    },
    {
      id: 'QA003',
      componentId: 'VEND-TBL-1122334455',
      productName: 'Track Bolts',
      grade: 'C',
      score: 5.2,
      assessedBy: 'Inspector Mike',
      date: '2024-01-24',
      status: 'failed',
    },
  ];

  const getGradeColor = (grade) => {
    switch (grade) {
      case 'A+': return colors.success;
      case 'A': return colors.success;
      case 'B+': return colors.info;
      case 'B': return colors.warning;
      case 'C': return colors.error;
      default: return colors.gray;
    }
  };

  const getScoreColor = (score) => {
    if (score >= 9) return colors.success;
    if (score >= 8) return colors.success;
    if (score >= 7) return colors.info;
    if (score >= 6) return colors.warning;
    return colors.error;
  };

  const chartConfig = {
    backgroundGradientFrom: '#ffffff',
    backgroundGradientFromOpacity: 0,
    backgroundGradientTo: '#ffffff',
    backgroundGradientToOpacity: 0,
    color: (opacity = 1) => colors.railwayBlue,
    strokeWidth: 2,
    barPercentage: 0.7,
    useShadowColorFromDataset: false,
    decimalPlaces: 1,
    propsForLabels: {
      fontSize: 12,
    },
  };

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
          <Title style={styles.headerTitle}>{t('depot.qualityReports')}</Title>
          <View style={styles.headerRight} />
        </View>
      </LinearGradient>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Period Selector */}
        <View style={styles.periodSelector}>
          {['week', 'month', 'quarter', 'year'].map((period) => (
            <TouchableOpacity
              key={period}
              style={[
                styles.periodButton,
                selectedPeriod === period && styles.selectedPeriodButton,
              ]}
              onPress={() => setSelectedPeriod(period)}
            >
              <Text style={[
                styles.periodText,
                selectedPeriod === period && styles.selectedPeriodText,
              ]}>
                {t(`reports.${period}`)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Overall Metrics */}
        <Card style={styles.metricsCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>{t('reports.overallMetrics')}</Title>
            <View style={styles.metricsGrid}>
              <View style={styles.metricItem}>
                <Text style={styles.metricValue}>{qualityMetrics.overallScore}</Text>
                <Text style={styles.metricLabel}>{t('reports.averageScore')}</Text>
                <ProgressBar
                  progress={qualityMetrics.overallScore / 10}
                  color={getScoreColor(qualityMetrics.overallScore)}
                  style={styles.metricProgress}
                />
              </View>
              <View style={styles.metricItem}>
                <Text style={styles.metricValue}>{qualityMetrics.totalAssessments}</Text>
                <Text style={styles.metricLabel}>{t('reports.totalAssessments')}</Text>
              </View>
              <View style={styles.metricItem}>
                <Text style={[styles.metricValue, { color: colors.success }]}>
                  {qualityMetrics.passedItems}
                </Text>
                <Text style={styles.metricLabel}>{t('reports.passed')}</Text>
              </View>
              <View style={styles.metricItem}>
                <Text style={[styles.metricValue, { color: colors.error }]}>
                  {qualityMetrics.failedItems}
                </Text>
                <Text style={styles.metricLabel}>{t('reports.failed')}</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Quality Trend Chart */}
        <Card style={styles.chartCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>{t('reports.qualityTrend')}</Title>
            <LineChart
              data={qualityMetrics.trendData}
              width={width - 60}
              height={220}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
            />
          </Card.Content>
        </Card>

        {/* Parameter Breakdown */}
        <Card style={styles.parametersCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>{t('reports.parameterBreakdown')}</Title>
            <View style={styles.parametersList}>
              {Object.entries(qualityMetrics.parameterScores).map(([param, score]) => (
                <View key={param} style={styles.parameterRow}>
                  <View style={styles.parameterInfo}>
                    <Text style={styles.parameterName}>
                      {param.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </Text>
                    <Text style={[styles.parameterScore, { color: getScoreColor(score) }]}>
                      {score}/10
                    </Text>
                  </View>
                  <View style={styles.parameterBarContainer}>
                    <ProgressBar
                      progress={score / 10}
                      color={getScoreColor(score)}
                      style={styles.parameterBar}
                    />
                  </View>
                </View>
              ))}
            </View>
          </Card.Content>
        </Card>

        {/* Grade Distribution */}
        <Card style={styles.distributionCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>{t('reports.gradeDistribution')}</Title>
            <View style={styles.gradeGrid}>
              {Object.entries(qualityMetrics.gradingDistribution).map(([grade, count]) => (
                <Surface key={grade} style={styles.gradeItem}>
                  <Chip
                    style={[styles.gradeChip, { backgroundColor: getGradeColor(grade) }]}
                    textStyle={styles.gradeChipText}
                  >
                    {grade}
                  </Chip>
                  <Text style={styles.gradeCount}>{count}</Text>
                  <Text style={styles.gradeLabel}>{t('dashboard.items')}</Text>
                </Surface>
              ))}
            </View>
          </Card.Content>
        </Card>

        {/* Recent Assessments */}
        <Card style={styles.assessmentsCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>{t('reports.recentAssessments')}</Title>
            <View style={styles.assessmentsList}>
              {recentAssessments.map((assessment) => (
                <TouchableOpacity
                  key={assessment.id}
                  style={styles.assessmentItem}
                  onPress={() => {
                    // Navigate to detailed assessment view
                  }}
                >
                  <View style={styles.assessmentHeader}>
                    <View style={styles.assessmentInfo}>
                      <Text style={styles.assessmentId}>{assessment.componentId}</Text>
                      <Text style={styles.assessmentProduct}>{assessment.productName}</Text>
                      <Text style={styles.assessmentDetails}>
                        {t('reports.assessedBy')} {assessment.assessedBy} • {assessment.date}
                      </Text>
                    </View>
                    <View style={styles.assessmentScore}>
                      <Chip
                        style={[styles.assessmentGrade, { backgroundColor: getGradeColor(assessment.grade) }]}
                        textStyle={styles.assessmentGradeText}
                      >
                        {assessment.grade}
                      </Chip>
                      <Text style={[styles.scoreValue, { color: getScoreColor(assessment.score) }]}>
                        {assessment.score}/10
                      </Text>
                    </View>
                  </View>
                  <View style={styles.assessmentStatus}>
                    <Chip
                      style={[
                        styles.statusChip,
                        { backgroundColor: assessment.status === 'passed' ? colors.lightGreen : colors.lightRed }
                      ]}
                      textStyle={[
                        styles.statusText,
                        { color: assessment.status === 'passed' ? colors.success : colors.error }
                      ]}
                    >
                      {assessment.status === 'passed' ? t('reports.passed') : t('reports.failed')}
                    </Chip>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </Card.Content>
        </Card>

        <View style={{ height: 100 }} />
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
    width: 48,
  },
  scrollView: {
    flex: 1,
  },
  periodSelector: {
    flexDirection: 'row',
    margin: spacing.lg,
    backgroundColor: colors.white,
    borderRadius: 25,
    padding: 4,
    ...shadows.small,
  },
  periodButton: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderRadius: 20,
  },
  selectedPeriodButton: {
    backgroundColor: colors.railwayBlue,
  },
  periodText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textSecondary,
    textTransform: 'capitalize',
  },
  selectedPeriodText: {
    color: colors.white,
  },
  metricsCard: {
    margin: spacing.lg,
    marginTop: 0,
    ...shadows.medium,
  },
  cardTitle: {
    color: colors.railwayBlue,
    marginBottom: spacing.md,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  metricItem: {
    width: '48%',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  metricValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.railwayBlue,
  },
  metricLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.sm,
  },
  metricProgress: {
    width: '100%',
    height: 6,
    borderRadius: 3,
  },
  chartCard: {
    margin: spacing.lg,
    ...shadows.medium,
  },
  chart: {
    borderRadius: 8,
    marginVertical: spacing.sm,
  },
  parametersCard: {
    margin: spacing.lg,
    ...shadows.medium,
  },
  parametersList: {
    gap: spacing.md,
  },
  parameterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  parameterInfo: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  parameterName: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  parameterScore: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  parameterBarContainer: {
    width: 100,
  },
  parameterBar: {
    height: 6,
    borderRadius: 3,
  },
  distributionCard: {
    margin: spacing.lg,
    ...shadows.medium,
  },
  gradeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  gradeItem: {
    width: (width - spacing.lg * 2 - spacing.sm * 4) / 5,
    padding: spacing.sm,
    borderRadius: 8,
    alignItems: 'center',
    ...shadows.small,
  },
  gradeChip: {
    marginBottom: spacing.xs,
  },
  gradeChipText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 12,
  },
  gradeCount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.railwayBlue,
  },
  gradeLabel: {
    fontSize: 10,
    color: colors.textSecondary,
  },
  assessmentsCard: {
    margin: spacing.lg,
    ...shadows.medium,
  },
  assessmentsList: {
    gap: spacing.md,
  },
  assessmentItem: {
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 8,
    padding: spacing.md,
    backgroundColor: colors.white,
  },
  assessmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  assessmentInfo: {
    flex: 1,
  },
  assessmentId: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.railwayBlue,
  },
  assessmentProduct: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    marginVertical: spacing.xs,
  },
  assessmentDetails: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  assessmentScore: {
    alignItems: 'center',
  },
  assessmentGrade: {
    marginBottom: spacing.xs,
  },
  assessmentGradeText: {
    color: colors.white,
    fontWeight: 'bold',
  },
  scoreValue: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  assessmentStatus: {
    alignItems: 'flex-start',
  },
  statusChip: {
    alignSelf: 'flex-start',
  },
  statusText: {
    fontWeight: 'bold',
    fontSize: 12,
  },
});

export default QualityReportsScreen;