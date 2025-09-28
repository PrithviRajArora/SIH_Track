import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { colors } from '../config/theme';

// Depot Screens - Phase 2
import DepotDashboardScreen from '../screens/Depot/DepotDashboardScreen';
import QRScannerScreen from '../screens/Depot/QRScannerScreen';
import ReceiptVerificationScreen from '../screens/Depot/ReceiptVerificationScreen';
import QualityAssessmentScreen from '../screens/Depot/QualityAssessmentScreen';
import InventoryGridScreen from '../screens/Depot/InventoryGridScreen';
import PhotoDocumentationScreen from '../screens/Depot/PhotoDocumentationScreen';
import LocationAssignmentScreen from '../screens/Depot/LocationAssignmentScreen';
import QualityReportsScreen from '../screens/Depot/QualityReportsScreen';
import ProcessCompletionScreen from '../screens/Depot/ProcessCompletionScreen';
import RejectionWorkflowScreen from '../screens/Depot/RejectionWorkflowScreen';

const Stack = createStackNavigator();

const DepotStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false, // We're handling headers in individual screens
        gestureEnabled: true,
        cardStyleInterpolator: ({ current, layouts }) => {
          return {
            cardStyle: {
              transform: [
                {
                  translateX: current.progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [layouts.screen.width, 0],
                  }),
                },
              ],
            },
          };
        },
      }}
    >
      <Stack.Screen 
        name="DepotDashboard" 
        component={DepotDashboardScreen}
        options={{ title: 'Depot Dashboard' }}
      />
      <Stack.Screen 
        name="QRScanner" 
        component={QRScannerScreen}
        options={{ title: 'QR Scanner' }}
      />
      <Stack.Screen 
        name="ReceiptVerification" 
        component={ReceiptVerificationScreen}
        options={{ title: 'Receipt Verification' }}
      />
      <Stack.Screen 
        name="QualityAssessment" 
        component={QualityAssessmentScreen}
        options={{ title: 'Quality Assessment' }}
      />
      <Stack.Screen 
        name="InventoryGrid" 
        component={InventoryGridScreen}
        options={{ title: 'Inventory Management' }}
      />
      <Stack.Screen 
        name="PhotoDocumentation" 
        component={PhotoDocumentationScreen}
        options={{ title: 'Photo Documentation' }}
      />
      <Stack.Screen 
        name="LocationAssignment" 
        component={LocationAssignmentScreen}
        options={{ title: 'Location Assignment' }}
      />
      <Stack.Screen 
        name="QualityReports" 
        component={QualityReportsScreen}
        options={{ title: 'Quality Reports' }}
      />
      <Stack.Screen 
        name="ProcessCompletion" 
        component={ProcessCompletionScreen}
        options={{ title: 'Process Complete' }}
      />
      <Stack.Screen 
        name="RejectionWorkflow" 
        component={RejectionWorkflowScreen}
        options={{ title: 'Rejection Workflow' }}
      />
    </Stack.Navigator>
  );
};

export default DepotStackNavigator;