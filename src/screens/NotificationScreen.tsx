import React, { useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';

interface Notification {
  id: number;
  type: string;
  title: string;
  description: string;
  time: string;
  icon: string;
  date: 'today' | 'yesterday';
}

interface NotificationScreenProps {
  onBack: () => void;
  onHome: () => void;
  onChat: () => void;
  onRecords: () => void;
  onProfile: () => void;
}

function NotificationScreen({
  onBack,
  onHome,
  onChat,
  onRecords,
  onProfile,
}: NotificationScreenProps): React.JSX.Element {
  const [searchText, setSearchText] = useState('');
  const [activeTab, setActiveTab] = useState<'today' | 'yesterday'>('today');
  
  const notifications: Notification[] = [
    {
      id: 1,
      type: 'appointment',
      title: 'Scheduled Appointment',
      description: 'lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
      time: '2 M',
      icon: '📅',
      date: 'today',
    },
    {
      id: 2,
      type: 'appointment',
      title: 'Scheduled Appointment',
      description: 'lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
      time: '2 M',
      icon: '📅',
      date: 'today',
    },
    {
      id: 3,
      type: 'medical',
      title: 'Medical History Update',
      description: 'lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
      time: '2 M',
      icon: '📋',
      date: 'today',
    },
    {
      id: 4,
      type: 'appointment',
      title: 'Scheduled Appointment',
      description: 'lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
      time: '2 M',
      icon: '📅',
      date: 'yesterday',
    },
  ];

  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch = searchText === '' || 
      notification.title.toLowerCase().includes(searchText.toLowerCase()) ||
      notification.description.toLowerCase().includes(searchText.toLowerCase());
    return matchesSearch;
  });

  const todayNotifications = filteredNotifications.filter(n => n.date === 'today');
  const yesterdayNotifications = filteredNotifications.filter(n => n.date === 'yesterday');

  const renderNotification = (notification: Notification) => (
    <View key={notification.id} style={styles.notificationItem}>
      <View style={styles.notificationIcon}>
        <Text style={styles.iconText}>{notification.icon}</Text>
      </View>
      <View style={styles.notificationContent}>
        <Text style={styles.notificationTitle}>{notification.title}</Text>
        <Text style={styles.notificationDescription}>{notification.description}</Text>
      </View>
      <Text style={styles.notificationTime}>{notification.time}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#6366f1"
      />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notification</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Filter and Search Section */}
      <View style={styles.filterSection}>
        <View style={styles.tabContainer}>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'today' && styles.activeTab]}
            onPress={() => setActiveTab('today')}
          >
            <Text style={[styles.tabText, activeTab === 'today' && styles.activeTabText]}>Today</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
          <View style={styles.searchWrapper}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              value={searchText}
              onChangeText={setSearchText}
              placeholder="Search..."
              placeholderTextColor="#999"
            />
          </View>
          <TouchableOpacity style={styles.markAllButton}>
            <Text style={styles.markAllText}>Mark all</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Notifications List */}
      <ScrollView style={styles.notificationsContainer} showsVerticalScrollIndicator={false}>
        {/* Today Section */}
        {todayNotifications.length > 0 && (
          <View style={styles.section}>
            {todayNotifications.map(renderNotification)}
          </View>
        )}

        {/* Yesterday Section */}
        {yesterdayNotifications.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <TouchableOpacity style={styles.yesterdayTab}>
                <Text style={styles.yesterdayTabText}>Yesterday</Text>
              </TouchableOpacity>
            </View>
            {yesterdayNotifications.map(renderNotification)}
          </View>
        )}

        {/* Empty State */}
        {filteredNotifications.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No notifications found</Text>
          </View>
        )}
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity style={styles.navItem} onPress={onHome}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={styles.navText}>Home</Text>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#6366f1',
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
  filterSection: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  tabContainer: {
    marginBottom: 20,
  },
  tab: {
    backgroundColor: '#6366f1',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignSelf: 'flex-start',
  },
  activeTab: {
    backgroundColor: '#6366f1',
  },
  tabText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  activeTabText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  searchWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 10,
    color: '#666',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  markAllButton: {
    paddingVertical: 12,
  },
  markAllText: {
    color: '#6366f1',
    fontSize: 16,
    fontWeight: '600',
  },
  notificationsContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  sectionHeader: {
    marginBottom: 15,
  },
  yesterdayTab: {
    backgroundColor: '#6366f1',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignSelf: 'flex-start',
  },
  yesterdayTabText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 20,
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
  notificationIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#e0e7ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  iconText: {
    fontSize: 24,
  },
  notificationContent: {
    flex: 1,
    marginRight: 10,
  },
  notificationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  notificationDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  notificationTime: {
    fontSize: 14,
    color: '#999',
    fontWeight: '500',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#666',
  },
  bottomNavigation: {
    flexDirection: 'row',
    backgroundColor: '#6366f1',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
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
});

export default NotificationScreen;
