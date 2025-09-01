import React, { useState, useMemo } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  Modal,
  Pressable,
  FlatList,
} from 'react-native';

interface ReferScreenProps {
  onBack: () => void;
  onHome: () => void;
  onChat: () => void;
  onRecords: () => void;
  onProfile: () => void;
}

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
  { label: 'Neurology', value: 'neurology' },
  { label: 'Gynecology', value: 'gynecology' },
];

const ItemDivider = () => <View style={styles.itemDivider} />;

type DropdownProps = {
  label: string;
  placeholder?: string;
  options: DropdownOption[];
  value?: string | null;
  onChange: (v: string) => void;
  testID?: string;
  error?: string;
};

const Dropdown: React.FC<DropdownProps> = ({
  label,
  placeholder = 'Select',
  options,
  value,
  onChange,
  testID,
  error,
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
        style={[styles.dropdownField, error && styles.dropdownFieldError]}
        activeOpacity={0.7}
        onPress={() => setVisible(true)}
        testID={testID}
      >
        <Text style={[styles.dropdownText, !selectedLabel && styles.placeholderText]}>
          {selectedLabel || placeholder}
        </Text>
        <Text style={styles.chevron}>⌄</Text>
      </TouchableOpacity>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}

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
                >
                  <Text style={[styles.optionText, selected && styles.optionSelected]}>
                    {item.label}
                  </Text>
                  {selected && <Text style={styles.check}>✓</Text>}
                </TouchableOpacity>
              );
            }}
          />
        </View>
      </Modal>
    </View>
  );
};

function ReferScreen({
  onBack,
  onHome,
  onChat,
  onRecords,
  onProfile,
}: ReferScreenProps): React.JSX.Element {
  const [formData, setFormData] = useState({
    friendName: '',
    phoneNumber: '',
    emailId: '',
    service: '' as string | null,
  });

  const [errors, setErrors] = useState({
    friendName: '',
    phoneNumber: '',
    emailId: '',
    service: '',
  });

  const handleServiceChange = (value: string) => {
    setFormData(prev => ({ ...prev, service: value }));
    // Clear error when user selects an option
    if (errors.service) {
      setErrors(prev => ({ ...prev, service: '' }));
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {
      friendName: '',
      phoneNumber: '',
      emailId: '',
      service: '',
    };

    // Friend's Name validation
    if (!formData.friendName.trim()) {
      newErrors.friendName = "Please enter your friend's name";
    } else if (formData.friendName.trim().length < 2) {
      newErrors.friendName = 'Name must be at least 2 characters';
    }

    // Phone Number validation
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Please enter phone number';
    } else if (formData.phoneNumber.length !== 10) {
      newErrors.phoneNumber = 'Please enter a valid 10-digit phone number';
    } else if (!/^\d+$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Phone number should contain only digits';
    }

    // Email validation
    if (!formData.emailId.trim()) {
      newErrors.emailId = 'Please enter email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.emailId)) {
      newErrors.emailId = 'Please enter a valid email address';
    }

    // Service validation
    if (!formData.service) {
      newErrors.service = 'Please select a service';
    }

    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error !== '');
  };

  const handleSubmit = () => {
    if (validateForm()) {
      console.log('Refer Friend Data:', formData);
      Alert.alert('Success', 'Friend referral submitted successfully!');
    }
  };

  const handleReset = () => {
    setFormData({
      friendName: '',
      phoneNumber: '',
      emailId: '',
      service: null,
    });
    setErrors({
      friendName: '',
      phoneNumber: '',
      emailId: '',
      service: '',
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#6366f1" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Refer a Friend</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {/* Friend's Name */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>FRIEND'S NAME</Text>
            <TextInput
              style={[styles.textInput, errors.friendName && styles.textInputError]}
              placeholder="Enter friend's name"
              placeholderTextColor="#999"
              value={formData.friendName}
              onChangeText={(text) => handleInputChange('friendName', text)}
              autoCapitalize="words"
            />
            {errors.friendName ? (
              <Text style={styles.errorText}>{errors.friendName}</Text>
            ) : null}
          </View>

          {/* Phone Number */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>PHONE NUMBER</Text>
            <TextInput
              style={[styles.textInput, errors.phoneNumber && styles.textInputError]}
              placeholder="Enter phone number"
              placeholderTextColor="#999"
              value={formData.phoneNumber}
              onChangeText={(text) => handleInputChange('phoneNumber', text)}
              keyboardType="phone-pad"
              maxLength={10}
            />
            {errors.phoneNumber ? (
              <Text style={styles.errorText}>{errors.phoneNumber}</Text>
            ) : null}
          </View>

          {/* Email ID */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>EMAIL ID</Text>
            <TextInput
              style={[styles.textInput, errors.emailId && styles.textInputError]}
              placeholder="Enter email address"
              placeholderTextColor="#999"
              value={formData.emailId}
              onChangeText={(text) => handleInputChange('emailId', text)}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            {errors.emailId ? (
              <Text style={styles.errorText}>{errors.emailId}</Text>
            ) : null}
          </View>

          {/* Service Dropdown */}
          <View style={styles.fieldGroup}>
            <Dropdown
              label="SERVICE"
              placeholder="Select a service"
              options={serviceOptions}
              value={formData.service}
              onChange={handleServiceChange}
              testID="service-dropdown"
              error={errors.service}
            />
          </View>

          {/* Buttons */}
          <View style={styles.actionsRow}>
            <TouchableOpacity style={styles.primaryBtn} onPress={handleSubmit}>
              <Text style={styles.primaryBtnText}>SUBMIT</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.ghostBtn} onPress={handleReset}>
              <Text style={styles.ghostBtnText}>RESET</Text>
            </TouchableOpacity>
          </View>
        </View>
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
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 120,
  },
  fieldGroup: { 
    marginBottom: 24 
  },
  fieldLabel: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 8,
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
  textInputError: {
    borderColor: '#ff4757',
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
  dropdownFieldError: {
    borderColor: '#ff4757',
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
  errorText: {
    color: '#ff4757',
    fontSize: 14,
    marginTop: 8,
    fontWeight: '500',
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

export default ReferScreen;
