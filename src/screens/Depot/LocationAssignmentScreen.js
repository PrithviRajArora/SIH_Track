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
  Modal,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  Chip,
  Surface,
  TextInput,
  Divider,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import UniversalIcon from '../../components/common/UniversalIcon';
import { useTranslation } from '../../i18n';
import { colors, spacing, typography, shadows } from '../../config/theme';

const { width, height } = Dimensions.get('window');

const LocationAssignmentScreen = ({ navigation, route }) => {
  const { t } = useTranslation();
  const { verificationData, qualityData, documentationData } = route.params || {};
  
  const [selectedZone, setSelectedZone] = useState(null);
  const [showZoneDetails, setShowZoneDetails] = useState(false);
  const [assignmentNotes, setAssignmentNotes] = useState('');
  const [isAssigning, setIsAssigning] = useState(false);

  // Mock warehouse map data
  const warehouseZones = [
    {
      id: 'A-12',
      name: 'Zone A-12',
      section: 'A',
      row: '12',
      position: { x: 50, y: 80 },
      capacity: 500,
      currentStock: 120,
      status: 'available',
      type: 'clips',
      conditions: ['dry', 'temperature-controlled'],
      lastUpdated: '2024-01-25T10:30:00Z',
      color: colors.success,
    },
    {
      id: 'B-08',
      name: 'Zone B-08',
      section: 'B',
      row: '08',
      position: { x: 150, y: 120 },
      capacity: 300,
      currentStock: 280,
      status: 'nearly-full',
      type: 'pads',
      conditions: ['dry', 'covered'],
      lastUpdated: '2024-01-25T09:15:00Z',
      color: colors.warning,
    },
    {
      id: 'C-15',
      name: 'Zone C-15',
      section: 'C',
      row: '15',
      position: { x: 250, y: 100 },
      capacity: 800,
      currentStock: 150,
      status: 'available',
      type: 'insulators',
      conditions: ['climate-controlled', 'secure'],
      lastUpdated: '2024-01-25T11:45:00Z',
      color: colors.success,
    },
    {
      id: 'D-03',
      name: 'Zone D-03',
      section: 'D',
      row: '03',
      position: { x: 80, y: 200 },
      capacity: 200,
      currentStock: 190,
      status: 'full',
      type: 'bolts',
      conditions: ['dry', 'ventilated'],
      lastUpdated: '2024-01-25T08:20:00Z',
      color: colors.error,
    },
    {
      id: 'E-20',
      name: 'Zone E-20',
      section: 'E',
      row: '20',
      position: { x: 180, y: 180 },
      capacity: 600,
      currentStock: 320,
      status: 'available',
      type: 'plates',
      conditions: ['heavy-duty', 'forklift-access'],
      lastUpdated: '2024-01-25T12:00:00Z',
      color: colors.success,
    },
    {
      id: 'F-11',
      name: 'Zone F-11',
      section: 'F',
      row: '11',
      position: { x: 120, y: 250 },
      capacity: 400,
      currentStock: 180,
      status: 'available',
      type: 'liners',
      conditions: ['moisture-protected', 'organized'],
      lastUpdated: '2024-01-25T07:45:00Z',
      color: colors.success,
    },
  ];

  const warehouseLayout = {
    width: 300,
    height: 300,
    sections: [
      { id: 'A', name: 'Section A', area: { x: 20, y: 20, width: 80, height: 120 } },
      { id: 'B', name: 'Section B', area: { x: 120, y: 20, width: 80, height: 120 } },
      { id: 'C', name: 'Section C', area: { x: 220, y: 20, width: 80, height: 120 } },
      { id: 'D', name: 'Section D', area: { x: 20, y: 160, width: 80, height: 120 } },
      { id: 'E', name: 'Section E', area: { x: 120, y: 160, width: 80, height: 120 } },
      { id: 'F', name: 'Section F', area: { x: 220, y: 160, width: 80, height: 120 } },
    ],
  };

  const getZoneStatusColor = (status) => {
    switch (status) {
      case 'available': return colors.success;
      case 'nearly-full': return colors.warning;
      case 'full': return colors.error;
      default: return colors.gray;
    }
  };

  const getOccupancyPercentage = (zone) => {
    return Math.round((zone.currentStock / zone.capacity) * 100);
  };

  const getRecommendedZones = () => {
    // Filter zones based on item type and availability
    const itemType = verificationData?.productType?.toLowerCase() || 'general';
    
    return warehouseZones
      .filter(zone => 
        zone.status !== 'full' && 
        (zone.type === itemType || zone.type === 'general')
      )
      .sort((a, b) => {
        // Prioritize by availability and compatibility
        const aScore = (a.capacity - a.currentStock) / a.capacity;
        const bScore = (b.capacity - b.currentStock) / b.capacity;
        return bScore - aScore;
      })
      .slice(0, 3);
  };

  const selectZone = (zone) => {
    if (zone.status === 'full') {
      Alert.alert(
        t('location.zoneFull'),
        t('location.zoneFullMessage', { zoneName: zone.name }),
        [{ text: t('common.ok') }]
      );
      return;
    }
    
    setSelectedZone(zone);
    setShowZoneDetails(true);
  };

  const assignLocation = async () => {
    if (!selectedZone) {
      Alert.alert(t('location.noZoneSelected'), t('location.selectZoneMessage'));
      return;
    }

    setIsAssigning(true);
    
    // Simulate assignment process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const assignmentData = {
      zoneId: selectedZone.id,
      zoneName: selectedZone.name,
      assignedQuantity: verificationData?.quantity || 1,
      assignmentTime: new Date().toISOString(),
      assignedBy: 'current-user',
      notes: assignmentNotes,
      conditions: selectedZone.conditions,
    };

    setIsAssigning(false);
    setShowZoneDetails(false);

    Alert.alert(
      t('common.success'),
      t('location.assignmentSuccess', { zoneName: selectedZone.name }),
      [
        {
          text: t('common.ok'),
          onPress: () => proceedToCompletion(assignmentData),
        },
      ]
    );
  };

  const proceedToCompletion = (assignmentData) => {
    navigation.navigate('ProcessCompletion', {
      verificationData,
      qualityData,
      documentationData,
      locationData: assignmentData,
    });
  };

  const recommendedZones = getRecommendedZones();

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
          <Title style={styles.headerTitle}>{t('location.assignment')}</Title>
          <View style={styles.headerRight} />
        </View>
      </LinearGradient>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Item Summary */}
        <Card style={styles.summaryCard}>
          <Card.Content>
            <Title style={styles.summaryTitle}>{t('location.itemSummary')}</Title>
            <View style={styles.itemDetails}>
              <View style={styles.itemRow}>
                <Text style={styles.itemLabel}>{t('scanner.product')}:</Text>
                <Text style={styles.itemValue}>
                  {verificationData?.productName || 'Rail Component'}
                </Text>
              </View>
              <View style={styles.itemRow}>
                <Text style={styles.itemLabel}>{t('scanner.quantity')}:</Text>
                <Text style={styles.itemValue}>
                  {verificationData?.quantity || 1} {t('dashboard.items')}
                </Text>
              </View>
              <View style={styles.itemRow}>
                <Text style={styles.itemLabel}>{t('location.qualityGrade')}:</Text>
                <Chip
                  style={[
                    styles.gradeChip,
                    { backgroundColor: qualityData?.grade === 'A+' ? colors.success : colors.warning }
                  ]}
                  textStyle={styles.gradeText}
                >
                  {qualityData?.overallGrade || 'A'}
                </Chip>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Recommended Zones */}
        <Card style={styles.recommendedCard}>
          <Card.Content>
            <Title style={styles.recommendedTitle}>{t('location.recommendedZones')}</Title>
            <Text style={styles.recommendedSubtitle}>
              {t('location.recommendedDescription')}
            </Text>
            
            <View style={styles.recommendedList}>
              {recommendedZones.map((zone, index) => (
                <TouchableOpacity
                  key={zone.id}
                  style={styles.recommendedZone}
                  onPress={() => selectZone(zone)}
                >
                  <View style={styles.zoneHeader}>
                    <View style={styles.zoneInfo}>
                      <Text style={styles.zoneName}>{zone.name}</Text>
                      <Text style={styles.zoneType}>{zone.type}</Text>
                    </View>
                    <View style={styles.zoneMetrics}>
                      <Text style={styles.occupancy}>
                        {getOccupancyPercentage(zone)}% {t('location.full')}
                      </Text>
                      <Chip
                        style={[styles.statusChip, { backgroundColor: getZoneStatusColor(zone.status) }]}
                        textStyle={styles.statusText}
                      >
                        {zone.status}
                      </Chip>
                    </View>
                  </View>
                  
                  <View style={styles.zoneCapacity}>
                    <View style={styles.capacityBar}>
                      <View
                        style={[
                          styles.capacityFill,
                          {
                            width: `${getOccupancyPercentage(zone)}%`,
                            backgroundColor: getZoneStatusColor(zone.status),
                          },
                        ]}
                      />
                    </View>
                    <Text style={styles.capacityText}>
                      {zone.currentStock} / {zone.capacity}
                    </Text>
                  </View>
                  
                  {index === 0 && (
                    <Chip style={styles.bestMatchChip} textStyle={styles.bestMatchText}>
                      {t('location.bestMatch')}
                    </Chip>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </Card.Content>
        </Card>

        {/* Interactive Warehouse Map */}
        <Card style={styles.mapCard}>
          <Card.Content>
            <Title style={styles.mapTitle}>{t('location.warehouseMap')}</Title>
            <Text style={styles.mapSubtitle}>{t('location.tapToSelect')}</Text>
            
            <View style={styles.mapContainer}>
              <View style={styles.map}>
                {/* Draw sections */}
                {warehouseLayout.sections.map((section) => (
                  <View
                    key={section.id}
                    style={[
                      styles.section,
                      {
                        left: section.area.x,
                        top: section.area.y,
                        width: section.area.width,
                        height: section.area.height,
                      },
                    ]}
                  >
                    <Text style={styles.sectionLabel}>{section.name}</Text>
                  </View>
                ))}
                
                {/* Draw zones */}
                {warehouseZones.map((zone) => (
                  <TouchableOpacity
                    key={zone.id}
                    style={[
                      styles.zoneMarker,
                      {
                        left: zone.position.x - 15,
                        top: zone.position.y - 15,
                        backgroundColor: getZoneStatusColor(zone.status),
                        borderColor: selectedZone?.id === zone.id ? colors.railwayOrange : 'transparent',
                        borderWidth: selectedZone?.id === zone.id ? 3 : 0,
                      },
                    ]}
                    onPress={() => selectZone(zone)}
                  >
                    <Text style={styles.zoneMarkerText}>
                      {zone.section}{zone.row}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              
              {/* Map Legend */}
              <View style={styles.legend}>
                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: colors.success }]} />
                  <Text style={styles.legendText}>{t('location.available')}</Text>
                </View>
                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: colors.warning }]} />
                  <Text style={styles.legendText}>{t('location.nearlyFull')}</Text>
                </View>
                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: colors.error }]} />
                  <Text style={styles.legendText}>{t('location.full')}</Text>
                </View>
              </View>
            </View>
          </Card.Content>
        </Card>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Zone Details Modal */}
      {showZoneDetails && selectedZone && (
        <Modal
          visible={showZoneDetails}
          transparent={true}
          onRequestClose={() => setShowZoneDetails(false)}
          animationType="slide"
        >
          <View style={styles.modalOverlay}>
            <View style={styles.detailsModal}>
              <View style={styles.modalHeader}>
                <Title style={styles.modalTitle}>
                  {selectedZone.name} {t('location.details')}
                </Title>
                <TouchableOpacity
                  onPress={() => setShowZoneDetails(false)}
                  style={styles.closeButton}
                >
                  <UniversalIcon name="close" size={24} color={colors.gray} />
                </TouchableOpacity>
              </View>
              
              <ScrollView style={styles.modalContent}>
                <View style={styles.zoneDetails}>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>{t('location.capacity')}:</Text>
                    <Text style={styles.detailValue}>
                      {selectedZone.currentStock} / {selectedZone.capacity}
                    </Text>
                  </View>
                  
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>{t('location.occupancy')}:</Text>
                    <Text style={styles.detailValue}>
                      {getOccupancyPercentage(selectedZone)}%
                    </Text>
                  </View>
                  
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>{t('location.status')}:</Text>
                    <Chip
                      style={[styles.statusChip, { backgroundColor: getZoneStatusColor(selectedZone.status) }]}
                      textStyle={styles.statusText}
                    >
                      {selectedZone.status}
                    </Chip>
                  </View>
                  
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>{t('location.type')}:</Text>
                    <Text style={styles.detailValue}>{selectedZone.type}</Text>
                  </View>
                  
                  <Text style={styles.conditionsTitle}>{t('location.conditions')}:</Text>
                  <View style={styles.conditionsList}>
                    {selectedZone.conditions.map((condition, index) => (
                      <Chip key={index} style={styles.conditionChip}>
                        {condition}
                      </Chip>
                    ))}
                  </View>
                </View>
                
                <Divider style={styles.divider} />
                
                <View style={styles.notesSection}>
                  <Text style={styles.notesTitle}>{t('location.assignmentNotes')}</Text>
                  <TextInput
                    style={styles.notesInput}
                    placeholder={t('location.notesPlaceholder')}
                    value={assignmentNotes}
                    onChangeText={setAssignmentNotes}
                    multiline
                  />
                </View>
              </ScrollView>
              
              <View style={styles.modalActions}>
                <Button
                  mode="outlined"
                  onPress={() => setShowZoneDetails(false)}
                  style={styles.cancelButton}
                >
                  {t('common.cancel')}
                </Button>
                <Button
                  mode="contained"
                  onPress={assignLocation}
                  style={styles.assignButton}
                  loading={isAssigning}
                  disabled={isAssigning}
                >
                  {t('location.assignHere')}
                </Button>
              </View>
            </View>
          </View>
        </Modal>
      )}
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
    width: 48, // Balance the back button
  },
  scrollView: {
    flex: 1,
  },
  summaryCard: {
    margin: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.medium,
  },
  summaryTitle: {
    color: colors.railwayBlue,
    marginBottom: spacing.md,
  },
  itemDetails: {
    gap: spacing.sm,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemLabel: {
    fontWeight: '500',
    color: colors.textSecondary,
  },
  itemValue: {
    fontWeight: '600',
    color: colors.textPrimary,
  },
  gradeChip: {
    alignSelf: 'flex-end',
  },
  gradeText: {
    color: colors.white,
    fontWeight: 'bold',
  },
  recommendedCard: {
    margin: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.medium,
  },
  recommendedTitle: {
    color: colors.railwayBlue,
    marginBottom: spacing.xs,
  },
  recommendedSubtitle: {
    color: colors.textSecondary,
    marginBottom: spacing.lg,
    fontSize: 14,
  },
  recommendedList: {
    gap: spacing.md,
  },
  recommendedZone: {
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 8,
    padding: spacing.md,
    backgroundColor: colors.white,
    position: 'relative',
  },
  zoneHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  zoneInfo: {
    flex: 1,
  },
  zoneName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  zoneType: {
    fontSize: 12,
    color: colors.textSecondary,
    textTransform: 'capitalize',
  },
  zoneMetrics: {
    alignItems: 'flex-end',
  },
  occupancy: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  statusChip: {
    height: 24,
  },
  statusText: {
    fontSize: 10,
    color: colors.white,
    fontWeight: 'bold',
  },
  zoneCapacity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  capacityBar: {
    flex: 1,
    height: 8,
    backgroundColor: colors.lightGray,
    borderRadius: 4,
    overflow: 'hidden',
  },
  capacityFill: {
    height: '100%',
    borderRadius: 4,
  },
  capacityText: {
    fontSize: 12,
    color: colors.textSecondary,
    minWidth: 60,
    textAlign: 'right',
  },
  bestMatchChip: {
    position: 'absolute',
    top: -8,
    right: spacing.md,
    backgroundColor: colors.railwayOrange,
  },
  bestMatchText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
  mapCard: {
    margin: spacing.lg,
    ...shadows.medium,
  },
  mapTitle: {
    color: colors.railwayBlue,
    marginBottom: spacing.xs,
  },
  mapSubtitle: {
    color: colors.textSecondary,
    marginBottom: spacing.lg,
    fontSize: 14,
  },
  mapContainer: {
    alignItems: 'center',
  },
  map: {
    width: 300,
    height: 300,
    backgroundColor: colors.lightGray,
    borderRadius: 8,
    position: 'relative',
    borderWidth: 2,
    borderColor: colors.gray,
  },
  section: {
    position: 'absolute',
    borderWidth: 1,
    borderColor: colors.gray,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.textSecondary,
  },
  zoneMarker: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  zoneMarkerText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: colors.white,
  },
  legend: {
    flexDirection: 'row',
    marginTop: spacing.md,
    gap: spacing.lg,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailsModal: {
    width: width * 0.9,
    maxHeight: height * 0.8,
    backgroundColor: colors.white,
    borderRadius: 12,
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: colors.railwayBlue,
  },
  modalTitle: {
    color: colors.white,
    flex: 1,
  },
  closeButton: {
    padding: spacing.xs,
  },
  modalContent: {
    maxHeight: height * 0.5,
  },
  zoneDetails: {
    padding: spacing.lg,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  detailLabel: {
    fontWeight: '500',
    color: colors.textSecondary,
  },
  detailValue: {
    fontWeight: '600',
    color: colors.textPrimary,
  },
  conditionsTitle: {
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  conditionsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  conditionChip: {
    backgroundColor: colors.lightBlue,
  },
  divider: {
    marginVertical: spacing.md,
  },
  notesSection: {
    padding: spacing.lg,
    paddingTop: 0,
  },
  notesTitle: {
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  notesInput: {
    borderWidth: 1,
    borderColor: colors.gray,
    borderRadius: 8,
    padding: spacing.md,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  modalActions: {
    flexDirection: 'row',
    padding: spacing.lg,
    gap: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
  },
  cancelButton: {
    flex: 1,
  },
  assignButton: {
    flex: 1,
    backgroundColor: colors.railwayBlue,
  },
});

export default LocationAssignmentScreen;