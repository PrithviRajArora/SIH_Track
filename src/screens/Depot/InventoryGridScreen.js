import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  FlatList,
  Dimensions,
  RefreshControl,
} from 'react-native';
import {
  Button,
  Card,
  Title,
  Paragraph,
  Chip,
  Surface,
  TextInput,
  Searchbar,
  FAB,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import UniversalIcon from '../../components/common/UniversalIcon';
import { useTranslation } from '../../i18n';
import { colors, spacing, typography, shadows } from '../../config/theme';

const { width } = Dimensions.get('window');
const gridItemWidth = (width - spacing.lg * 3) / 2;

const InventoryGridScreen = ({ navigation, route }) => {
  const { t } = useTranslation();
  const { assessmentData, status } = route.params || {};
  
  const [inventoryData, setInventoryData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  // Mock inventory data
  const mockInventory = [
    {
      id: 'ERC001',
      name: 'Elastic Rail Clips',
      category: 'clips',
      currentStock: 1250,
      minStock: 500,
      maxStock: 2000,
      reservedStock: 150,
      location: 'A-12-3',
      lastUpdated: '2024-01-25T10:30:00Z',
      supplier: 'Railway Components Ltd.',
      status: 'adequate',
      reorderPoint: 600,
      avgConsumption: 120, // per month
      unitCost: 45.50,
      totalValue: 56875,
    },
    {
      id: 'RPD002',
      name: 'Rail Pads',
      category: 'pads',
      currentStock: 280,
      minStock: 300,
      maxStock: 1000,
      reservedStock: 50,
      location: 'B-08-1',
      lastUpdated: '2024-01-25T09:15:00Z',
      supplier: 'Track Safety Systems',
      status: 'low',
      reorderPoint: 350,
      avgConsumption: 85,
      unitCost: 28.75,
      totalValue: 8050,
    },
    {
      id: 'INS003',
      name: 'Rail Insulators',
      category: 'insulators',
      currentStock: 850,
      minStock: 200,
      maxStock: 1200,
      reservedStock: 100,
      location: 'C-15-2',
      lastUpdated: '2024-01-25T11:45:00Z',
      supplier: 'Electrical Rail Co.',
      status: 'adequate',
      reorderPoint: 250,
      avgConsumption: 60,
      unitCost: 125.00,
      totalValue: 106250,
    },
    {
      id: 'TBL004',
      name: 'Track Bolts',
      category: 'bolts',
      currentStock: 45,
      minStock: 100,
      maxStock: 500,
      reservedStock: 20,
      location: 'D-03-4',
      lastUpdated: '2024-01-25T08:20:00Z',
      supplier: 'Heavy Duty Fasteners',
      status: 'critical',
      reorderPoint: 120,
      avgConsumption: 40,
      unitCost: 15.25,
      totalValue: 686.25,
    },
    {
      id: 'SLP005',
      name: 'Sleepers',
      category: 'sleepers',
      currentStock: 320,
      minStock: 150,
      maxStock: 800,
      reservedStock: 75,
      location: 'E-20-1',
      lastUpdated: '2024-01-25T12:00:00Z',
      supplier: 'Foundation Systems Ltd.',
      status: 'adequate',
      reorderPoint: 200,
      avgConsumption: 95,
      unitCost: 89.50,
      totalValue: 28640,
    },
    {
      id: 'RLN006',
      name: 'Rail Liners',
      category: 'liners',
      currentStock: 180,
      minStock: 250,
      maxStock: 600,
      reservedStock: 30,
      location: 'F-11-2',
      lastUpdated: '2024-01-25T07:45:00Z',
      supplier: 'Track Components Inc.',
      status: 'low',
      reorderPoint: 300,
      avgConsumption: 70,
      unitCost: 67.25,
      totalValue: 12105,
    }
  ];

  const categories = [
    { id: 'all', name: t('inventory.allItems'), icon: 'inventory', count: mockInventory.length },
    { id: 'clips', name: t('inventory.clips'), icon: 'attach-file', count: 1 },
    { id: 'pads', name: t('inventory.pads'), icon: 'layers', count: 1 },
    { id: 'insulators', name: t('inventory.insulators'), icon: 'electrical-services', count: 1 },
    { id: 'bolts', name: t('inventory.bolts'), icon: 'construction', count: 1 },
    { id: 'sleepers', name: t('inventory.sleepers'), icon: 'crop-landscape', count: 1 },
    { id: 'liners', name: t('inventory.liners'), icon: 'straighten', count: 1 },
  ];

  useEffect(() => {
    loadInventoryData();
  }, []);

  useEffect(() => {
    filterInventoryData();
  }, [inventoryData, searchQuery, selectedCategory]);

  const loadInventoryData = async () => {
    setIsRefreshing(true);
    // Simulate API call with delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    setInventoryData(mockInventory);
    setIsRefreshing(false);
  };

  const filterInventoryData = () => {
    let filtered = inventoryData;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredData(filtered);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'adequate': return colors.success;
      case 'low': return colors.warning;
      case 'critical': return colors.error;
      default: return colors.gray;
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'adequate': return 'check-circle';
      case 'low': return 'warning';
      case 'critical': return 'error';
      default: return 'help';
    }
  };

  const getStockPercentage = (item) => {
    return ((item.currentStock / item.maxStock) * 100).toFixed(1);
  };

  const getDaysRemaining = (item) => {
    if (item.avgConsumption === 0) return '∞';
    const daysLeft = Math.floor(item.currentStock / (item.avgConsumption / 30));
    return daysLeft > 999 ? '999+' : daysLeft.toString();
  };

  const InventoryCard = ({ item }) => (
    <TouchableOpacity
      style={styles.inventoryCard}
      onPress={() => navigation.navigate('LocationAssignment', { 
        inventoryItem: item,
        assessmentData 
      })}
    >
      <LinearGradient
        colors={[colors.white, colors.lightGray]}
        style={styles.cardGradient}
      >
        {/* Status Indicator */}
        <View style={[styles.statusIndicator, { backgroundColor: getStatusColor(item.status) }]} />
        
        {/* Header */}
        <View style={styles.cardHeader}>
          <View style={styles.itemInfo}>
            <Text style={styles.itemId}>{item.id}</Text>
            <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
          </View>
          <UniversalIcon
            name={getStatusIcon(item.status)}
            size={20}
            color={getStatusColor(item.status)}
          />
        </View>

        {/* Stock Levels */}
        <View style={styles.stockContainer}>
          <View style={styles.stockInfo}>
            <Text style={styles.stockLabel}>Current Stock</Text>
            <Text style={[styles.stockValue, { color: getStatusColor(item.status) }]}>
              {item.currentStock.toLocaleString()}
            </Text>
          </View>
          <View style={styles.stockBar}>
            <View
              style={[
                styles.stockBarFill,
                {
                  width: `${Math.min(getStockPercentage(item), 100)}%`,
                  backgroundColor: getStatusColor(item.status),
                }
              ]}
            />
          </View>
          <Text style={styles.stockPercentage}>{getStockPercentage(item)}% capacity</Text>
        </View>

        {/* Additional Info */}
        <View style={styles.additionalInfo}>
          <View style={styles.infoRow}>
            <UniversalIcon name="location-on" size={14} color={colors.textSecondary} />
            <Text style={styles.infoText}>{item.location}</Text>
          </View>
          <View style={styles.infoRow}>
            <UniversalIcon name="schedule" size={14} color={colors.textSecondary} />
            <Text style={styles.infoText}>{getDaysRemaining(item)} days left</Text>
          </View>
        </View>

        {/* Value */}
        <View style={styles.cardFooter}>
          <Text style={styles.valueLabel}>Total Value</Text>
          <Text style={styles.valueAmount}>₹{item.totalValue.toLocaleString()}</Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  const InventoryListItem = ({ item }) => (
    <TouchableOpacity
      style={styles.listItem}
      onPress={() => navigation.navigate('LocationAssignment', { 
        inventoryItem: item,
        assessmentData 
      })}
    >
      <View style={styles.listItemContent}>
        <View style={styles.listItemLeft}>
          <View style={styles.listItemHeader}>
            <Text style={styles.listItemId}>{item.id}</Text>
            <Chip
              style={[styles.statusChip, { backgroundColor: getStatusColor(item.status) }]}
              textStyle={styles.statusChipText}
            >
              {item.status}
            </Chip>
          </View>
          <Text style={styles.listItemName}>{item.name}</Text>
          <View style={styles.listItemDetails}>
            <Text style={styles.listDetailText}>Stock: {item.currentStock}</Text>
            <Text style={styles.listDetailText}>Location: {item.location}</Text>
            <Text style={styles.listDetailText}>Value: ₹{item.totalValue.toLocaleString()}</Text>
          </View>
        </View>
        <View style={styles.listItemRight}>
          <View style={styles.stockCircle}>
            <Text style={styles.stockCircleText}>{getStockPercentage(item)}%</Text>
          </View>
          <UniversalIcon name="arrow-forward" size={16} color={colors.gray} />
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderInventoryItem = ({ item }) => {
    return viewMode === 'grid' ? <InventoryCard item={item} /> : <InventoryListItem item={item} />;
  };

  const SummaryStats = () => {
    const totalItems = inventoryData.length;
    const criticalItems = inventoryData.filter(item => item.status === 'critical').length;
    const lowItems = inventoryData.filter(item => item.status === 'low').length;
    const totalValue = inventoryData.reduce((sum, item) => sum + item.totalValue, 0);

    return (
      <View style={styles.summaryContainer}>
        <Surface style={styles.summaryCard}>
          <Text style={styles.summaryValue}>{totalItems}</Text>
          <Text style={styles.summaryLabel}>Total Items</Text>
        </Surface>
        <Surface style={[styles.summaryCard, styles.criticalCard]}>
          <Text style={[styles.summaryValue, { color: colors.error }]}>{criticalItems}</Text>
          <Text style={styles.summaryLabel}>Critical</Text>
        </Surface>
        <Surface style={[styles.summaryCard, styles.warningCard]}>
          <Text style={[styles.summaryValue, { color: colors.warning }]}>{lowItems}</Text>
          <Text style={styles.summaryLabel}>Low Stock</Text>
        </Surface>
        <Surface style={styles.summaryCard}>
          <Text style={styles.summaryValue}>₹{(totalValue / 100000).toFixed(1)}L</Text>
          <Text style={styles.summaryLabel}>Total Value</Text>
        </Surface>
      </View>
    );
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
          <Title style={styles.headerTitle}>{t('depot.inventory')}</Title>
          <View style={styles.headerActions}>
            <TouchableOpacity
              onPress={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
              style={styles.viewToggle}
            >
              <UniversalIcon 
                name={viewMode === 'grid' ? 'view-list' : 'view-module'} 
                size={20} 
                color={colors.white} 
              />
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>

      {/* Search and Filter */}
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder={t('inventory.searchPlaceholder')}
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
          iconColor={colors.railwayBlue}
        />
      </View>

      {/* Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesScroll}
        contentContainerStyle={styles.categoriesContainer}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            onPress={() => setSelectedCategory(category.id)}
            style={[
              styles.categoryChip,
              selectedCategory === category.id && styles.selectedCategoryChip,
            ]}
          >
            <UniversalIcon
              name={category.icon}
              size={16}
              color={selectedCategory === category.id ? colors.white : colors.railwayBlue}
            />
            <View style={styles.categoryTextContainer}>
              <Text style={[
                styles.categoryText,
                selectedCategory === category.id && styles.selectedCategoryText,
              ]}>
                {category.name} ({category.count})
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>


      {/* Inventory Grid/List */}
      <FlatList
        data={filteredData}
        renderItem={renderInventoryItem}
        keyExtractor={(item) => item.id}
        numColumns={viewMode === 'grid' ? 2 : 1}
        key={viewMode} // Force re-render when view mode changes
        contentContainerStyle={styles.inventoryList}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={loadInventoryData}
            colors={[colors.railwayOrange]}
          />
        }
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <UniversalIcon name="inventory" size={60} color={colors.gray} />
            <Text style={styles.emptyText}>{t('inventory.noItemsFound')}</Text>
            <Text style={styles.emptySubtext}>
              {searchQuery ? t('inventory.adjustSearch') : t('inventory.pullToRefresh')}
            </Text>
          </View>
        )}
      />

      {/* Floating Action Button */}
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => navigation.navigate('QRScanner')}
        color={colors.white}
      />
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
  headerActions: {
    flexDirection: 'row',
  },
  viewToggle: {
    padding: spacing.sm,
  },
  searchContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  searchbar: {
    elevation: 2,
  },
  categoriesScroll: {
    maxHeight: 60,
    marginVertical: spacing.sm,
  },
  categoriesContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    marginRight: spacing.xs,
    borderRadius: 20,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.railwayBlue,
    minHeight: 36, // Ensure consistent height
  },
  selectedCategoryChip: {
    backgroundColor: colors.railwayBlue,
  },
  categoryTextContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: spacing.xs,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.railwayBlue,
  },
  selectedCategoryText: {
    color: colors.white,
    fontWeight: '600',
  },
  summaryContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  summaryCard: {
    flex: 1,
    padding: spacing.md,
    marginHorizontal: spacing.xs,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: colors.white,
    ...shadows.small,
  },
  criticalCard: {
    backgroundColor: colors.lightRed,
  },
  warningCard: {
    backgroundColor: colors.lightYellow,
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.railwayBlue,
  },
  summaryLabel: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  inventoryList: {
    padding: spacing.lg,
  },
  inventoryCard: {
    width: gridItemWidth,
    marginRight: spacing.md,
    marginBottom: spacing.md,
    borderRadius: 12,
    overflow: 'hidden',
    ...shadows.medium,
  },
  cardGradient: {
    padding: spacing.md,
    position: 'relative',
  },
  statusIndicator: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  itemInfo: {
    flex: 1,
  },
  itemId: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.railwayBlue,
    marginBottom: spacing.xs,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    lineHeight: 18,
  },
  stockContainer: {
    marginBottom: spacing.md,
  },
  stockInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  stockLabel: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  stockValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  stockBar: {
    height: 4,
    backgroundColor: colors.lightGray,
    borderRadius: 2,
    marginBottom: spacing.xs,
  },
  stockBarFill: {
    height: '100%',
    borderRadius: 2,
  },
  stockPercentage: {
    fontSize: 10,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  additionalInfo: {
    marginBottom: spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  infoText: {
    fontSize: 11,
    color: colors.textSecondary,
    marginLeft: spacing.xs,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
  },
  valueLabel: {
    fontSize: 10,
    color: colors.textSecondary,
  },
  valueAmount: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.success,
  },
  // List view styles
  listItem: {
    backgroundColor: colors.white,
    marginBottom: spacing.sm,
    borderRadius: 8,
    padding: spacing.md,
    ...shadows.small,
  },
  listItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  listItemLeft: {
    flex: 1,
  },
  listItemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  listItemId: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.railwayBlue,
    marginRight: spacing.sm,
  },
  statusChip: {
    height: 20,
  },
  statusChipText: {
    fontSize: 10,
    color: colors.white,
    fontWeight: 'bold',
  },
  listItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  listItemDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  listDetailText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  listItemRight: {
    alignItems: 'center',
    marginLeft: spacing.md,
  },
  stockCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.railwayBlue,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  stockCircleText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.white,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textSecondary,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  emptySubtext: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  fab: {
    position: 'absolute',
    margin: spacing.lg,
    right: 0,
    bottom: 0,
    backgroundColor: colors.railwayOrange,
  },
});

export default InventoryGridScreen;