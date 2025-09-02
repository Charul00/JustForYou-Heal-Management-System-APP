import React, {useState} from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import logoImage from './assets/logo.png';
import LoginScreen from './src/screens/LoginScreen';
import OTPVerificationScreen from './src/screens/OTPVerificationScreen';
import PhoneVerifiedScreen from './src/screens/PhoneVerifiedScreen';
import SignupScreen from './src/screens/SignupScreen';
import HomeScreen from './src/screens/HomeScreen';
import AppointmentScreen from './src/screens/AppointmentScreen';
import SupportRequestScreen from './src/screens/SupportRequestScreen';
import ReferScreen from './src/screens/ReferScreen';
import VitalsScreen from './src/screens/VitalsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import EditProfileScreen from './src/screens/EditProfileScreen';
import ChatScreen from './src/screens/ChatScreen';
import NotificationScreen from './src/screens/NotificationScreen';

const {width, height} = Dimensions.get('window');

function App(): React.JSX.Element {
  const [currentScreen, setCurrentScreen] = useState<'home' | 'login' | 'otp' | 'verified' | 'signup' | 'dashboard' | 'appointment' | 'support' | 'refer' | 'vitals' | 'profile' | 'editProfile' | 'chat' | 'notifications'>('home');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [userData, setUserData] = useState<any>(null);

  if (currentScreen === 'login') {
    return (
      <LoginScreen
        onBack={() => setCurrentScreen('home')}
        onCreateAccount={() => setCurrentScreen('signup')}
        onLoginPress={(phone) => {
          setPhoneNumber(phone);
          setCurrentScreen('otp');
        }}
      />
    );
  }

  if (currentScreen === 'signup') {
    return (
      <SignupScreen
        onBack={() => setCurrentScreen('home')}
        onSignIn={() => setCurrentScreen('login')}
        onCreateAccount={(userSignupData) => {
          console.log('User data:', userSignupData);
          setUserData(userSignupData);
          // Here you would typically send the data to your API
          // For now, just navigate to the OTP screen with the phone number
          setPhoneNumber(userSignupData.phoneNumber);
          setCurrentScreen('otp');
        }}
      />
    );
  }

  if (currentScreen === 'dashboard') {
    return (
      <HomeScreen
        userName={userData?.fullName || "Kate West"}
        emergencyContact={userData?.emergencyContact || "+91 1234567890"}
        onBooking={() => setCurrentScreen('appointment')}
        onTrack={() => setCurrentScreen('vitals')}
        onRefer={() => setCurrentScreen('refer')}
        onSupport={() => setCurrentScreen('support')}
        onChat={() => setCurrentScreen('chat')}
        onRecords={() => console.log('Records pressed')}
        onProfile={() => setCurrentScreen('profile')}
        onNotifications={() => setCurrentScreen('notifications')}
      />
    );
  }

  if (currentScreen === 'appointment') {
    return (
      <AppointmentScreen
        onBack={() => setCurrentScreen('dashboard')}
        onHome={() => setCurrentScreen('dashboard')}
        onChat={() => setCurrentScreen('chat')}
        onRecords={() => console.log('Records pressed')}
        onProfile={() => setCurrentScreen('profile')}
      />
    );
  }

  if (currentScreen === 'support') {
    return (
      <SupportRequestScreen
        onBack={() => setCurrentScreen('dashboard')}
        onHome={() => setCurrentScreen('dashboard')}
        onChat={() => setCurrentScreen('chat')}
        onRecords={() => console.log('Records pressed')}
        onProfile={() => setCurrentScreen('profile')}
      />
    );
  }

  if (currentScreen === 'refer') {
    return (
      <ReferScreen
        onBack={() => setCurrentScreen('dashboard')}
        onHome={() => setCurrentScreen('dashboard')}
        onChat={() => setCurrentScreen('chat')}
        onRecords={() => console.log('Records pressed')}
        onProfile={() => setCurrentScreen('profile')}
      />
    );
  }

  if (currentScreen === 'vitals') {
    return (
      <VitalsScreen
        onBack={() => setCurrentScreen('dashboard')}
        onUpdateVitals={() => console.log('Update vitals pressed')}
      />
    );
  }

  if (currentScreen === 'profile') {
    return (
      <ProfileScreen
        onBack={() => setCurrentScreen('dashboard')}
        onEditProfile={() => setCurrentScreen('editProfile')}
        onVitals={() => setCurrentScreen('vitals')}
        onPrivacyPolicy={() => console.log('Privacy policy pressed')}
        onSettings={() => console.log('Settings pressed')}
        onHelp={() => console.log('Help pressed')}
        onLogout={() => setCurrentScreen('home')}
        userName={userData?.fullName || "Kate West"}
        phoneNumber={userData?.phoneNumber || "+91 1234567890"}
      />
    );
  }

  if (currentScreen === 'editProfile') {
    return (
      <EditProfileScreen
        onBack={() => setCurrentScreen('profile')}
        onUpdateProfile={(updatedData) => {
          setUserData(updatedData);
          console.log('Profile updated:', updatedData);
          setCurrentScreen('profile');
        }}
        userData={userData}
      />
    );
  }

  if (currentScreen === 'chat') {
    return (
      <ChatScreen
        onBack={() => setCurrentScreen('dashboard')}
        onHome={() => setCurrentScreen('dashboard')}
        onRecords={() => console.log('Records pressed')}
        onProfile={() => setCurrentScreen('profile')}
      />
    );
  }

  if (currentScreen === 'notifications') {
    return (
      <NotificationScreen
        onBack={() => setCurrentScreen('dashboard')}
        onHome={() => setCurrentScreen('dashboard')}
        onChat={() => setCurrentScreen('chat')}
        onRecords={() => console.log('Records pressed')}
        onProfile={() => setCurrentScreen('profile')}
      />
    );
  }

  if (currentScreen === 'otp') {
    return (
      <OTPVerificationScreen
        onBack={() => setCurrentScreen('login')}
        phoneNumber={phoneNumber}
        onVerifySuccess={() => setCurrentScreen('verified')}
      />
    );
  }

  if (currentScreen === 'verified') {
    return (
      <PhoneVerifiedScreen
        onBack={() => setCurrentScreen('otp')}
        onRedirect={() => {
          // Navigate to dashboard after verification
          setCurrentScreen('dashboard');
          console.log('Redirecting to dashboard...');
        }}
      />
    );
  }

  // Home Screen
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#ffffff"
      />
      <View style={styles.body}>
        {/* Logo Section */}
        <View style={styles.logoContainer}>
          <Image 
            source={logoImage} 
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>

        {/* Buttons Section */}
        <View style={styles.buttonsContainer}>
          {/* Login Button */}
          <TouchableOpacity 
            style={styles.loginButton}
            onPress={() => setCurrentScreen('login')}
          >
            <Text style={styles.loginButtonText}>LOG IN</Text>
          </TouchableOpacity>

          {/* Sign Up Button */}
          <TouchableOpacity 
            style={styles.signupButton}
            onPress={() => setCurrentScreen('signup')}
          >
            <Text style={styles.signupButtonText}>SIGN UP</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    minHeight: height, // Ensure full screen height
  },
  body: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: height * 0.15,
  },
  logoImage: {
    width: 532,
    height: 532,
    marginBottom: 20,
  },
  buttonsContainer: {
    width: '100%',
    paddingHorizontal: 20,
  },
  loginButton: {
    width: '100%',
    height: 50,
    backgroundColor: '#6366f1',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#6366f1',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  loginButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  signupButton: {
    width: '100%',
    height: 50,
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#6366f1',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  signupButtonText: {
    color: '#6366f1',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

export default App;
