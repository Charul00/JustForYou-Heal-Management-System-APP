import React, {useState} from 'react';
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
} from 'react-native';

interface SupportRequestScreenProps {
  onBack: () => void;
  onHome: () => void;
  onChat: () => void;
  onRecords: () => void;
  onProfile: () => void;
}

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

function SupportRequestScreen({
  onBack,
  onHome,
  onChat,
  onRecords,
  onProfile,
}: SupportRequestScreenProps): React.JSX.Element {
  const [formData, setFormData] = useState({
    phoneNumber: '',
    name: '',
    comment: '',
  });

  const [errors, setErrors] = useState({
    phoneNumber: '',
    name: '',
    comment: '',
  });

  const validateForm = () => {
    const newErrors = {
      phoneNumber: '',
      name: '',
      comment: '',
    };

    // Phone Number validation
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Please enter your phone number';
    } else if (formData.phoneNumber.length !== 10) {
      newErrors.phoneNumber = 'Please enter a valid 10-digit phone number';
    } else if (!/^\d+$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Phone number should contain only digits';
    }

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    // Comment validation
    if (!formData.comment.trim()) {
      newErrors.comment = 'Please write a comment';
    } else if (formData.comment.trim().length < 10) {
      newErrors.comment = 'Comment must be at least 10 characters';
    }

    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error !== '');
  };

  const handleSubmit = () => {
    if (validateForm()) {
      console.log('Support Request Data:', formData);
      Alert.alert('Success', 'Support request submitted successfully!');
    }
  };

  const handleReset = () => {
    setFormData({
      phoneNumber: '',
      name: '',
      comment: '',
    });
    setErrors({
      phoneNumber: '',
      name: '',
      comment: '',
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#6366f1" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Support Request</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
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

          {/* Name */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>NAME</Text>
            <TextInput
              style={[styles.textInput, errors.name && styles.textInputError]}
              placeholder="Enter your name"
              placeholderTextColor="#999"
              value={formData.name}
              onChangeText={(text) => handleInputChange('name', text)}
              autoCapitalize="words"
            />
            {errors.name ? (
              <Text style={styles.errorText}>{errors.name}</Text>
            ) : null}
          </View>

          {/* Comment */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>COMMENT</Text>
            <TextInput
              style={[styles.textArea, errors.comment && styles.textInputError]}
              placeholder="Write your comment here..."
              placeholderTextColor="#999"
              value={formData.comment}
              onChangeText={(text) => handleInputChange('comment', text)}
              multiline={true}
              numberOfLines={8}
              textAlignVertical="top"
            />
            {errors.comment ? (
              <Text style={styles.errorText}>{errors.comment}</Text>
            ) : null}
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
  textArea: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    color: COLORS.text,
    fontSize: 16,
    marginTop: 8,
    minHeight: 120,
    textAlignVertical: 'top',
  },
  textInputError: {
    borderColor: '#ff4757',
  },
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

export default SupportRequestScreen;
