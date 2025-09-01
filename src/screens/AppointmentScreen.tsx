import React, { useMemo, useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  FlatList,
} from 'react-native';

type DropdownOption = {
  label: string;
  value: string;
};

const COLORS = {
  brand: '#635BFF',
  brandDark: '#4C44D6',
  bg: '#FFFFFF',
  text: '#0A0A0A',
  subtext: '#6B7280',
  border: '#A5AFFB',
  outline: '#635BFF',
  tabBg: '#635BFF',
  tabIconBg: '#FFFFFF',
};

const serviceOptions: DropdownOption[] = [
  { label: 'General Consultation', value: 'general' },
  { label: 'Cardiology', value: 'cardiology' },
  { label: 'Pediatrics', value: 'pediatrics' },
  { label: 'Dermatology', value: 'dermatology' },
  { label: 'Orthopedics', value: 'orthopedics' },
];

const locationOptions: DropdownOption[] = [
  { label: 'Downtown Clinic', value: 'downtown' },
  { label: 'North Branch', value: 'north' },
  { label: 'South Branch', value: 'south' },
  { label: 'East Branch', value: 'east' },
  { label: 'West Branch', value: 'west' },
];

const dateOptions: DropdownOption[] = [
  { label: 'Today - Sept 1, 2025', value: '2025-09-01' },
  { label: 'Tomorrow - Sept 2, 2025', value: '2025-09-02' },
  { label: 'Sept 3, 2025', value: '2025-09-03' },
  { label: 'Sept 4, 2025', value: '2025-09-04' },
  { label: 'Sept 5, 2025', value: '2025-09-05' },
];

const slotOptions: DropdownOption[] = [
  { label: '09:00 AM - 09:30 AM', value: '09:00' },
  { label: '09:30 AM - 10:00 AM', value: '09:30' },
  { label: '10:00 AM - 10:30 AM', value: '10:00' },
  { label: '10:30 AM - 11:00 AM', value: '10:30' },
  { label: '11:00 AM - 11:30 AM', value: '11:00' },
  { label: '02:00 PM - 02:30 PM', value: '14:00' },
  { label: '02:30 PM - 03:00 PM', value: '14:30' },
  { label: '03:00 PM - 03:30 PM', value: '15:00' },
];

const ItemDivider = () => <View style={styles.itemDivider} />;

type DropdownProps = {
  label: string;
  placeholder?: string;
  options: DropdownOption[];
  value?: string | null;
  onChange: (v: string) => void;
  testID?: string;
};

const Dropdown: React.FC<DropdownProps> = ({
  label,
  placeholder = 'Select',
  options,
  value,
  onChange,
  testID,
}) => {
  const [visible, setVisible] = useState(false);
  const selectedLabel = useMemo(
    () => options.find((o) => o.value === value)?.label,
    [options, value]
  );

  return (
    <View accessibilityRole="button" accessible accessibilityLabel={label}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TouchableOpacity
        style={styles.dropdownField}
        activeOpacity={0.7}
        onPress={() => setVisible(true)}
        testID={testID}
      >
        <Text style={[styles.dropdownText, !selectedLabel && styles.placeholderText]}>
          {selectedLabel || placeholder}
        </Text>
        <Text style={styles.chevron}>⌄</Text>
      </TouchableOpacity>

      <Modal animationType="slide" transparent visible={visible} onRequestClose={() => setVisible(false)}>
        <Pressable style={styles.scrim} onPress={() => setVisible(false)} />
        <View style={styles.sheet}>
          <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>{label}</Text>
            <TouchableOpacity onPress={() => setVisible(false)} hitSlop={10}>
              <Text style={styles.sheetClose}>Close</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={options}
            keyExtractor={(item) => item.value}
            ItemSeparatorComponent={ItemDivider}
            renderItem={({ item }) => {
              const selected = item.value === value;
              return (
                <TouchableOpacity
                  onPress={() => {
                    onChange(item.value);
                    setVisible(false);
                  }}
                  style={styles.optionRow}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.optionText, selected && styles.optionSelected]}>
                    {item.label}
                  </Text>
                  {selected ? <Text style={styles.check}>✓</Text> : null}
                </TouchableOpacity>
              );
            }}
          />
        </View>
      </Modal>
    </View>
  );
};

export default function AppointmentsScreen({ onBack }: { onBack: () => void }) {
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [patientName, setPatientName] = useState('');

  const [service, setService] = useState<string | null>(null);
  const [location, setLocation] = useState<string | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);

  const handleSubmit = () => {
    if (!service || !location || !date || !slot) {
      Alert.alert('Missing details', 'Please select Service, Location, Date and Slot.');
      return;
    }
    const sLabel = serviceOptions.find((o) => o.value === service)?.label;
    const lLabel = locationOptions.find((o) => o.value === location)?.label;
    const dLabel = dateOptions.find((o) => o.value === date)?.label;
    const slLabel = slotOptions.find((o) => o.value === slot)?.label;

    Alert.alert(
      'Appointment Submitted',
      `Reg: ${registrationNumber}\nPatient: ${patientName}\nService: ${sLabel}\nLocation: ${lLabel}\nDate: ${dLabel}\nSlot: ${slLabel}`
    );
  };

  const handleReset = () => {
    setService(null);
    setLocation(null);
    setDate(null);
    setSlot(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#6366f1" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Book Appointment</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.content} bounces>
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>REGISTRATION NUMBER</Text>
          <TextInput
            value={registrationNumber}
            onChangeText={setRegistrationNumber}
            placeholder="Enter registration number"
            style={styles.textInput}
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>PATIENT NAME</Text>
          <TextInput
            value={patientName}
            onChangeText={setPatientName}
            placeholder="Enter patient name"
            style={styles.textInput}
          />
        </View>

        <Dropdown
          label="SERVICE"
          placeholder="Select Service"
          options={serviceOptions}
          value={service}
          onChange={setService}
          testID="service-dropdown"
        />

        <Dropdown
          label="LOCATION"
          placeholder="Select Location"
          options={locationOptions}
          value={location}
          onChange={setLocation}
          testID="location-dropdown"
        />

        <Dropdown
          label="DATE"
          placeholder="Select a Date"
          options={dateOptions}
          value={date}
          onChange={setDate}
          testID="date-dropdown"
        />

        <Dropdown
          label="SLOT"
          placeholder="Select Slot"
          options={slotOptions}
          value={slot}
          onChange={setSlot}
          testID="slot-dropdown"
        />

        <View style={styles.actionsRow}>
          <TouchableOpacity onPress={handleSubmit} activeOpacity={0.8} style={styles.primaryBtn}>
            <Text style={styles.primaryBtnText}>SUBMIT</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleReset} activeOpacity={0.8} style={styles.ghostBtn}>
            <Text style={styles.ghostBtnText}>RESET</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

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
  container: { flex: 1, backgroundColor: '#ffffff' },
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
  content: {
    padding: 20,
    paddingBottom: 120,
  },
  fieldGroup: { marginBottom: 24 },
  fieldLabel: {
    color: COLORS.text,
    opacity: 0.9,
    fontWeight: '700',
    fontSize: 12,
    letterSpacing: 0.5,
  },
  readonlyValue: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    color: COLORS.text,
    fontSize: 16,
    marginTop: 8,
  },
  textInput: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    color: COLORS.text,
    fontSize: 16,
    marginTop: 8,
  },
  dropdownField: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  dropdownText: { fontSize: 16, color: COLORS.text },
  placeholderText: { color: COLORS.subtext },
  chevron: { fontSize: 18, color: COLORS.text, opacity: 0.8 },
  scrim: { flex: 1, backgroundColor: 'rgba(0,0,0,0.3)' },
  sheet: {
    backgroundColor: '#FFF',
    paddingBottom: 24,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '70%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sheetHeader: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sheetTitle: { fontSize: 16, fontWeight: '700', color: COLORS.text },
  sheetClose: { color: COLORS.brand, fontWeight: '600' },
  itemDivider: { height: StyleSheet.hairlineWidth, backgroundColor: '#E5E7EB' },
  optionRow: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionText: { fontSize: 16, color: COLORS.text },
  optionSelected: { color: COLORS.brand, fontWeight: '700' },
  check: { color: COLORS.brand, fontSize: 16, fontWeight: '700' },
  actionsRow: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 8,
  },
  primaryBtn: {
    flex: 1,
    backgroundColor: '#6366f1',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#6366f1',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  primaryBtnText: { 
    color: '#FFFFFF', 
    fontWeight: '700',
    fontSize: 16,
    letterSpacing: 0.5,
  },
  ghostBtn: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#6366f1',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghostBtnText: { 
    color: '#6366f1', 
    fontWeight: '700',
    fontSize: 16,
    letterSpacing: 0.5,
  },
  bottomNavigation: {
    backgroundColor: '#6366f1',
    flexDirection: 'row',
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