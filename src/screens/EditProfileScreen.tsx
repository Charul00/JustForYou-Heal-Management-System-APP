import React, { useState, useMemo } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
  Alert,
  Modal,
  Pressable,
  FlatList,
} from 'react-native';

interface EditProfileScreenProps {
  onBack: () => void;
  onUpdateProfile: (profileData: any) => void;
  userData?: any;
}

type DropdownOption = {
  label: string;
  value: string;
};

const languageOptions: DropdownOption[] = [
  { label: 'English', value: 'english' },
  { label: 'Hindi', value: 'hindi' },
  { label: 'Tamil', value: 'tamil' },
  { label: 'Telugu', value: 'telugu' },
  { label: 'Bengali', value: 'bengali' },
  { label: 'Marathi', value: 'marathi' },
  { label: 'Gujarati', value: 'gujarati' },
  { label: 'Kannada', value: 'kannada' },
  { label: 'Malayalam', value: 'malayalam' },
  { label: 'Punjabi', value: 'punjabi' },
];

const occupationOptions: DropdownOption[] = [
  { label: 'Student', value: 'student' },
  { label: 'Engineer', value: 'engineer' },
  { label: 'Doctor', value: 'doctor' },
  { label: 'Teacher', value: 'teacher' },
  { label: 'Business', value: 'business' },
  { label: 'Government Employee', value: 'government' },
  { label: 'Private Employee', value: 'private' },
  { label: 'Retired', value: 'retired' },
  { label: 'Homemaker', value: 'homemaker' },
  { label: 'Other', value: 'other' },
];

const bloodGroupOptions: DropdownOption[] = [
  { label: 'A+', value: 'a_positive' },
  { label: 'A-', value: 'a_negative' },
  { label: 'B+', value: 'b_positive' },
  { label: 'B-', value: 'b_negative' },
  { label: 'AB+', value: 'ab_positive' },
  { label: 'AB-', value: 'ab_negative' },
  { label: 'O+', value: 'o_positive' },
  { label: 'O-', value: 'o_negative' },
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

function EditProfileScreen({
  onBack,
  onUpdateProfile,
  userData,
}: EditProfileScreenProps): React.JSX.Element {
  const [registrationNumber, setRegistrationNumber] = useState(userData?.registrationNumber || '');
  const [patientName, setPatientName] = useState(userData?.fullName || '');
  const [age, setAge] = useState(userData?.age || '');
  const [dateOfBirth, setDateOfBirth] = useState(userData?.dateOfBirth || '');
  const [phoneNumber, setPhoneNumber] = useState(userData?.phoneNumber || '');
  const [additionalNumber, setAdditionalNumber] = useState(userData?.additionalNumber || '');
  const [address, setAddress] = useState(userData?.address || '');
  const [emailId, setEmailId] = useState(userData?.emailId || '');
  const [language, setLanguage] = useState<string | null>(userData?.language || null);
  const [occupation, setOccupation] = useState<string | null>(userData?.occupation || null);
  const [bloodGroup, setBloodGroup] = useState<string | null>(userData?.bloodGroup || null);
  const [height, setHeight] = useState(userData?.height || '');
  const [caregiverName, setCaregiverName] = useState(userData?.caregiverName || '');
  const [caregiverNumber, setCaregiverNumber] = useState(userData?.caregiverNumber || '');
  const [existingRegNo, setExistingRegNo] = useState(userData?.existingRegNo || '');

  const handleUpdateProfile = () => {
    if (!registrationNumber.trim() || !patientName.trim() || !age.trim()) {
      Alert.alert('Error', 'Please fill in all required fields (Registration Number, Patient Name, Age)');
      return;
    }

    const updatedData = {
      ...userData,
      registrationNumber: registrationNumber.trim(),
      fullName: patientName.trim(),
      age: age.trim(),
      dateOfBirth: dateOfBirth.trim(),
      phoneNumber: phoneNumber.trim(),
      additionalNumber: additionalNumber.trim(),
      address: address.trim(),
      emailId: emailId.trim(),
      language,
      occupation,
      bloodGroup,
      height: height.trim(),
      caregiverName: caregiverName.trim(),
      caregiverNumber: caregiverNumber.trim(),
      existingRegNo: existingRegNo.trim(),
    };

    onUpdateProfile(updatedData);
  };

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
          <Text style={styles.headerTitle}>Profile</Text>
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
          
          <Text style={styles.userName}>Kate West</Text>
          <Text style={styles.phoneNumber}>+91 1234567890</Text>
        </View>
      </View>

      {/* Form Section */}
      <ScrollView style={styles.formContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.formContent}>
          {/* Registration Number */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>REGISTRATION NUMBER</Text>
            <TextInput
              style={styles.textInput}
              value={registrationNumber}
              onChangeText={setRegistrationNumber}
              placeholder="Enter registration number"
              placeholderTextColor="#999"
            />
          </View>

          {/* Patient Name */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>PATIENT NAME</Text>
            <TextInput
              style={styles.textInput}
              value={patientName}
              onChangeText={setPatientName}
              placeholder="Enter patient name"
              placeholderTextColor="#999"
            />
          </View>

          {/* Age */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>AGE</Text>
            <TextInput
              style={styles.textInput}
              value={age}
              onChangeText={setAge}
              placeholder="Enter age"
              placeholderTextColor="#999"
              keyboardType="numeric"
            />
          </View>

          {/* Date of Birth */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>DATE OF BIRTH</Text>
            <TextInput
              style={styles.textInput}
              value={dateOfBirth}
              onChangeText={setDateOfBirth}
              placeholder="DD/MM/YYYY"
              placeholderTextColor="#999"
            />
          </View>

          {/* Phone Number */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>PHONE NUMBER</Text>
            <TextInput
              style={styles.textInput}
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              placeholder="Enter phone number"
              placeholderTextColor="#999"
              keyboardType="phone-pad"
              maxLength={10}
            />
          </View>

          {/* Additional Number */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>ADDITIONAL NUMBER</Text>
            <TextInput
              style={styles.textInput}
              value={additionalNumber}
              onChangeText={setAdditionalNumber}
              placeholder="Enter additional number"
              placeholderTextColor="#999"
              keyboardType="phone-pad"
              maxLength={10}
            />
          </View>

          {/* Address */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>ADDRESS</Text>
            <TextInput
              style={styles.textArea}
              value={address}
              onChangeText={setAddress}
              placeholder="Enter your address"
              placeholderTextColor="#999"
              multiline={true}
              numberOfLines={3}
              textAlignVertical="top"
            />
          </View>

          {/* Email ID */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>EMAIL ID</Text>
            <TextInput
              style={styles.textInput}
              value={emailId}
              onChangeText={setEmailId}
              placeholder="Enter email address"
              placeholderTextColor="#999"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Language */}
          <View style={styles.fieldGroup}>
            <Dropdown
              label="LANGUAGE"
              placeholder="Select language"
              options={languageOptions}
              value={language}
              onChange={setLanguage}
              testID="language-dropdown"
            />
          </View>

          {/* Occupation */}
          <View style={styles.fieldGroup}>
            <Dropdown
              label="OCCUPATION"
              placeholder="Select occupation"
              options={occupationOptions}
              value={occupation}
              onChange={setOccupation}
              testID="occupation-dropdown"
            />
          </View>

          {/* Blood Group */}
          <View style={styles.fieldGroup}>
            <Dropdown
              label="BLOOD GROUP"
              placeholder="Select blood group"
              options={bloodGroupOptions}
              value={bloodGroup}
              onChange={setBloodGroup}
              testID="blood-group-dropdown"
            />
          </View>

          {/* Height */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>HEIGHT</Text>
            <TextInput
              style={styles.textInput}
              value={height}
              onChangeText={setHeight}
              placeholder="Enter height (e.g., 5'8, 170 cm)"
              placeholderTextColor="#999"
            />
          </View>

          {/* Caregiver Name */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>CAREGIVER NAME</Text>
            <TextInput
              style={styles.textInput}
              value={caregiverName}
              onChangeText={setCaregiverName}
              placeholder="Enter caregiver name"
              placeholderTextColor="#999"
            />
          </View>

          {/* Caregiver Number */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>CAREGIVER NUMBER</Text>
            <TextInput
              style={styles.textInput}
              value={caregiverNumber}
              onChangeText={setCaregiverNumber}
              placeholder="Enter caregiver number"
              placeholderTextColor="#999"
              keyboardType="phone-pad"
              maxLength={10}
            />
          </View>

          {/* Existing Reg No */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>EXISTING REG NO (if any)</Text>
            <TextInput
              style={styles.textInput}
              value={existingRegNo}
              onChangeText={setExistingRegNo}
              placeholder="Enter existing registration number"
              placeholderTextColor="#999"
            />
          </View>

          {/* Update Button */}
          <View style={styles.updateSection}>
            <TouchableOpacity style={styles.updateButton} onPress={handleUpdateProfile}>
              <Text style={styles.updateButtonText}>UPDATE PROFILE</Text>
            </TouchableOpacity>
          </View>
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

        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>📋</Text>
          <Text style={styles.navText}>Records</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.navItem, styles.activeNavItem]}>
          <Text style={styles.navIcon}>👤</Text>
          <Text style={[styles.navText, styles.activeNavText]}>Profile</Text>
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
  formContainer: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  formContent: {
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 100,
  },
  inputGroup: {
    marginBottom: 35,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    letterSpacing: 0.5,
  },
  input: {
    fontSize: 18,
    color: '#333',
    paddingVertical: 8,
    paddingHorizontal: 0,
  },
  underline: {
    height: 2,
    backgroundColor: '#6366f1',
    marginTop: 5,
  },
  updateSection: {
    marginTop: 30,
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
  fieldGroup: {
    marginBottom: 20,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  textInput: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  textArea: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#e9ecef',
    minHeight: 80,
    textAlignVertical: 'top',
  },
  dropdownContainer: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  dropdownButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownButtonText: {
    fontSize: 16,
    color: '#333',
  },
  dropdownButtonTextPlaceholder: {
    fontSize: 16,
    color: '#999',
  },
  dropdownArrow: {
    fontSize: 16,
    color: '#666',
  },
  itemDivider: {
    height: 1,
    backgroundColor: '#e9ecef',
  },
  dropdownField: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownText: {
    fontSize: 16,
    color: '#333',
  },
  placeholderText: {
    color: '#999',
  },
  chevron: {
    fontSize: 16,
    color: '#666',
  },
  scrim: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 34,
    maxHeight: '80%',
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  sheetClose: {
    fontSize: 16,
    color: '#6366f1',
    fontWeight: '500',
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
  optionSelected: {
    color: '#6366f1',
    fontWeight: '600',
  },
  check: {
    fontSize: 16,
    color: '#6366f1',
    fontWeight: 'bold',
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

export default EditProfileScreen;
