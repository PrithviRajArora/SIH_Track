import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
  Dimensions,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  Chip,
  Surface,
  TextInput,
  RadioButton,
  Checkbox,
  Divider,
  ProgressBar,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import UniversalIcon from '../../components/common/UniversalIcon';
import { useTranslation } from '../../i18n';
import { colors, spacing, typography, shadows } from '../../config/theme';

const { width } = Dimensions.get('window');

const RejectionWorkflowScreen = ({ navigation, route }) => {
  const { t } = useTranslation();
  const { verificationData, qualityData, documentationData } = route.params || {};
  
  const [currentStep, setCurrentStep] = useState(0);
  const [rejectionData, setRejectionData] = useState({
    primaryReason: '',
    subCategories: [],
    severity: '',
    description: '',
    correctiveAction: '',
    supplierNotification: true,
    returnToSupplier: false,
    scrapeComponent: false,
    quarantineRequired: false,
    reinspectionRequired: false,
    costImpact: '',
    responsibleParty: '',
    attachments: [],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Multi-step workflow definition
  const workflowSteps = [
    {
      id: 'reason',
      title: t('rejection.selectReason'),
      description: t('rejection.reasonDescription'),
      component: 'ReasonSelection',
    },
    {
      id: 'categorization',
      title: t('rejection.categorization'),
      description: t('rejection.categorizationDescription'),
      component: 'Categorization',
    },
    {
      id: 'documentation',
      title: t('rejection.documentation'),
      description: t('rejection.documentationDescription'),
      component: 'Documentation',
    },
    {
      id: 'actions',
      title: t('rejection.actions'),
      description: t('rejection.actionsDescription'),
      component: 'Actions',
    },
    {
      id: 'review',
      title: t('rejection.review'),
      description: t('rejection.reviewDescription'),
      component: 'Review',
    },
  ];

  // Rejection reason categories
  const rejectionReasons = [
    {
      id: 'dimensional',
      name: t('rejection.dimensional'),
      icon: 'straighten',
      subCategories: ['Size mismatch', 'Incorrect dimensions', 'Tolerance exceeded'],
    },
    {
      id: 'material',
      name: t('rejection.material'),
      icon: 'build',
      subCategories: ['Wrong material', 'Material defect', 'Composition issue'],
    },
    {
      id: 'surface',
      name: t('rejection.surface'),
      icon: 'texture',
      subCategories: ['Surface damage', 'Coating defect', 'Finish quality'],
    },
    {
      id: 'structural',
      name: t('rejection.structural'),
      icon: 'warning',
      subCategories: ['Crack detected', 'Structural weakness', 'Internal defect'],
    },
    {
      id: 'documentation',
      name: t('rejection.documentationIssues'),
      icon: 'description',
      subCategories: ['Missing certificates', 'Incorrect paperwork', 'Compliance issue'],
    },
    {
      id: 'packaging',
      name: t('rejection.packaging'),
      icon: 'inventory',
      subCategories: ['Damaged packaging', 'Incorrect quantity', 'Contamination'],
    },
  ];

  const severityLevels = [
    { id: 'minor', name: t('rejection.minor'), color: colors.warning, impact: 'Low impact, can be corrected' },
    { id: 'major', name: t('rejection.major'), color: colors.error, impact: 'Significant impact, requires action' },
    { id: 'critical', name: t('rejection.critical'), color: colors.darkError, impact: 'Critical safety issue' },
  ];

  const updateRejectionData = (field, value) => {
    setRejectionData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const toggleSubCategory = (subCategory) => {
    const currentSubCategories = rejectionData.subCategories;
    const isSelected = currentSubCategories.includes(subCategory);
    
    if (isSelected) {
      updateRejectionData('subCategories', currentSubCategories.filter(cat => cat !== subCategory));
    } else {
      updateRejectionData('subCategories', [...currentSubCategories, subCategory]);
    }
  };

  const nextStep = () => {
    if (currentStep < workflowSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceedToNext = () => {
    switch (currentStep) {
      case 0: // Reason selection
        return rejectionData.primaryReason !== '';
      case 1: // Categorization
        return rejectionData.severity !== '' && rejectionData.subCategories.length > 0;
      case 2: // Documentation
        return rejectionData.description.trim() !== '';
      case 3: // Actions
        return rejectionData.correctiveAction.trim() !== '';
      case 4: // Review
        return true;
      default:
        return false;
    }
  };

  const submitRejection = async () => {
    setIsSubmitting(true);
    
    // Simulate submission process
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const rejectionReport = {
      ...rejectionData,
      componentId: verificationData?.componentId,
      rejectedBy: 'current-user',
      rejectionDate: new Date().toISOString(),
      qualityData: qualityData,
      photos: documentationData?.photos || [],
      status: 'rejected',
      workflow: 'completed',
    };

    setIsSubmitting(false);
    
    Alert.alert(
      t('common.success'),
      t('rejection.submissionSuccess'),
      [
        {
          text: t('common.ok'),
          onPress: () => navigation.navigate('DepotDashboard'),
        },
      ]
    );
  };

  const renderReasonSelection = () => (
    <View style={styles.stepContent}>
      <Text style={styles.stepDescription}>
        {t('rejection.selectPrimaryReason')}
      </Text>
      
      <View style={styles.reasonGrid}>
        {rejectionReasons.map((reason) => (
          <TouchableOpacity
            key={reason.id}
            style={[
              styles.reasonCard,
              rejectionData.primaryReason === reason.id && styles.selectedReasonCard,
            ]}
            onPress={() => updateRejectionData('primaryReason', reason.id)}
          >
            <UniversalIcon
              name={reason.icon}
              size={32}
              color={rejectionData.primaryReason === reason.id ? colors.white : colors.railwayBlue}
            />
            <Text style={[
              styles.reasonText,
              rejectionData.primaryReason === reason.id && styles.selectedReasonText,
            ]}>
              {reason.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderCategorization = () => {
    const selectedReason = rejectionReasons.find(r => r.id === rejectionData.primaryReason);
    
    return (
      <View style={styles.stepContent}>
        <Text style={styles.stepDescription}>
          {t('rejection.selectSubcategories')}
        </Text>
        
        {/* Sub-categories */}
        <Card style={styles.subcategoryCard}>
          <Card.Content>
            <Title style={styles.subcategoryTitle}>
              {selectedReason?.name} - {t('rejection.subcategories')}
            </Title>
            <View style={styles.subcategoriesList}>
              {selectedReason?.subCategories.map((subCategory, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.subcategoryItem}
                  onPress={() => toggleSubCategory(subCategory)}
                >
                  <Checkbox
                    status={rejectionData.subCategories.includes(subCategory) ? 'checked' : 'unchecked'}
                    onPress={() => toggleSubCategory(subCategory)}
                  />
                  <Text style={styles.subcategoryText}>{subCategory}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </Card.Content>
        </Card>
        
        {/* Severity Selection */}
        <Card style={styles.severityCard}>
          <Card.Content>
            <Title style={styles.severityTitle}>{t('rejection.severity')}</Title>
            <RadioButton.Group
              onValueChange={value => updateRejectionData('severity', value)}
              value={rejectionData.severity}
            >
              {severityLevels.map((level) => (
                <TouchableOpacity
                  key={level.id}
                  style={styles.severityItem}
                  onPress={() => updateRejectionData('severity', level.id)}
                >
                  <RadioButton value={level.id} />
                  <View style={styles.severityInfo}>
                    <View style={styles.severityHeader}>
                      <Text style={[styles.severityName, { color: level.color }]}>
                        {level.name}
                      </Text>
                    </View>
                    <Text style={styles.severityImpact}>{level.impact}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </RadioButton.Group>
          </Card.Content>
        </Card>
      </View>
    );
  };

  const renderDocumentation = () => (
    <View style={styles.stepContent}>
      <Text style={styles.stepDescription}>
        {t('rejection.provideDescription')}
      </Text>
      
      <Card style={styles.documentationCard}>
        <Card.Content>
          <Title style={styles.documentationTitle}>{t('rejection.detailedDescription')}</Title>
          <TextInput
            style={styles.descriptionInput}
            placeholder={t('rejection.descriptionPlaceholder')}
            value={rejectionData.description}
            onChangeText={(text) => updateRejectionData('description', text)}
            multiline
            numberOfLines={6}
          />
          
          <Title style={styles.documentationTitle}>{t('rejection.responsibleParty')}</Title>
          <RadioButton.Group
            onValueChange={value => updateRejectionData('responsibleParty', value)}
            value={rejectionData.responsibleParty}
          >
            <View style={styles.radioItem}>
              <RadioButton value="supplier" />
              <Text style={styles.radioText}>{t('rejection.supplier')}</Text>
            </View>
            <View style={styles.radioItem}>
              <RadioButton value="manufacturer" />
              <Text style={styles.radioText}>{t('rejection.manufacturer')}</Text>
            </View>
            <View style={styles.radioItem}>
              <RadioButton value="transport" />
              <Text style={styles.radioText}>{t('rejection.transport')}</Text>
            </View>
            <View style={styles.radioItem}>
              <RadioButton value="unknown" />
              <Text style={styles.radioText}>{t('rejection.unknown')}</Text>
            </View>
          </RadioButton.Group>
        </Card.Content>
      </Card>
    </View>
  );

  const renderActions = () => (
    <View style={styles.stepContent}>
      <Text style={styles.stepDescription}>
        {t('rejection.defineActions')}
      </Text>
      
      <Card style={styles.actionsCard}>
        <Card.Content>
          <Title style={styles.actionsTitle}>{t('rejection.correctiveAction')}</Title>
          <TextInput
            style={styles.actionInput}
            placeholder={t('rejection.actionPlaceholder')}
            value={rejectionData.correctiveAction}
            onChangeText={(text) => updateRejectionData('correctiveAction', text)}
            multiline
            numberOfLines={4}
          />
          
          <Divider style={styles.divider} />
          
          <Title style={styles.actionsTitle}>{t('rejection.immediateActions')}</Title>
          
          <View style={styles.checkboxList}>
            <TouchableOpacity
              style={styles.checkboxItem}
              onPress={() => updateRejectionData('quarantineRequired', !rejectionData.quarantineRequired)}
            >
              <Checkbox
                status={rejectionData.quarantineRequired ? 'checked' : 'unchecked'}
                onPress={() => updateRejectionData('quarantineRequired', !rejectionData.quarantineRequired)}
              />
              <Text style={styles.checkboxText}>{t('rejection.quarantine')}</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.checkboxItem}
              onPress={() => updateRejectionData('returnToSupplier', !rejectionData.returnToSupplier)}
            >
              <Checkbox
                status={rejectionData.returnToSupplier ? 'checked' : 'unchecked'}
                onPress={() => updateRejectionData('returnToSupplier', !rejectionData.returnToSupplier)}
              />
              <Text style={styles.checkboxText}>{t('rejection.returnToSupplier')}</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.checkboxItem}
              onPress={() => updateRejectionData('scrapeComponent', !rejectionData.scrapeComponent)}
            >
              <Checkbox
                status={rejectionData.scrapeComponent ? 'checked' : 'unchecked'}
                onPress={() => updateRejectionData('scrapeComponent', !rejectionData.scrapeComponent)}
              />
              <Text style={styles.checkboxText}>{t('rejection.scrape')}</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.checkboxItem}
              onPress={() => updateRejectionData('reinspectionRequired', !rejectionData.reinspectionRequired)}
            >
              <Checkbox
                status={rejectionData.reinspectionRequired ? 'checked' : 'unchecked'}
                onPress={() => updateRejectionData('reinspectionRequired', !rejectionData.reinspectionRequired)}
              />
              <Text style={styles.checkboxText}>{t('rejection.reinspection')}</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.checkboxItem}
              onPress={() => updateRejectionData('supplierNotification', !rejectionData.supplierNotification)}
            >
              <Checkbox
                status={rejectionData.supplierNotification ? 'checked' : 'unchecked'}
                onPress={() => updateRejectionData('supplierNotification', !rejectionData.supplierNotification)}
              />
              <Text style={styles.checkboxText}>{t('rejection.notifySupplier')}</Text>
            </TouchableOpacity>
          </View>
        </Card.Content>
      </Card>
    </View>
  );

  const renderReview = () => {
    const selectedReason = rejectionReasons.find(r => r.id === rejectionData.primaryReason);
    const selectedSeverity = severityLevels.find(s => s.id === rejectionData.severity);
    
    return (
      <View style={styles.stepContent}>
        <Text style={styles.stepDescription}>
          {t('rejection.reviewBeforeSubmit')}
        </Text>
        
        <Card style={styles.reviewCard}>
          <Card.Content>
            <Title style={styles.reviewTitle}>{t('rejection.rejectionSummary')}</Title>
            
            <View style={styles.reviewSection}>
              <Text style={styles.reviewLabel}>{t('rejection.component')}:</Text>
              <Text style={styles.reviewValue}>
                {verificationData?.productName} ({verificationData?.componentId})
              </Text>
            </View>
            
            <View style={styles.reviewSection}>
              <Text style={styles.reviewLabel}>{t('rejection.primaryReason')}:</Text>
              <Text style={styles.reviewValue}>{selectedReason?.name}</Text>
            </View>
            
            <View style={styles.reviewSection}>
              <Text style={styles.reviewLabel}>{t('rejection.subcategories')}:</Text>
              <View style={styles.subcategoryChips}>
                {rejectionData.subCategories.map((sub, index) => (
                  <Chip key={index} style={styles.reviewChip}>{sub}</Chip>
                ))}
              </View>
            </View>
            
            <View style={styles.reviewSection}>
              <Text style={styles.reviewLabel}>{t('rejection.severity')}:</Text>
              <Chip
                style={[styles.severityChip, { backgroundColor: selectedSeverity?.color }]}
                textStyle={styles.severityChipText}
              >
                {selectedSeverity?.name}
              </Chip>
            </View>
            
            <View style={styles.reviewSection}>
              <Text style={styles.reviewLabel}>{t('rejection.description')}:</Text>
              <Text style={styles.reviewDescription}>{rejectionData.description}</Text>
            </View>
            
            <View style={styles.reviewSection}>
              <Text style={styles.reviewLabel}>{t('rejection.correctiveAction')}:</Text>
              <Text style={styles.reviewDescription}>{rejectionData.correctiveAction}</Text>
            </View>
            
            <View style={styles.reviewSection}>
              <Text style={styles.reviewLabel}>{t('rejection.actions')}:</Text>
              <View style={styles.actionsList}>
                {rejectionData.quarantineRequired && (
                  <Chip style={styles.actionChip}>{t('rejection.quarantine')}</Chip>
                )}
                {rejectionData.returnToSupplier && (
                  <Chip style={styles.actionChip}>{t('rejection.returnToSupplier')}</Chip>
                )}
                {rejectionData.scrapeComponent && (
                  <Chip style={styles.actionChip}>{t('rejection.scrape')}</Chip>
                )}
                {rejectionData.reinspectionRequired && (
                  <Chip style={styles.actionChip}>{t('rejection.reinspection')}</Chip>
                )}
                {rejectionData.supplierNotification && (
                  <Chip style={styles.actionChip}>{t('rejection.notifySupplier')}</Chip>
                )}
              </View>
            </View>
          </Card.Content>
        </Card>
      </View>
    );
  };

  const renderStepContent = () => {
    const step = workflowSteps[currentStep];
    
    switch (step.component) {
      case 'ReasonSelection':
        return renderReasonSelection();
      case 'Categorization':
        return renderCategorization();
      case 'Documentation':
        return renderDocumentation();
      case 'Actions':
        return renderActions();
      case 'Review':
        return renderReview();
      default:
        return null;
    }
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
          <Title style={styles.headerTitle}>{t('rejection.workflow')}</Title>
          <View style={styles.headerRight} />
        </View>
        
        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressText}>
              {t('rejection.step')} {currentStep + 1} {t('common.of')} {workflowSteps.length}
            </Text>
            <Text style={styles.stepTitle}>{workflowSteps[currentStep].title}</Text>
          </View>
          <ProgressBar
            progress={(currentStep + 1) / workflowSteps.length}
            color={colors.railwayOrange}
            style={styles.progressBar}
          />
        </View>
      </LinearGradient>

      {/* Content */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {renderStepContent()}
      </ScrollView>

      {/* Navigation Buttons */}
      <View style={styles.navigationBar}>
        <Button
          mode="outlined"
          onPress={prevStep}
          style={styles.prevButton}
          disabled={currentStep === 0}
        >
          {t('common.previous')}
        </Button>
        
        {currentStep < workflowSteps.length - 1 ? (
          <Button
            mode="contained"
            onPress={nextStep}
            style={styles.nextButton}
            disabled={!canProceedToNext()}
          >
            {t('common.next')}
          </Button>
        ) : (
          <Button
            mode="contained"
            onPress={submitRejection}
            style={styles.submitButton}
            loading={isSubmitting}
            disabled={isSubmitting || !canProceedToNext()}
          >
            {t('rejection.submitRejection')}
          </Button>
        )}
      </View>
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
    marginBottom: spacing.md,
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
  progressContainer: {
    marginTop: spacing.md,
  },
  progressHeader: {
    marginBottom: spacing.sm,
  },
  progressText: {
    color: colors.white,
    fontSize: 12,
    opacity: 0.8,
  },
  stepTitle: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  progressBar: {
    height: 4,
    borderRadius: 2,
  },
  scrollView: {
    flex: 1,
  },
  stepContent: {
    padding: spacing.lg,
  },
  stepDescription: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  reasonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  reasonCard: {
    width: (width - spacing.lg * 2 - spacing.md) / 2,
    aspectRatio: 1,
    borderRadius: 12,
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.md,
    ...shadows.medium,
  },
  selectedReasonCard: {
    backgroundColor: colors.railwayBlue,
    borderColor: colors.railwayBlue,
  },
  reasonText: {
    marginTop: spacing.sm,
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    color: colors.railwayBlue,
  },
  selectedReasonText: {
    color: colors.white,
  },
  subcategoryCard: {
    marginBottom: spacing.lg,
    ...shadows.medium,
  },
  subcategoryTitle: {
    color: colors.railwayBlue,
    marginBottom: spacing.md,
  },
  subcategoriesList: {
    gap: spacing.sm,
  },
  subcategoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  subcategoryText: {
    marginLeft: spacing.sm,
    color: colors.textPrimary,
  },
  severityCard: {
    ...shadows.medium,
  },
  severityTitle: {
    color: colors.railwayBlue,
    marginBottom: spacing.md,
  },
  severityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  severityInfo: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  severityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  severityName: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  severityImpact: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: spacing.xs,
  },
  documentationCard: {
    ...shadows.medium,
  },
  documentationTitle: {
    color: colors.railwayBlue,
    marginBottom: spacing.md,
    fontSize: 16,
  },
  descriptionInput: {
    borderWidth: 1,
    borderColor: colors.gray,
    borderRadius: 8,
    padding: spacing.md,
    marginBottom: spacing.lg,
    minHeight: 120,
    textAlignVertical: 'top',
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  radioText: {
    marginLeft: spacing.sm,
    color: colors.textPrimary,
  },
  actionsCard: {
    ...shadows.medium,
  },
  actionsTitle: {
    color: colors.railwayBlue,
    marginBottom: spacing.md,
    fontSize: 16,
  },
  actionInput: {
    borderWidth: 1,
    borderColor: colors.gray,
    borderRadius: 8,
    padding: spacing.md,
    marginBottom: spacing.lg,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  divider: {
    marginVertical: spacing.lg,
  },
  checkboxList: {
    gap: spacing.sm,
  },
  checkboxItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkboxText: {
    marginLeft: spacing.sm,
    color: colors.textPrimary,
  },
  reviewCard: {
    ...shadows.medium,
  },
  reviewTitle: {
    color: colors.railwayBlue,
    marginBottom: spacing.lg,
  },
  reviewSection: {
    marginBottom: spacing.md,
  },
  reviewLabel: {
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  reviewValue: {
    color: colors.textSecondary,
  },
  reviewDescription: {
    color: colors.textSecondary,
    lineHeight: 20,
  },
  subcategoryChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  reviewChip: {
    backgroundColor: colors.lightBlue,
  },
  severityChip: {
    alignSelf: 'flex-start',
  },
  severityChipText: {
    color: colors.white,
    fontWeight: 'bold',
  },
  actionsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  actionChip: {
    backgroundColor: colors.lightGreen,
  },
  navigationBar: {
    flexDirection: 'row',
    padding: spacing.lg,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
    gap: spacing.md,
  },
  prevButton: {
    flex: 1,
  },
  nextButton: {
    flex: 1,
    backgroundColor: colors.railwayBlue,
  },
  submitButton: {
    flex: 1,
    backgroundColor: colors.error,
  },
});

export default RejectionWorkflowScreen;