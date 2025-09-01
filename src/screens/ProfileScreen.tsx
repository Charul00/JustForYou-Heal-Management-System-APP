import React from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';

interface ProfileScreenProps {
  onBack: () => void;
  onEditProfile: () => void;
  onVitals: () => void;
  onPrivacyPolicy: () => void;
  onSettings: () => void;
  onHelp: () => void;
  onLogout: () => void;
  userName?: string;
  phoneNumber?: string;
}

function ProfileScreen({
  onBack,
  onEditProfile,
  onVitals,
  onPrivacyPolicy,
  onSettings,
  onHelp,
  onLogout,
  userName = "Kate West",
  phoneNumber = "+91 1234567890",
}: ProfileScreenProps): React.JSX.Element {

  const menuItems = [
    {
      id: 1,
      title: 'Edit Profile',
      icon: '👤',
      backgroundColor: '#90EE90',
      onPress: onEditProfile,
    },
    {
      id: 2,
      title: 'Vitals',
      icon: '📊',
      backgroundColor: '#DEB887',
      onPress: onVitals,
    },
    {
      id: 3,
      title: 'Privacy Policy',
      icon: '🔒',
      backgroundColor: '#FFB6C1',
      onPress: onPrivacyPolicy,
    },
    {
      id: 4,
      title: 'Settings',
      icon: '⚙️',
      backgroundColor: '#B19CD9',
      onPress: onSettings,
    },
    {
      id: 5,
      title: 'Help',
      icon: '❓',
      backgroundColor: '#90EE90',
      onPress: onHelp,
    },
    {
      id: 6,
      title: 'Logout',
      icon: '📤',
      backgroundColor: '#DEB887',
      onPress: onLogout,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#6366f1"
      />
      
      {/* Header Section */}
      <View style={styles.headerSection}>
        {/* Navigation Header */}
        <View style={styles.navHeader}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Profile</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Profile Info */}
        <View style={styles.profileInfo}>
          <View style={styles.profileImageContainer}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80' }}
              style={styles.profileImage}
            />
            <View style={styles.editIconContainer}>
              <Text style={styles.editIcon}>✏️</Text>
            </View>
          </View>
          
          <Text style={styles.userName}>{userName}</Text>
          <Text style={styles.phoneNumber}>{phoneNumber}</Text>
        </View>
      </View>

      {/* Menu Items */}
      <ScrollView style={styles.menuContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.menuList}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              onPress={item.onPress}
            >
              <View style={styles.menuItemContent}>
                <View style={[styles.menuIcon, { backgroundColor: item.backgroundColor }]}>
                  <Text style={styles.iconText}>{item.icon}</Text>
                </View>
                <Text style={styles.menuTitle}>{item.title}</Text>
              </View>
              <Text style={styles.arrowIcon}>›</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  headerSection: {
    backgroundColor: '#6366f1',
    paddingBottom: 40,
  },
  navHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 24,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  placeholder: {
    width: 40,
  },
  profileInfo: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  profileImageContainer: {
    position: 'relative',
    marginBottom: 20,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: '#ffffff',
  },
  editIconContainer: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#6366f1',
  },
  editIcon: {
    fontSize: 14,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  phoneNumber: {
    fontSize: 16,
    color: '#ffffff',
    opacity: 0.9,
  },
  menuContainer: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  menuList: {
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 20,
    paddingHorizontal: 20,
    backgroundColor: '#ffffff',
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
  },
  iconText: {
    fontSize: 24,
    color: '#000',
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  arrowIcon: {
    fontSize: 24,
    color: '#666',
    fontWeight: 'bold',
  },
});

export default ProfileScreen;
