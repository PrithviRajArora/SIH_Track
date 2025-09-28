import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

// User roles configuration
const USER_ROLES = {
  vendor: {
    name: 'Vendor',
    modules: ['qr-generator', 'batch-management', 'quality-control', 'reports'],
    permissions: ['create', 'read', 'update']
  },
  trackman: {
    name: 'Trackman',
    modules: ['qr-scanner-installation', 'qr-scanner-inspection', 'inspection-history', 'condition-rating', 'offline-sync'],
    permissions: ['read', 'update']
  },
  engineer: {
    name: 'Field Engineer',
    modules: ['installation-tracker', 'gps-coordinates', 'safety-compliance', 'crew-assignment'],
    permissions: ['create', 'read', 'update']
  },
  authority: {
    name: 'Railway Authority',
    modules: ['vendor-management', 'depot-operations', 'field-monitoring', 'analytics', 'sustainability'],
    permissions: ['create', 'read', 'update', 'delete', 'admin']
  },
  recycler: {
    name: 'Recycling Partner',
    modules: ['recycling-workflow', 'material-recovery', 'carbon-calculator', 'sustainability-metrics'],
    permissions: ['create', 'read', 'update']
  },
  depot: {
    name: 'Depot Manager',
    modules: ['depot-dashboard', 'qr-scanner', 'receipt-verification', 'quality-assessment', 'inventory-grid', 'material-rejection'],
    permissions: ['create', 'read', 'update', 'quality-control']
  }
};

// Auth reducer
const authReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload,
        isLoading: false,
        error: null
      };
    
    case 'LOGIN_FAILURE':
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        isLoading: false,
        error: action.payload
      };
    
    case 'LOGOUT':
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        isLoading: false,
        error: null
      };
    
    case 'UPDATE_USER':
      return {
        ...state,
        user: { ...state.user, ...action.payload }
      };
    
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        isLoading: false
      };
    
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null
      };
    
    default:
      return state;
  }
};

// Initial state
const initialState = {
  isAuthenticated: false,
  user: null,
  isLoading: true,
  error: null
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Check for existing session on app start
  useEffect(() => {
    checkAuthState();
  }, []);

  const checkAuthState = async () => {
    try {
      const userData = await AsyncStorage.getItem('user');
      if (userData) {
        const user = JSON.parse(userData);
        // Check if session is still valid (8 hours)
        const sessionExpiry = new Date(user.sessionExpiry);
        if (sessionExpiry > new Date()) {
          dispatch({ type: 'LOGIN_SUCCESS', payload: user });
        } else {
          await AsyncStorage.removeItem('user');
          dispatch({ type: 'SET_LOADING', payload: false });
        }
      } else {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    } catch (error) {
      console.error('Auth check error:', error);
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const login = async (credentials) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });

      // Validate credentials
      const { userId, password, userRole } = credentials;
      
      if (!userId || !password || !userRole) {
        throw new Error('All fields are required');
      }

      if (!USER_ROLES[userRole]) {
        throw new Error('Invalid user role');
      }

      // Simulate API call (in demo mode, accept any credentials)
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Create user object
      const user = {
        id: generateUserId(),
        userId,
        role: userRole,
        name: generateUserName(userId, userRole),
        permissions: USER_ROLES[userRole].permissions,
        modules: USER_ROLES[userRole].modules,
        loginTime: new Date().toISOString(),
        sessionExpiry: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString() // 8 hours
      };

      // Store user data
      await AsyncStorage.setItem('user', JSON.stringify(user));
      
      dispatch({ type: 'LOGIN_SUCCESS', payload: user });
      
      return { success: true };
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE', payload: error.message });
      return { success: false, error: error.message };
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('user');
      await AsyncStorage.removeItem('offlineData');
      dispatch({ type: 'LOGOUT' });
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const updateUser = async (updates) => {
    try {
      const updatedUser = { ...state.user, ...updates };
      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
      dispatch({ type: 'UPDATE_USER', payload: updates });
    } catch (error) {
      console.error('Update user error:', error);
    }
  };

  const refreshSession = async () => {
    if (state.user) {
      const updatedUser = {
        ...state.user,
        sessionExpiry: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString()
      };
      await updateUser(updatedUser);
    }
  };

  const hasPermission = (permission) => {
    if (!state.user) return false;
    return state.user.permissions.includes(permission) || 
           state.user.permissions.includes('admin');
  };

  const hasModuleAccess = (moduleName) => {
    if (!state.user) return false;
    return state.user.modules.includes(moduleName);
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value = {
    ...state,
    login,
    logout,
    updateUser,
    refreshSession,
    hasPermission,
    hasModuleAccess,
    clearError,
    userRoles: USER_ROLES
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Helper functions
const generateUserId = () => {
  return `USER_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

const generateUserName = (userId, role) => {
  const roleNames = {
    vendor: 'Vendor',
    trackman: 'Trackman',
    engineer: 'Field Engineer',
    authority: 'Railway Authority',
    recycler: 'Recycling Partner',
    depot: 'Depot Manager'
  };
  
  return `${titleCase(userId)} (${roleNames[role]})`;
};

const titleCase = (str) => {
  return str.replace(/\w\S*/g, (txt) => 
    txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
  );
};

// Hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};