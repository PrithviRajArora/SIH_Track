# Railway QR Management System - React Native

A comprehensive mobile application for managing QR codes throughout the railway component lifecycle, from manufacturing to recycling.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (macOS) or Android Studio (Windows/macOS/Linux)
- Expo Go app on your physical device (optional)

### Installation

1. **Clone and install dependencies:**
```bash
cd RailwayQRApp
npm install
```

2. **Start the development server:**
```bash
npx expo start
```

3. **Run on device/simulator:**
- iOS: Press `i` to open iOS Simulator
- Android: Press `a` to open Android Emulator
- Physical Device: Scan QR code with Expo Go app

## 🎯 Features

### ✅ Implemented Features

#### **Authentication System**
- Role-based login (Vendor, Inspector, Engineer, Authority, Recycler)
- Session management with automatic expiry
- Demo mode for testing all roles

#### **Dashboard & Navigation**
- Role-specific dashboards with relevant metrics
- Bottom tab navigation based on user permissions
- Quick action buttons for common tasks
- Recent activity tracking

#### **Phase 1: Vendor Portal (Fully Implemented)**
- **QR Code Generator**: Interactive form with validation
- **Auto-generation**: Batch IDs and expiry date calculations
- **Form Validation**: Real-time validation with user feedback
- **QR Preview**: Mock QR code display with download/share actions
- **Product Types**: Support for all railway component types

#### **Core Features**
- Railway-themed UI with Indian Railways branding
- Responsive design optimized for mobile devices
- Multi-language support framework (English/Hindi)
- Offline-capable architecture
- Comprehensive error handling

### 🚧 Coming Soon (Placeholder Screens Ready)

#### **Phase 2: Depot Reception & QA**
- QR Scanner with camera integration
- Receipt verification and quality assessment
- Photo documentation and inventory management

#### **Phase 3: Field Installation**
- GPS coordinate capture and mapping
- Installation checklists and crew management
- Safety compliance tracking

#### **Phase 4: Inspection & Monitoring**
- Mobile QR scanner for field use
- Condition rating system (1-10 scale)
- Offline data synchronization

#### **Phase 5: Analytics & Reporting**
- Real-time KPI dashboard
- Vendor performance analytics
- Predictive maintenance insights

#### **Phase 6: Recycling & Sustainability**
- End-of-life workflow management
- Carbon footprint calculator
- Material recovery tracking

## 🏗️ Architecture

### Project Structure
```
RailwayQRApp/
├── src/
│   ├── components/          # Reusable UI components
│   ├── screens/            # Screen components
│   │   ├── Auth/           # Authentication screens
│   │   ├── Common/         # Shared screens (Dashboard, Profile)
│   │   ├── Vendor/         # ✅ Vendor-specific screens
│   │   ├── Inspector/      # 🔄 Inspector screens (placeholders)
│   │   ├── Engineer/       # 🔄 Engineer screens (placeholders)
│   │   ├── Authority/      # 🔄 Authority screens (placeholders)
│   │   └── Recycler/       # 🔄 Recycler screens (placeholders)
│   ├── navigation/         # Navigation configuration
│   ├── contexts/           # React Context providers
│   ├── config/            # App configuration and theme
│   ├── utils/             # Utility functions
│   └── services/          # API and data services
├── assets/                # Images and static assets
└── App.js                # Main app component
```

### Key Technologies
- **React Native** with Expo
- **React Navigation** v6
- **React Native Paper** for UI components
- **AsyncStorage** for local data persistence
- **Context API** for state management
- **Linear Gradient** for Railway-themed UI

## 🎨 Design System

### Colors
- **Railway Orange**: `#FF6B35` (Primary actions)
- **Railway Blue**: `#1E3C72` (Headers, navigation)
- **Railway Dark Blue**: `#0F2147` (Gradients)
- **Success**: `#28A745`
- **Warning**: `#FFC107`
- **Error**: `#DC3545`

### Typography
- **Headers**: Bold weights with Railway blue
- **Body**: Standard weights with good contrast
- **Captions**: Secondary colors for meta information

### Components
- **Cards**: Elevated surfaces with shadows
- **Buttons**: Railway orange primary, outlined secondary
- **Forms**: Outlined inputs with Railway icons

## 👤 User Roles & Access

### Vendor
- **Screens**: Dashboard, QR Generator, Batch Management, Quality Control
- **Permissions**: Create, Read, Update
- **Features**: QR generation, batch tracking, quality monitoring

### Inspector
- **Screens**: Dashboard, QR Scanner, Inspection History, Condition Rating
- **Permissions**: Read, Update
- **Features**: Component inspection, condition assessment, offline sync

### Field Engineer
- **Screens**: Dashboard, Installation Tracker, GPS Coordinates, Safety Compliance
- **Permissions**: Create, Read, Update
- **Features**: Installation management, location tracking, safety checks

### Railway Authority
- **Screens**: Dashboard, Vendor Management, Depot Operations, Analytics
- **Permissions**: Full admin access
- **Features**: System oversight, vendor management, analytics

### Recycling Partner
- **Screens**: Dashboard, Recycling Workflow, Material Recovery, Carbon Calculator
- **Permissions**: Create, Read, Update
- **Features**: End-of-life processing, sustainability tracking

## 📱 App Features

### Authentication
- Demo mode: Use any credentials to login
- Role selection determines available features
- Session persistence with automatic expiry
- Secure logout with confirmation

### Navigation
- Bottom tab navigation based on user role
- Stack navigation within each tab
- Railway-themed icons and colors
- Smooth transitions and animations

### Offline Support
- Local data storage with AsyncStorage
- Offline indicators and sync status
- Data persistence across app sessions

## 🚀 Development

### Running the App

1. **Start Metro bundler:**
```bash
npx expo start
```

2. **Platform-specific commands:**
```bash
# iOS (macOS only)
npx expo run:ios

# Android
npx expo run:android

# Web (for testing)
npx expo start --web
```

### Building for Production

```bash
# Build for iOS
npx expo build:ios

# Build for Android
npx expo build:android
```

## 🧪 Testing

The app includes demo data and mock functionality for testing:

- **Login**: Use any credentials with any role
- **QR Generation**: Fully functional form with validation
- **Navigation**: All screens accessible with role-based filtering
- **Offline Mode**: Simulated offline/online status

## 📦 Dependencies

### Core Dependencies
- `expo` - Development platform
- `react-navigation` - Navigation library
- `react-native-paper` - UI component library
- `react-native-vector-icons` - Icon library
- `@react-native-async-storage/async-storage` - Local storage

### Development Dependencies
- `@expo/cli` - Expo command line tools
- Standard Expo development dependencies

## 🎯 Current Status

**Phase 1 Complete**: Vendor & Manufacturing Portal fully functional with:
- ✅ QR Code Generator with full validation
- ✅ Role-based authentication and navigation
- ✅ Railway-themed responsive design
- ✅ Demo data and mock interactions
- ✅ All screen placeholders ready for development

**Ready for Phase 2**: All infrastructure in place for implementing remaining features.

## 🔮 Next Steps

1. **Phase 2**: Implement QR scanner with camera integration
2. **Phase 3**: Add GPS functionality and mapping
3. **Phase 4**: Build offline-capable inspection tools
4. **Phase 5**: Create analytics dashboard with charts
5. **Phase 6**: Implement sustainability tracking

## 📄 License

This is a demonstration application for the Smart India Hackathon. All rights reserved.

---

**Indian Railways QR Management System v1.0**  
*Digital Railway Component Lifecycle Management*