import React from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Linking,
} from 'react-native';

interface HomeScreenProps {
  userName?: string;
  emergencyContact?: string;
  onBooking: () => void;
  onTrack: () => void;
  onRefer: () => void;
  onSupport: () => void;
  onChat: () => void;
  onRecords: () => void;
  onProfile: () => void;
  onNotifications: () => void;
}

function HomeScreen({
  userName = "Kate West",
  emergencyContact = "+91 1234567890",
  onBooking,
  onTrack,
  onRefer,
  onSupport,
  onChat,
  onRecords,
  onProfile,
  onNotifications,
}: HomeScreenProps): React.JSX.Element {

  const handleEmergencyCall = () => {
    Linking.openURL(`tel:${emergencyContact}`);
  };

  const handleYouTube = () => {
    Linking.openURL('https://www.youtube.com');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#ffffff"
      />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.welcomeSection}>
            <Text style={styles.welcomeText}>Hi, Welcome Back</Text>
            <Text style={styles.userName}>{userName}</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton} onPress={onNotifications}>
            <View style={styles.notificationIcon}>
              <Text style={styles.bellIcon}>🔔</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Quick Actions Section */}
        <View style={styles.quickActionsContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          <View style={styles.actionsGrid}>
            {/* First Row */}
            <View style={styles.actionRow}>
              <TouchableOpacity style={[styles.actionCard, styles.bookingCard]} onPress={onBooking}>
                <View style={styles.actionIconContainer}>
                  <View style={[styles.actionIcon, styles.bookingIcon]}>
                    <Text style={styles.iconText}>📅</Text>
                  </View>
                </View>
                <Text style={styles.actionText}>Booking</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.actionCard, styles.trackCard]} onPress={onTrack}>
                <View style={styles.actionIconContainer}>
                  <View style={[styles.actionIcon, styles.trackIcon]}>
                    <Text style={styles.iconText}>📊</Text>
                  </View>
                </View>
                <Text style={styles.actionText}>Track</Text>
              </TouchableOpacity>
            </View>

            {/* Second Row */}
            <View style={styles.actionRow}>
              <TouchableOpacity style={[styles.actionCard, styles.referCard]} onPress={onRefer}>
                <View style={styles.actionIconContainer}>
                  <View style={[styles.actionIcon, styles.referIcon]}>
                    <Text style={styles.iconText}>👥</Text>
                  </View>
                </View>
                <Text style={styles.actionText}>Refer</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.actionCard, styles.supportCard]} onPress={onSupport}>
                <View style={styles.actionIconContainer}>
                  <View style={[styles.actionIcon, styles.supportIcon]}>
                    <Text style={styles.iconText}>❓</Text>
                  </View>
                </View>
                <Text style={styles.actionText}>Support</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Emergency Contact Section */}
        <View style={styles.emergencySection}>
          <Text style={styles.sectionTitle}>Emergency Contact</Text>
          
          <TouchableOpacity style={styles.emergencyCard} onPress={handleEmergencyCall}>
            <View style={styles.emergencyIcon}>
              <Text style={styles.phoneIcon}>📞</Text>
            </View>
            <Text style={styles.emergencyNumber}>{emergencyContact}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.youtubeCard} onPress={handleYouTube}>
            <View style={styles.youtubeIcon}>
              <Text style={styles.youtubeIconText}>▶️</Text>
            </View>
            <Text style={styles.youtubeText}>Utube</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity style={[styles.navItem, styles.activeNavItem]}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={[styles.navText, styles.activeNavText]}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={onChat}>
          <Text style={styles.navIcon}>💬</Text>
          <Text style={styles.navText}>Chat</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={onRecords}>
          <Text style={styles.navIcon}>📋</Text>
          <Text style={styles.navText}>Records</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={onProfile}>
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 20,
  },
  welcomeSection: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6366f1',
  },
  notificationButton: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 5,
  },
  notificationIcon: {
    width: 45,
    height: 45,
    backgroundColor: '#6366f1',
    borderRadius: 22.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bellIcon: {
    fontSize: 20,
    color: '#ffffff',
  },
  quickActionsContainer: {
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  actionsGrid: {
    gap: 15,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 15,
  },
  actionCard: {
    flex: 1,
    height: 120,
    borderRadius: 20,
    padding: 20,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  bookingCard: {
    backgroundColor: '#90EE90',
  },
  trackCard: {
    backgroundColor: '#DEB887',
  },
  referCard: {
    backgroundColor: '#FFB6C1',
  },
  supportCard: {
    backgroundColor: '#B19CD9',
  },
  actionIconContainer: {
    alignItems: 'flex-start',
  },
  actionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  bookingIcon: {
    backgroundColor: '#32CD32',
  },
  trackIcon: {
    backgroundColor: '#CD853F',
  },
  referIcon: {
    backgroundColor: '#DC143C',
  },
  supportIcon: {
    backgroundColor: '#6366f1',
  },
  iconText: {
    fontSize: 24,
    color: '#ffffff',
  },
  actionText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  emergencySection: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  emergencyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9ff',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#e0e7ff',
  },
  emergencyIcon: {
    width: 45,
    height: 45,
    backgroundColor: '#6366f1',
    borderRadius: 22.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  phoneIcon: {
    fontSize: 20,
    color: '#ffffff',
  },
  emergencyNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6366f1',
  },
  youtubeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff5f5',
    borderRadius: 15,
    padding: 20,
    borderWidth: 2,
    borderColor: '#fecaca',
  },
  youtubeIcon: {
    width: 45,
    height: 45,
    backgroundColor: '#dc2626',
    borderRadius: 22.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  youtubeIconText: {
    fontSize: 20,
    color: '#ffffff',
  },
  youtubeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#dc2626',
  },
  bottomNavigation: {
    flexDirection: 'row',
    backgroundColor: '#6366f1',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeNavItem: {
    opacity: 1,
  },
  navIcon: {
    fontSize: 24,
    color: '#ffffff',
    marginBottom: 4,
  },
  navText: {
    fontSize: 12,
    color: '#ffffff',
    opacity: 0.8,
  },
  activeNavText: {
    opacity: 1,
    fontWeight: 'bold',
  },
});

export default HomeScreen;
