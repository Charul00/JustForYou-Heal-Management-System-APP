import React, { useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import UpdateVitalModal from '../components/UpdateVitalModal';

interface VitalsScreenProps {
  onBack: () => void;
  onUpdateVitals: () => void;
}

function VitalsScreen({
  onBack,
  onUpdateVitals,
}: VitalsScreenProps): React.JSX.Element {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedVital, setSelectedVital] = useState<any>(null);
  const [vitalsData, setVitalsData] = useState([
    {
      id: 1,
      title: 'Weight',
      value: '50',
      unit: 'kg',
      backgroundColor: '#90EE90',
      textColor: '#000',
      normalRange: 'Normal adult weight varies by height and build',
    },
    {
      id: 2,
      title: 'BMI',
      value: '22.0',
      unit: '',
      backgroundColor: '#DEB887',
      textColor: '#000',
      normalRange: 'Normal BMI is 18.5-24.9',
    },
    {
      id: 3,
      title: 'Pulse',
      value: '75',
      unit: 'bpm',
      backgroundColor: '#FFB6C1',
      textColor: '#000',
      normalRange: 'Normal adult resting pulse is 60-100 bpm',
    },
    {
      id: 4,
      title: 'BP',
      value: '134/86',
      unit: 'mmHg',
      backgroundColor: '#B19CD9',
      textColor: '#000',
      normalRange: 'Normal BP is less than 120/80 mmHg',
    },
    {
      id: 5,
      title: 'Sugar Fast',
      value: '75',
      unit: 'mg/dl',
      backgroundColor: '#90EE90',
      textColor: '#000',
      normalRange: 'Normal fasting glucose is 70-100 mg/dl',
    },
    {
      id: 6,
      title: 'Sugar 2',
      value: '98',
      unit: 'mg/dl',
      backgroundColor: '#DEB887',
      textColor: '#000',
      normalRange: 'Normal 2-hour glucose is less than 140 mg/dl',
    },
  ]);

  const handleVitalCardPress = (vital: any) => {
    setSelectedVital(vital);
    setModalVisible(true);
  };

  const handleSaveVital = (newValue: string) => {
    if (selectedVital) {
      setVitalsData(prevData =>
        prevData.map(vital =>
          vital.id === selectedVital.id
            ? { ...vital, value: newValue }
            : vital
        )
      );
    }
  };

  const handleUpdateAllVitals = () => {
    // You can implement logic to show a list of all vitals or other functionality
    onUpdateVitals();
  };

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
        <Text style={styles.headerTitle}>Vitals</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Vitals Grid */}
        <View style={styles.vitalsContainer}>
          <View style={styles.vitalsGrid}>
            {vitalsData.map((vital) => (
              <TouchableOpacity 
                key={vital.id} 
                style={[styles.vitalCard, { backgroundColor: vital.backgroundColor }]}
                onPress={() => handleVitalCardPress(vital)}
              >
                <Text style={[styles.vitalTitle, { color: vital.textColor }]}>{vital.title}</Text>
                <View style={styles.vitalValueContainer}>
                  <Text style={[styles.vitalValue, { color: vital.textColor }]}>{vital.value}</Text>
                  {vital.unit ? <Text style={[styles.vitalUnit, { color: vital.textColor }]}> {vital.unit}</Text> : null}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Update Button */}
        <View style={styles.updateSection}>
          <TouchableOpacity style={styles.updateButton} onPress={handleUpdateAllVitals}>
            <Text style={styles.updateButtonText}>UPDATE VITALS</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Update Vital Modal */}
      {selectedVital && (
        <UpdateVitalModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          onSave={handleSaveVital}
          vitalType={{
            title: selectedVital.title,
            unit: selectedVital.unit,
            currentValue: selectedVital.value,
            normalRange: selectedVital.normalRange,
          }}
        />
      )}

      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>💬</Text>
          <Text style={styles.navText}>Chat</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.navItem, styles.activeNavItem]}>
          <Text style={styles.navIcon}>📋</Text>
          <Text style={[styles.navText, styles.activeNavText]}>Records</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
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
  scrollView: {
    flex: 1,
  },
  vitalsContainer: {
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 20,
  },
  vitalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
    justifyContent: 'space-between',
  },
  vitalCard: {
    width: '47%',
    minHeight: 120,
    borderRadius: 20,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    marginBottom: 15,
  },
  vitalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  vitalValueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  vitalValue: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  vitalUnit: {
    fontSize: 16,
    fontWeight: '600',
  },
  updateSection: {
    paddingHorizontal: 20,
    paddingVertical: 30,
    paddingBottom: 100,
  },
  updateButton: {
    backgroundColor: '#6366f1',
    borderRadius: 25,
    paddingVertical: 18,
    paddingHorizontal: 40,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3.84,
    elevation: 5,
  },
  updateButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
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

export default VitalsScreen;
