import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import UniversalIcon from '../components/common/UniversalIcon';

import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from '../i18n';
import { colors } from '../config/theme';

// Import screens
import DashboardScreen from '../screens/Common/DashboardScreen';
import ProfileScreen from '../screens/Common/ProfileScreen';

// Vendor screens
import QRGeneratorScreen from '../screens/Vendor/QRGeneratorScreen';
import BatchManagementScreen from '../screens/Vendor/BatchManagementScreen';
import QualityControlScreen from '../screens/Vendor/QualityControlScreen';

// Trackman screens
import TrackmanDashboardScreen from '../screens/Trackman/TrackmanDashboardScreen';
import QRScannerInstallationScreen from '../screens/Trackman/QRScannerInstallationScreen';
import QRScannerInspectionScreen from '../screens/Trackman/QRScannerInspectionScreen';
import InspectionHistoryScreen from '../screens/Trackman/InspectionHistoryScreen';
import ConditionRatingScreen from '../screens/Trackman/ConditionRatingScreen';

// Engineer screens
import InstallationTrackerScreen from '../screens/Engineer/InstallationTrackerScreen';
import GPSCoordinatesScreen from '../screens/Engineer/GPSCoordinatesScreen';
import SafetyComplianceScreen from '../screens/Engineer/SafetyComplianceScreen';

// Authority screens
import VendorManagementScreen from '../screens/Authority/VendorManagementScreen';
import DepotOperationsScreen from '../screens/Authority/DepotOperationsScreen';
import AnalyticsScreen from '../screens/Authority/AnalyticsScreen';

// Recycler screens
import RecyclingWorkflowScreen from '../screens/Recycler/RecyclingWorkflowScreen';
import MaterialRecoveryScreen from '../screens/Recycler/MaterialRecoveryScreen';
import CarbonCalculatorScreen from '../screens/Recycler/CarbonCalculatorScreen';

// Depot Stack (Phase 2)
import DepotStackNavigator from './DepotStackNavigator';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Stack navigators for each tab
const DashboardStack = () => {
  const { t, language } = useTranslation();
  return (
    <Stack.Navigator
      key={language} // Force re-render when language changes
      screenOptions={{
        headerStyle: { backgroundColor: colors.railwayBlue },
        headerTintColor: colors.white,
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen 
        name="DashboardMain" 
        component={DashboardScreen} 
        options={{ title: t('common.dashboard') }}
      />
      <Stack.Screen 
        name="Profile" 
        component={ProfileScreen} 
        options={{ title: t('common.profile') }}
      />
    </Stack.Navigator>
  );
};

// Vendor Stack
const VendorStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: colors.railwayBlue },
      headerTintColor: colors.white,
      headerTitleStyle: { fontWeight: 'bold' },
    }}
  >
    <Stack.Screen 
      name="QRGenerator" 
      component={QRGeneratorScreen} 
      options={{ title: 'QR Generator' }}
    />
    <Stack.Screen 
      name="BatchManagement" 
      component={BatchManagementScreen} 
      options={{ title: 'Batch Management' }}
    />
    <Stack.Screen 
      name="QualityControl" 
      component={QualityControlScreen} 
      options={{ title: 'Quality Control' }}
    />
  </Stack.Navigator>
);

// Trackman Stack
const TrackmanStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: colors.railwayBlue },
      headerTintColor: colors.white,
      headerTitleStyle: { fontWeight: 'bold' },
    }}
  >
    <Stack.Screen 
      name="TrackmanDashboard" 
      component={TrackmanDashboardScreen} 
      options={{ title: 'Trackman Dashboard' }}
    />
    <Stack.Screen 
      name="QRScannerInstallation" 
      component={QRScannerInstallationScreen} 
      options={{ headerShown: false }}
    />
    <Stack.Screen 
      name="QRScannerInspection" 
      component={QRScannerInspectionScreen} 
      options={{ headerShown: false }}
    />
    <Stack.Screen 
      name="InspectionHistory" 
      component={InspectionHistoryScreen} 
      options={{ title: 'Inspection History' }}
    />
    <Stack.Screen 
      name="ConditionRating" 
      component={ConditionRatingScreen} 
      options={{ title: 'Condition Rating' }}
    />
  </Stack.Navigator>
);

// Engineer Stack
const EngineerStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: colors.railwayBlue },
      headerTintColor: colors.white,
      headerTitleStyle: { fontWeight: 'bold' },
    }}
  >
    <Stack.Screen 
      name="InstallationTracker" 
      component={InstallationTrackerScreen} 
      options={{ title: 'Installation Tracker' }}
    />
    <Stack.Screen 
      name="GPSCoordinates" 
      component={GPSCoordinatesScreen} 
      options={{ title: 'GPS Coordinates' }}
    />
    <Stack.Screen 
      name="SafetyCompliance" 
      component={SafetyComplianceScreen} 
      options={{ title: 'Safety Compliance' }}
    />
  </Stack.Navigator>
);

// Authority Stack
const AuthorityStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: colors.railwayBlue },
      headerTintColor: colors.white,
      headerTitleStyle: { fontWeight: 'bold' },
    }}
  >
    <Stack.Screen 
      name="VendorManagement" 
      component={VendorManagementScreen} 
      options={{ title: 'Vendor Management' }}
    />
    <Stack.Screen 
      name="DepotOperations" 
      component={DepotOperationsScreen} 
      options={{ title: 'Depot Operations' }}
    />
    <Stack.Screen 
      name="Analytics" 
      component={AnalyticsScreen} 
      options={{ title: 'Analytics & KPIs' }}
    />
  </Stack.Navigator>
);

// Recycler Stack
const RecyclerStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: colors.railwayBlue },
      headerTintColor: colors.white,
      headerTitleStyle: { fontWeight: 'bold' },
    }}
  >
    <Stack.Screen 
      name="RecyclingWorkflow" 
      component={RecyclingWorkflowScreen} 
      options={{ title: 'Recycling Workflow' }}
    />
    <Stack.Screen 
      name="MaterialRecovery" 
      component={MaterialRecoveryScreen} 
      options={{ title: 'Material Recovery' }}
    />
    <Stack.Screen 
      name="CarbonCalculator" 
      component={CarbonCalculatorScreen} 
      options={{ title: 'Carbon Calculator' }}
    />
  </Stack.Navigator>
);

// Depot Stack (Phase 2) - For authorities and inspectors
const DepotStack = () => <DepotStackNavigator />;

const MainTabNavigator = () => {
  const { user } = useAuth();
  const { t, language } = useTranslation();

  const getTabsForRole = (role) => {
    const commonTabs = [
      {
        name: 'Dashboard',
        component: DashboardStack,
        icon: 'dashboard',
        label: t('common.dashboard'),
      },
    ];

    const roleTabs = {
      vendor: [
        ...commonTabs,
        {
          name: 'VendorTabs',
          component: VendorStack,
          icon: 'qr-code',
          label: t('dashboard.generateQR') + ' & Batches',
        },
      ],
      trackman: [
        ...commonTabs,
        {
          name: 'TrackmanTabs',
          component: TrackmanStack,
          icon: 'search',
          label: t('dashboard.trackwork', 'Track Work'),
        },
      ],
      engineer: [
        ...commonTabs,
        {
          name: 'EngineerTabs',
          component: EngineerStack,
          icon: 'build',
          label: t('dashboard.installation'),
        },
      ],
      authority: [
        ...commonTabs,
        {
          name: 'AuthorityTabs',
          component: AuthorityStack,
          icon: 'admin-panel-settings',
          label: t('dashboard.vendorMgmt', 'Management'),
        },
      ],
      recycler: [
        ...commonTabs,
        {
          name: 'RecyclerTabs',
          component: RecyclerStack,
          icon: 'recycling',
          label: t('recycler.materialRecovery', 'Recycling'),
        },
      ],
      depot: [
        {
          name: 'DepotTabs',
          component: DepotStack,
          icon: 'warehouse',
          label: t('depot.qa', 'Depot QA'),
        },
      ],
    };

    return roleTabs[role] || commonTabs;
  };

  const tabs = getTabsForRole(user?.role);

  return (
    <Tab.Navigator
      key={language} // Force re-render when language changes
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopWidth: 1,
          borderTopColor: colors.gray,
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarActiveTintColor: colors.railwayOrange,
        tabBarInactiveTintColor: colors.darkGray,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      }}
    >
      {tabs.map((tab) => (
        <Tab.Screen
          key={tab.name}
          name={tab.name}
          component={tab.component}
          options={{
            tabBarLabel: tab.label,
            tabBarIcon: ({ color, size }) => (
              <UniversalIcon name={tab.icon} size={size} color={color} />
            ),
          }}
        />
      ))}
      
      {/* Profile tab - common for all roles */}
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: t('common.profile'),
          tabBarIcon: ({ color, size }) => (
            <UniversalIcon name="person" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;