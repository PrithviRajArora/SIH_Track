import React from 'react';
import { View } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

// Icon mapping for different libraries
const ICON_MAPPINGS = {
  // Business & User icons
  'business': { library: 'MaterialIcons', name: 'business' },
  'person': { library: 'MaterialIcons', name: 'person' },
  'account-circle': { library: 'MaterialIcons', name: 'account-circle' },
  'admin-panel-settings': { library: 'MaterialIcons', name: 'admin-panel-settings' },
  
  // QR & Tech icons
  'qr-code': { library: 'MaterialIcons', name: 'qr-code' },
  'qr-code-scanner': { library: 'MaterialIcons', name: 'qr-code-scanner' },
  'camera': { library: 'MaterialIcons', name: 'camera-alt' },
  'camera-off': { library: 'MaterialIcons', name: 'camera-alt' },
  'flash-on': { library: 'MaterialIcons', name: 'flash-on' },
  'flash-off': { library: 'MaterialIcons', name: 'flash-off' },
  'close': { library: 'MaterialIcons', name: 'close' },
  'tag': { library: 'MaterialIcons', name: 'local-offer' },
  
  // Date & Time icons
  'calendar-today': { library: 'MaterialIcons', name: 'calendar-today' },
  'event': { library: 'MaterialIcons', name: 'event' },
  'today': { library: 'MaterialIcons', name: 'today' },
  'schedule': { library: 'MaterialIcons', name: 'schedule' },
  
  // Actions
  'refresh': { library: 'MaterialIcons', name: 'refresh' },
  'download': { library: 'MaterialIcons', name: 'download' },
  'share': { library: 'MaterialIcons', name: 'share' },
  'save': { library: 'MaterialIcons', name: 'save' },
  'edit': { library: 'MaterialIcons', name: 'edit' },
  'delete': { library: 'MaterialIcons', name: 'delete' },
  
  // Navigation
  'home': { library: 'MaterialIcons', name: 'home' },
  'dashboard': { library: 'MaterialIcons', name: 'dashboard' },
  'menu': { library: 'MaterialIcons', name: 'menu' },
  'arrow-back': { library: 'MaterialIcons', name: 'arrow-back' },
  'arrow-forward': { library: 'MaterialIcons', name: 'arrow-forward' },
  
  // Form & Input
  'note': { library: 'MaterialIcons', name: 'note' },
  'description': { library: 'MaterialIcons', name: 'description' },
  'search': { library: 'MaterialIcons', name: 'search' },
  'filter': { library: 'MaterialIcons', name: 'filter-list' },
  
  // Product Type Icons (Railway specific)
  'attach-file': { library: 'MaterialIcons', name: 'attach-file' },
  'layers': { library: 'MaterialIcons', name: 'layers' },
  'straighten': { library: 'MaterialIcons', name: 'straighten' },
  'electrical-services': { library: 'MaterialIcons', name: 'electrical-services' },
  'construction': { library: 'MaterialIcons', name: 'construction' },
  'crop-landscape': { library: 'MaterialIcons', name: 'crop-landscape' },
  
  // Alternative naming for common icons
  'qrcode': { library: 'MaterialIcons', name: 'qr-code' },
  'qr_code': { library: 'MaterialIcons', name: 'qr-code' },
  'calendar': { library: 'MaterialIcons', name: 'calendar-today' },
  'date': { library: 'MaterialIcons', name: 'calendar-today' },
  'notes': { library: 'MaterialIcons', name: 'note' },
  'user': { library: 'MaterialIcons', name: 'person' },
  'profile': { library: 'MaterialIcons', name: 'person' },
  
  // Railway & Transport
  'train': { library: 'MaterialIcons', name: 'train' },
  'directions-railway': { library: 'MaterialIcons', name: 'directions-railway' },
  'commute': { library: 'MaterialIcons', name: 'commute' },
  
  // Account & Auth
  'account': { library: 'MaterialIcons', name: 'account-circle' },
  'account-circle': { library: 'MaterialIcons', name: 'account-circle' },
  'eye': { library: 'MaterialIcons', name: 'visibility' },
  'eye-off': { library: 'MaterialIcons', name: 'visibility-off' },
  
  // Quality Assessment
  'texture': { library: 'MaterialIcons', name: 'texture' },
  'thumb-up': { library: 'MaterialIcons', name: 'thumb-up' },
  'thumb-down': { library: 'MaterialIcons', name: 'thumb-down' },
  'remove': { library: 'MaterialIcons', name: 'remove' },
  'receipt': { library: 'MaterialIcons', name: 'receipt' },
  'receipt-long': { library: 'MaterialIcons', name: 'receipt-long' },
  'local-shipping': { library: 'MaterialIcons', name: 'local-shipping' },
  'lightbulb-outline': { library: 'MaterialIcons', name: 'lightbulb-outline' },
  
  // View modes and layout
  'view-list': { library: 'MaterialIcons', name: 'view-list' },
  'view-module': { library: 'MaterialIcons', name: 'view-module' },
  'help': { library: 'MaterialIcons', name: 'help-outline' },
  'add': { library: 'MaterialIcons', name: 'add' },
  'pending': { library: 'MaterialIcons', name: 'schedule' },
  
  // Common missing icons
  'notifications': { library: 'MaterialIcons', name: 'notifications' },
  'notification': { library: 'MaterialIcons', name: 'notifications' },
  'label': { library: 'MaterialIcons', name: 'label' },
  'qr-code-scanner': { library: 'MaterialIcons', name: 'qr-code-scanner' },
  
  // Status & Quality
  'check-circle': { library: 'MaterialIcons', name: 'check-circle' },
  'error': { library: 'MaterialIcons', name: 'error' },
  'warning': { library: 'MaterialIcons', name: 'warning' },
  'info': { library: 'MaterialIcons', name: 'info' },
  'verified': { library: 'MaterialIcons', name: 'verified' },
  
  // Charts & Analytics
  'bar-chart': { library: 'MaterialIcons', name: 'bar-chart' },
  'pie-chart': { library: 'MaterialIcons', name: 'pie-chart' },
  'trending-up': { library: 'MaterialIcons', name: 'trending-up' },
  'analytics': { library: 'MaterialIcons', name: 'analytics' },
  
  // Inventory & Business
  'inventory-2': { library: 'MaterialIcons', name: 'inventory-2' },
  'inventory': { library: 'MaterialIcons', name: 'inventory' },
  'warehouse': { library: 'MaterialIcons', name: 'warehouse' },
  'group': { library: 'MaterialIcons', name: 'group' },
  'done-all': { library: 'MaterialIcons', name: 'done-all' },
  'done': { library: 'MaterialIcons', name: 'done' },
  'star': { library: 'MaterialIcons', name: 'star' },
  'hourglass-empty': { library: 'MaterialIcons', name: 'hourglass-empty' },
  'fact-check': { library: 'MaterialIcons', name: 'fact-check' },
  'add-box': { library: 'MaterialIcons', name: 'add-box' },
  'add-task': { library: 'MaterialIcons', name: 'add-task' },
  'sync': { library: 'MaterialIcons', name: 'sync' },
  'restore': { library: 'MaterialIcons', name: 'restore' },
  'attach-money': { library: 'MaterialIcons', name: 'attach-money' },
  'calculate': { library: 'MaterialIcons', name: 'calculate' },
  
  // Location & GPS
  'location-on': { library: 'MaterialIcons', name: 'location-on' },
  'gps-fixed': { library: 'MaterialIcons', name: 'gps-fixed' },
  'my-location': { library: 'MaterialIcons', name: 'my-location' },
  
  // Settings & Tools
  'settings': { library: 'MaterialIcons', name: 'settings' },
  'build': { library: 'MaterialIcons', name: 'build' },
  'engineering': { library: 'MaterialIcons', name: 'engineering' },
  'handyman': { library: 'MaterialIcons', name: 'handyman' },
  'history': { library: 'MaterialIcons', name: 'history' },
  'star-rate': { library: 'MaterialIcons', name: 'star-rate' },
  
  // Security & Safety
  'security': { library: 'MaterialIcons', name: 'security' },
  'shield': { library: 'MaterialIcons', name: 'shield' },
  'lock': { library: 'MaterialIcons', name: 'lock' },
  'visibility': { library: 'MaterialIcons', name: 'visibility' },
  'visibility-off': { library: 'MaterialIcons', name: 'visibility-off' },
  
  // Recycling & Environment
  'recycling': { library: 'MaterialIcons', name: 'recycling' },
  'eco': { library: 'MaterialIcons', name: 'eco' },
  'nature': { library: 'MaterialIcons', name: 'nature' },
  
  // Network & Connectivity
  'wifi': { library: 'MaterialIcons', name: 'wifi' },
  'bluetooth': { library: 'MaterialIcons', name: 'bluetooth' },
  'signal-cellular-4-bar': { library: 'MaterialIcons', name: 'signal-cellular-4-bar' },
  
  // Fallback icons for common cases
  'default': { library: 'MaterialIcons', name: 'help-outline' },
  'missing': { library: 'MaterialIcons', name: 'help-outline' },
};

// Component libraries mapping
const ICON_COMPONENTS = {
  MaterialIcons,
  MaterialCommunityIcons,
  Ionicons,
  FontAwesome,
};

const UniversalIcon = ({ 
  name, 
  size = 24, 
  color = '#000', 
  style = {},
  fallback = 'default',
  ...props 
}) => {
  // Get icon mapping
  let iconMapping = ICON_MAPPINGS[name];
  
  // If icon not found, try common alternatives
  if (!iconMapping) {
    // Common icon name variations
    const alternatives = {
      'qr-code': 'qr-code',
      'qrcode': 'qr-code',
      'scan': 'qr-code-scanner',
      'scanner': 'qr-code-scanner',
      'business': 'business',
      'company': 'business',
      'warehouse': 'warehouse',
      'depot': 'warehouse',
      'storage': 'warehouse',
      'pending': 'schedule',
      'waiting': 'schedule',
      'notifications': 'notifications',
      'notification': 'notifications',
      'alerts': 'notifications',
    };
    
    iconMapping = ICON_MAPPINGS[alternatives[name]] || ICON_MAPPINGS[fallback] || ICON_MAPPINGS['default'];
  }
  
  // Get the appropriate icon component
  const IconComponent = ICON_COMPONENTS[iconMapping.library];
  
  if (!IconComponent) {
    // Return a placeholder view if no icon component found
    return (
      <View 
        style={[
          {
            width: size,
            height: size,
            backgroundColor: color,
            opacity: 0.3,
            borderRadius: size / 2,
          },
          style
        ]} 
        {...props}
      />
    );
  }

  return (
    <IconComponent
      name={iconMapping.name}
      size={size}
      color={color}
      style={style}
      {...props}
    />
  );
};

export default UniversalIcon;

// Export the mapping for direct use
export { ICON_MAPPINGS, ICON_COMPONENTS };

// Helper function to check if icon exists
export const hasIcon = (iconName) => {
  return iconName in ICON_MAPPINGS;
};

// Helper function to get icon info
export const getIconInfo = (iconName) => {
  return ICON_MAPPINGS[iconName] || ICON_MAPPINGS['default'];
};