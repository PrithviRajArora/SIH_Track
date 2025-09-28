# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Development Commands

### Quick Start
```bash
# Install dependencies
npm install

# Start development server
npx expo start

# Development with specific platform
npx expo start --ios      # iOS simulator (macOS only)
npx expo start --android  # Android emulator  
npx expo start --web      # Web browser (for testing)
```

### Platform-Specific Development
```bash
# Run on iOS (requires macOS and Xcode)
npx expo run:ios

# Run on Android (requires Android Studio setup)
npx expo run:android

# Interactive development commands (from expo start interface):
# Press 'i' - Open iOS Simulator
# Press 'a' - Open Android Emulator  
# Press 'w' - Open in web browser
# Press 'r' - Reload app
# Press 'd' - Open developer menu
```

### Build Commands
```bash
# Production builds
npx expo build:ios     # iOS build
npx expo build:android # Android build

# Check Expo configuration
npx expo doctor
```

## Architecture Overview

### Core Technologies
- **React Native** with Expo SDK 54 - Cross-platform mobile development
- **React Navigation** v6 - Stack and bottom tab navigation
- **React Native Paper** - Material Design UI components
- **Context API** - Global state management (Auth + Theme)
- **AsyncStorage** - Local data persistence and offline support

### Project Structure
```
RailwayQRApp/
├── App.js                    # Main entry point with providers
├── src/
│   ├── config/theme.js       # Railway design system & colors
│   ├── contexts/             # React Context providers
│   │   ├── AuthContext.js    # Authentication & role management
│   │   └── ThemeContext.js   # Theme & localization
│   ├── navigation/           # Navigation configuration
│   │   ├── AppNavigator.js   # Main navigator with auth flow
│   │   ├── MainTabNavigator.js # Role-based bottom tabs
│   │   └── DepotStackNavigator.js # Depot workflow screens
│   ├── screens/              # Screen components organized by role
│   │   ├── Auth/            # Login screens
│   │   ├── Common/          # Shared screens (Dashboard, Profile)
│   │   ├── Vendor/          # Phase 1: Fully implemented
│   │   ├── Trackman/        # Phase 2-4: Track installation & inspection
│   │   ├── Engineer/        # Phase 3: Field operations
│   │   ├── Authority/       # Management & analytics
│   │   ├── Recycler/        # Phase 6: Sustainability tracking
│   │   └── Depot/           # Phase 2: QA workflow screens
│   ├── components/common/   # Reusable UI components
│   ├── i18n/               # Internationalization (English/Hindi)
│   └── utils/              # Utility functions
```

### Authentication & Role System
The app supports 6 user roles with different permissions and screen access:

- **Vendor**: QR generation, batch management, quality control
- **Trackman**: Component inspection, condition rating, field scanning, track installation  
- **Field Engineer**: Installation tracking, GPS coordinates, safety compliance
- **Railway Authority**: Vendor management, analytics, full admin access
- **Recycling Partner**: End-of-life processing, sustainability tracking
- **Depot Manager**: Reception, QA workflows, inventory management

**Demo Mode**: Use any credentials with any role for testing - authentication accepts all inputs in demo mode.

### Navigation Architecture
- **Bottom Tab Navigation**: Role-specific tabs based on user permissions
- **Stack Navigation**: Within each tab for screen hierarchies
- **Auth Flow**: Automatic session management with 8-hour expiry
- **Deep Linking**: Structured for future phase implementations

### Design System
Located in `src/config/theme.js`:
- **Railway Colors**: Orange (#FF6B35) primary, Blue (#1E3C72) secondary
- **Indian Railways Branding**: Train icons, gradients, official color scheme
- **Consistent Spacing**: 4px base unit system (xs, sm, md, lg, xl, xxl)
- **Typography**: Hierarchical text styles with Railway theme
- **Shadows**: Elevation system for Material Design depth

## Development Workflow

### Phase Implementation Status
- **✅ Phase 1 Complete**: Vendor Portal with fully functional QR Generator
- **🚧 Phase 2-6**: Screen placeholders ready for implementation

### QR Generator Implementation (Phase 1)
The core QR generation functionality is fully implemented in `src/screens/Vendor/QRGeneratorScreen.js`:
- Auto-generating alphanumeric component IDs
- Product type selection for railway components  
- Form validation with real-time feedback
- QR code generation with React Native QR Code SVG
- Download/share/print simulation functionality

### Key Components to Understand
1. **AuthContext.js** - Manages user sessions, roles, and permissions
2. **MainTabNavigator.js** - Dynamically renders tabs based on user role
3. **theme.js** - Centralized design system and Railway branding
4. **QRGeneratorScreen.js** - Fully implemented QR generation workflow

### Adding New Features
1. **New Screens**: Place in appropriate role directory under `src/screens/`
2. **Navigation**: Add routes to respective stack navigator
3. **Permissions**: Use `hasModuleAccess()` and `hasPermission()` from AuthContext
4. **Styling**: Import and use values from `src/config/theme.js`
5. **Icons**: Use `UniversalIcon` component for consistent iconography

### State Management Patterns
- **Global State**: Use React Context (Auth, Theme)
- **Local State**: useState for component-level state
- **Persistence**: AsyncStorage for offline data and user sessions
- **Demo Data**: Mock data patterns established for all roles

### Offline Support Architecture
- AsyncStorage integration for session persistence
- Offline indicators in UI components
- Data sync patterns prepared for future implementation
- Connection status management in contexts

## Testing & Demo Features

### Demo Mode Testing
- Login with any credentials and any role
- All navigation paths functional with placeholder screens
- QR Generator fully working with form validation
- Role-based dashboard metrics and UI elements

### Mock Data Patterns
- Realistic railway component types and IDs
- Role-specific dashboard metrics and KPIs  
- Batch management simulations
- Recent activity feeds with timestamps

## Common Development Tasks

### Adding New User Role
1. Update `USER_ROLES` in `AuthContext.js`
2. Create screen directory under `src/screens/`  
3. Add stack navigator in `MainTabNavigator.js`
4. Update tab configuration in `getTabsForRole()`

### Implementing Camera Features (Phase 2)
- `expo-camera` and `expo-barcode-scanner` already included
- QR Scanner screens created in Trackman and Depot modules
- Permission handling patterns established

### Adding GPS Functionality (Phase 3) 
- `expo-location` dependency already installed
- GPS coordinate screens ready in Engineer module
- Location permission patterns prepared

### Styling Guidelines
- Use `colors`, `spacing`, `typography` from theme.js
- Apply Railway branding with gradients and official colors
- Follow Material Design elevation with shadow system
- Maintain consistent padding/margin with spacing scale

### Internationalization
- Framework ready in `src/i18n/index.js`  
- English/Hindi support structure in place
- Use `useTranslation()` hook in components
- Translation keys follow hierarchical pattern

## Platform-Specific Notes

### iOS Development (macOS only)
- Xcode and iOS Simulator required
- Test on multiple device sizes with simulator
- Handle safe area insets with `react-native-safe-area-context`

### Android Development  
- Android Studio and emulator setup required
- Test adaptive icons and edge-to-edge display
- Handle Android-specific permissions for camera/location

### Production Considerations
- Enable Expo's new architecture (`"newArchEnabled": true`)
- Asset optimization for app store deployment
- Configure app signing for distribution builds
- Test offline functionality thoroughly before release

This railway QR management system is built for Smart India Hackathon demonstration with a solid foundation for production implementation across all planned phases.