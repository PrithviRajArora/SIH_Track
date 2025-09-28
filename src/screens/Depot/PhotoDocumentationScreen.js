import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
  Image,
  Dimensions,
  Modal,
  TextInput,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  Chip,
  Surface,
  FAB,
  IconButton,
  Menu,
  Divider,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import UniversalIcon from '../../components/common/UniversalIcon';
import { useTranslation } from '../../i18n';
import { colors, spacing, typography, shadows } from '../../config/theme';

const { width, height } = Dimensions.get('window');
const imageSize = (width - spacing.lg * 3) / 2;

const PhotoDocumentationScreen = ({ navigation, route }) => {
  const { t } = useTranslation();
  const { verificationData, qualityData } = route.params || {};
  
  const [photos, setPhotos] = useState([]);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [showAnnotation, setShowAnnotation] = useState(false);
  const [annotationText, setAnnotationText] = useState('');
  const [annotationPosition, setAnnotationPosition] = useState({ x: 0, y: 0 });
  const [menuVisible, setMenuVisible] = useState(false);

  // Mock photo data with damage categories
  const mockPhotos = [
    {
      id: '1',
      uri: 'https://via.placeholder.com/400x300/4CAF50/white?text=Good+Condition',
      type: 'overall',
      category: 'good',
      timestamp: new Date().toISOString(),
      annotations: [],
      description: 'Overall component view - good condition',
    },
    {
      id: '2', 
      uri: 'https://via.placeholder.com/400x300/FF9800/white?text=Surface+Scratch',
      type: 'damage',
      category: 'minor',
      timestamp: new Date().toISOString(),
      annotations: [
        { id: 'a1', x: 150, y: 120, text: 'Minor surface scratch', severity: 'low' }
      ],
      description: 'Surface damage detected',
    },
    {
      id: '3',
      uri: 'https://via.placeholder.com/400x300/F44336/white?text=Crack+Found',
      type: 'damage',
      category: 'major',
      timestamp: new Date().toISOString(),
      annotations: [
        { id: 'a2', x: 200, y: 100, text: 'Structural crack', severity: 'high' }
      ],
      description: 'Critical structural damage',
    },
  ];

  const photoCategories = [
    { id: 'all', name: t('photo.allPhotos'), icon: 'photo', count: mockPhotos.length },
    { id: 'overall', name: t('photo.overall'), icon: 'crop-original', count: 1 },
    { id: 'damage', name: t('photo.damage'), icon: 'warning', count: 2 },
    { id: 'good', name: t('photo.goodCondition'), icon: 'check-circle', count: 1 },
    { id: 'minor', name: t('photo.minorIssues'), icon: 'info', count: 1 },
    { id: 'major', name: t('photo.majorIssues'), icon: 'error', count: 1 },
  ];

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredPhotos, setFilteredPhotos] = useState(mockPhotos);

  useEffect(() => {
    setPhotos(mockPhotos);
    filterPhotos();
  }, [selectedCategory]);

  const filterPhotos = () => {
    if (selectedCategory === 'all') {
      setFilteredPhotos(mockPhotos);
    } else {
      const filtered = mockPhotos.filter(photo => 
        photo.type === selectedCategory || photo.category === selectedCategory
      );
      setFilteredPhotos(filtered);
    }
  };

  const capturePhoto = () => {
    Alert.alert(
      t('photo.capturePhoto'),
      t('photo.chooseMethod'),
      [
        { text: t('photo.camera'), onPress: () => handleCameraCapture() },
        { text: t('photo.gallery'), onPress: () => handleGalleryPick() },
        { text: t('common.cancel'), style: 'cancel' },
      ]
    );
  };

  const handleCameraCapture = () => {
    // Mock camera capture
    const newPhoto = {
      id: Date.now().toString(),
      uri: `https://via.placeholder.com/400x300/2196F3/white?text=New+Photo+${Date.now()}`,
      type: 'overall',
      category: 'good',
      timestamp: new Date().toISOString(),
      annotations: [],
      description: 'Newly captured photo',
    };
    
    const updatedPhotos = [...photos, newPhoto];
    setPhotos(updatedPhotos);
    Alert.alert(t('common.success'), t('photo.photoCaptured'));
  };

  const handleGalleryPick = () => {
    // Mock gallery pick
    handleCameraCapture(); // Same implementation for demo
  };

  const openPhotoViewer = (photo) => {
    setSelectedPhoto(photo);
  };

  const closePhotoViewer = () => {
    setSelectedPhoto(null);
    setShowAnnotation(false);
  };

  const addAnnotation = (x, y) => {
    setAnnotationPosition({ x, y });
    setShowAnnotation(true);
  };

  const saveAnnotation = () => {
    if (!annotationText.trim() || !selectedPhoto) return;

    const newAnnotation = {
      id: Date.now().toString(),
      x: annotationPosition.x,
      y: annotationPosition.y,
      text: annotationText,
      severity: 'medium',
    };

    const updatedPhoto = {
      ...selectedPhoto,
      annotations: [...selectedPhoto.annotations, newAnnotation],
    };

    const updatedPhotos = photos.map(p => 
      p.id === selectedPhoto.id ? updatedPhoto : p
    );

    setPhotos(updatedPhotos);
    setSelectedPhoto(updatedPhoto);
    setAnnotationText('');
    setShowAnnotation(false);
    Alert.alert(t('common.success'), t('photo.annotationAdded'));
  };

  const deletePhoto = (photoId) => {
    Alert.alert(
      t('photo.deletePhoto'),
      t('photo.deleteConfirmation'),
      [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('common.delete'),
          style: 'destructive',
          onPress: () => {
            const updatedPhotos = photos.filter(p => p.id !== photoId);
            setPhotos(updatedPhotos);
            setSelectedPhoto(null);
            Alert.alert(t('common.success'), t('photo.photoDeleted'));
          },
        },
      ]
    );
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'good': return colors.success;
      case 'minor': return colors.warning;
      case 'major': return colors.error;
      default: return colors.gray;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'low': return colors.success;
      case 'medium': return colors.warning;
      case 'high': return colors.error;
      default: return colors.info;
    }
  };

  const proceedToLocationAssignment = () => {
    const documentationData = {
      photos: photos,
      totalPhotos: photos.length,
      damagePhotos: photos.filter(p => p.type === 'damage').length,
      annotations: photos.reduce((total, photo) => total + photo.annotations.length, 0),
    };

    navigation.navigate('LocationAssignment', {
      verificationData,
      qualityData,
      documentationData,
    });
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
          <Title style={styles.headerTitle}>{t('photo.documentation')}</Title>
          <Menu
            visible={menuVisible}
            onDismiss={() => setMenuVisible(false)}
            anchor={
              <TouchableOpacity 
                onPress={() => setMenuVisible(true)}
                style={styles.menuButton}
              >
                <UniversalIcon name="more-vert" size={24} color={colors.white} />
              </TouchableOpacity>
            }
          >
            <Menu.Item 
              onPress={() => {
                setMenuVisible(false);
                capturePhoto();
              }} 
              title={t('photo.addPhoto')} 
            />
            <Menu.Item 
              onPress={() => {
                setMenuVisible(false);
                // Export functionality
              }} 
              title={t('photo.exportPhotos')} 
            />
            <Divider />
            <Menu.Item 
              onPress={() => {
                setMenuVisible(false);
                proceedToLocationAssignment();
              }} 
              title={t('photo.proceed')} 
            />
          </Menu>
        </View>
      </LinearGradient>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Photo Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesScroll}
          contentContainerStyle={styles.categoriesContainer}
        >
          {photoCategories.map((category) => (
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
              <Text style={[
                styles.categoryText,
                selectedCategory === category.id && styles.selectedCategoryText,
              ]}>
                {category.name} ({category.count})
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Photos Grid */}
        <View style={styles.photosContainer}>
          <View style={styles.photosGrid}>
            {filteredPhotos.map((photo) => (
              <TouchableOpacity
                key={photo.id}
                style={styles.photoCard}
                onPress={() => openPhotoViewer(photo)}
              >
                <Image source={{ uri: photo.uri }} style={styles.photoImage} />
                <View style={styles.photoOverlay}>
                  <Chip
                    style={[styles.categoryBadge, { backgroundColor: getCategoryColor(photo.category) }]}
                    textStyle={styles.categoryBadgeText}
                  >
                    {photo.category}
                  </Chip>
                  {photo.annotations.length > 0 && (
                    <Surface style={styles.annotationBadge}>
                      <UniversalIcon name="edit" size={12} color={colors.white} />
                      <Text style={styles.annotationCount}>{photo.annotations.length}</Text>
                    </Surface>
                  )}
                </View>
                <View style={styles.photoInfo}>
                  <Text style={styles.photoType}>{photo.type}</Text>
                  <Text style={styles.photoTime}>
                    {new Date(photo.timestamp).toLocaleTimeString()}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Photo Summary */}
        <Card style={styles.summaryCard}>
          <Card.Content>
            <Title style={styles.summaryTitle}>{t('photo.summary')}</Title>
            <View style={styles.summaryStats}>
              <View style={styles.summaryItem}>
                <UniversalIcon name="photo" size={20} color={colors.railwayBlue} />
                <Text style={styles.summaryValue}>{photos.length}</Text>
                <Text style={styles.summaryLabel}>{t('photo.totalPhotos')}</Text>
              </View>
              <View style={styles.summaryItem}>
                <UniversalIcon name="warning" size={20} color={colors.warning} />
                <Text style={styles.summaryValue}>
                  {photos.filter(p => p.type === 'damage').length}
                </Text>
                <Text style={styles.summaryLabel}>{t('photo.damagePhotos')}</Text>
              </View>
              <View style={styles.summaryItem}>
                <UniversalIcon name="edit" size={20} color={colors.info} />
                <Text style={styles.summaryValue}>
                  {photos.reduce((total, photo) => total + photo.annotations.length, 0)}
                </Text>
                <Text style={styles.summaryLabel}>{t('photo.annotations')}</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Photo Viewer Modal */}
      {selectedPhoto && (
        <Modal
          visible={!!selectedPhoto}
          transparent={true}
          onRequestClose={closePhotoViewer}
          animationType="fade"
        >
          <View style={styles.modalOverlay}>
            <View style={styles.photoViewer}>
              <View style={styles.viewerHeader}>
                <Text style={styles.viewerTitle}>{t('photo.photoViewer')}</Text>
                <View style={styles.viewerActions}>
                  <IconButton
                    icon="edit"
                    size={24}
                    iconColor={colors.white}
                    onPress={() => addAnnotation(200, 150)}
                  />
                  <IconButton
                    icon="delete"
                    size={24}
                    iconColor={colors.error}
                    onPress={() => deletePhoto(selectedPhoto.id)}
                  />
                  <IconButton
                    icon="close"
                    size={24}
                    iconColor={colors.white}
                    onPress={closePhotoViewer}
                  />
                </View>
              </View>
              
              <TouchableOpacity
                style={styles.photoContainer}
                onPress={(e) => {
                  const { locationX, locationY } = e.nativeEvent;
                  addAnnotation(locationX, locationY);
                }}
              >
                <Image source={{ uri: selectedPhoto.uri }} style={styles.fullPhoto} />
                
                {/* Annotations */}
                {selectedPhoto.annotations.map((annotation) => (
                  <View
                    key={annotation.id}
                    style={[
                      styles.annotationPin,
                      {
                        left: annotation.x - 12,
                        top: annotation.y - 12,
                        backgroundColor: getSeverityColor(annotation.severity),
                      },
                    ]}
                  >
                    <UniversalIcon name="place" size={16} color={colors.white} />
                  </View>
                ))}
              </TouchableOpacity>

              <Text style={styles.photoDescription}>{selectedPhoto.description}</Text>
            </View>
          </View>
        </Modal>
      )}

      {/* Annotation Input Modal */}
      {showAnnotation && (
        <Modal
          visible={showAnnotation}
          transparent={true}
          onRequestClose={() => setShowAnnotation(false)}
          animationType="slide"
        >
          <View style={styles.annotationModal}>
            <View style={styles.annotationContent}>
              <Title style={styles.annotationTitle}>{t('photo.addAnnotation')}</Title>
              <TextInput
                style={styles.annotationInput}
                placeholder={t('photo.annotationPlaceholder')}
                value={annotationText}
                onChangeText={setAnnotationText}
                multiline
              />
              <View style={styles.annotationActions}>
                <Button
                  mode="text"
                  onPress={() => setShowAnnotation(false)}
                  textColor={colors.gray}
                >
                  {t('common.cancel')}
                </Button>
                <Button
                  mode="contained"
                  onPress={saveAnnotation}
                  style={styles.saveButton}
                >
                  {t('common.save')}
                </Button>
              </View>
            </View>
          </View>
        </Modal>
      )}

      {/* Action Buttons */}
      <View style={styles.actionBar}>
        <Button
          mode="outlined"
          onPress={capturePhoto}
          style={styles.captureButton}
          icon="camera"
        >
          {t('photo.addPhoto')}
        </Button>
        <Button
          mode="contained"
          onPress={proceedToLocationAssignment}
          style={styles.proceedButton}
          icon="arrow-forward"
        >
          {t('photo.proceed')}
        </Button>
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
  menuButton: {
    padding: spacing.sm,
  },
  scrollView: {
    flex: 1,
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
    minHeight: 36,
  },
  selectedCategoryChip: {
    backgroundColor: colors.railwayBlue,
  },
  categoryText: {
    marginLeft: spacing.xs,
    fontSize: 12,
    fontWeight: '600',
    color: colors.railwayBlue,
  },
  selectedCategoryText: {
    color: colors.white,
  },
  photosContainer: {
    padding: spacing.lg,
  },
  photosGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  photoCard: {
    width: imageSize,
    marginBottom: spacing.md,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: colors.white,
    ...shadows.medium,
  },
  photoImage: {
    width: '100%',
    height: imageSize * 0.75,
    backgroundColor: colors.lightGray,
  },
  photoOverlay: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    right: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  categoryBadge: {
    alignSelf: 'flex-start',
  },
  categoryBadgeText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
  annotationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.info,
    borderRadius: 12,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
  },
  annotationCount: {
    color: colors.white,
    fontSize: 10,
    marginLeft: 2,
    fontWeight: 'bold',
  },
  photoInfo: {
    padding: spacing.sm,
  },
  photoType: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.textPrimary,
    textTransform: 'capitalize',
  },
  photoTime: {
    fontSize: 10,
    color: colors.textSecondary,
    marginTop: 2,
  },
  summaryCard: {
    margin: spacing.lg,
    marginTop: 0,
    ...shadows.medium,
  },
  summaryTitle: {
    color: colors.railwayBlue,
    marginBottom: spacing.md,
  },
  summaryStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.railwayBlue,
    marginVertical: spacing.xs,
  },
  summaryLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  photoViewer: {
    width: width * 0.95,
    height: height * 0.8,
    backgroundColor: colors.darkGray,
    borderRadius: 12,
    overflow: 'hidden',
  },
  viewerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.railwayBlue,
    padding: spacing.md,
  },
  viewerTitle: {
    color: colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  viewerActions: {
    flexDirection: 'row',
  },
  photoContainer: {
    flex: 1,
    position: 'relative',
  },
  fullPhoto: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  annotationPin: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.white,
  },
  photoDescription: {
    color: colors.white,
    padding: spacing.md,
    fontSize: 14,
  },
  annotationModal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  annotationContent: {
    width: width * 0.8,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: spacing.lg,
  },
  annotationTitle: {
    color: colors.railwayBlue,
    marginBottom: spacing.md,
  },
  annotationInput: {
    borderWidth: 1,
    borderColor: colors.gray,
    borderRadius: 8,
    padding: spacing.md,
    marginBottom: spacing.lg,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  annotationActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  saveButton: {
    backgroundColor: colors.railwayBlue,
  },
  actionBar: {
    flexDirection: 'row',
    padding: spacing.lg,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
  },
  captureButton: {
    flex: 1,
    marginRight: spacing.sm,
    borderColor: colors.railwayBlue,
  },
  proceedButton: {
    flex: 1,
    marginLeft: spacing.sm,
    backgroundColor: colors.railwayBlue,
  },
});

export default PhotoDocumentationScreen;