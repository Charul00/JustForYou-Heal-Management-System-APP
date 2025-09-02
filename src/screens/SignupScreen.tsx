import React, {useState} from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Image,
  ScrollView,
  Alert,
  Dimensions,
} from 'react-native';
import heartLogoImage from '../../assets/heart_logo.png';

const {height: screenHeight} = Dimensions.get('window');

interface SignupScreenProps {
  onBack: () => void;
  onSignIn: () => void;
  onCreateAccount: (userData: any) => void;
}

function SignupScreen({onBack, onSignIn, onCreateAccount}: SignupScreenProps): React.JSX.Element {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    emergencyContact: '',
    dateOfBirth: '',
  });
  const [errors, setErrors] = useState({
    fullName: '',
    phoneNumber: '',
    emergencyContact: '',
    dateOfBirth: '',
  });
  const [isAgreed, setIsAgreed] = useState(false);

  const validateForm = () => {
    const newErrors = {
      fullName: '',
      phoneNumber: '',
      emergencyContact: '',
      dateOfBirth: '',
    };

    // Full Name validation
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Name must be at least 2 characters';
    }

    // Phone Number validation
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Please enter your phone number';
    } else if (formData.phoneNumber.length !== 10) {
      newErrors.phoneNumber = 'Please enter a valid 10-digit phone number';
    } else if (!/^\d+$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Phone number should contain only digits';
    }

    // Emergency Contact validation
    if (!formData.emergencyContact.trim()) {
      newErrors.emergencyContact = 'Please enter emergency contact number';
    } else if (formData.emergencyContact.length !== 10) {
      newErrors.emergencyContact = 'Please enter a valid 10-digit emergency contact';
    } else if (!/^\d+$/.test(formData.emergencyContact)) {
      newErrors.emergencyContact = 'Emergency contact should contain only digits';
    }

    // Date of Birth validation
    if (!formData.dateOfBirth.trim()) {
      newErrors.dateOfBirth = 'Please enter your date of birth';
    } else if (!/^\d{2}-\d{2}-\d{4}$/.test(formData.dateOfBirth)) {
      newErrors.dateOfBirth = 'Please enter date in DD-MM-YYYY format';
    }

    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error !== '');
  };

  const handleCreateAccount = () => {
    if (!isAgreed) {
      Alert.alert('Terms Required', 'Please agree to the terms and privacy policy');
      return;
    }

    if (validateForm()) {
      onCreateAccount(formData);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({...prev, [field]: value}));
    
    // Clear error when user starts typing
    if (errors[field as keyof typeof errors]) {
      setErrors(prev => ({...prev, [field]: ''}));
    }
  };

  const formatDateOfBirth = (text: string) => {
    // Remove all non-digits
    const cleaned = text.replace(/\D/g, '');
    
    // Add dashes automatically
    let formatted = cleaned;
    if (cleaned.length >= 2) {
      formatted = cleaned.slice(0, 2) + '-' + cleaned.slice(2);
    }
    if (cleaned.length >= 4) {
      formatted = cleaned.slice(0, 2) + '-' + cleaned.slice(2, 4) + '-' + cleaned.slice(4, 8);
    }
    
    return formatted;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#ffffff"
      />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerTitle}>
          <Image 
            source={heartLogoImage} 
            style={styles.heartIcon}
            resizeMode="contain"
          />
          <Text style={styles.headerText}>Just For Hearts</Text>
        </View>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.body}>
          {/* Title Section */}
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Create An Account</Text>
            <Text style={styles.subtitle}>
              It only takes a minute to get started with your healthy journey.
            </Text>
          </View>

          {/* Form Fields */}
          <View style={styles.formContainer}>
            {/* Full Name */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>FULL NAME</Text>
              <TextInput
                style={styles.input}
                placeholder="Payal Sharma"
                placeholderTextColor="#999"
                value={formData.fullName}
                onChangeText={(text) => handleInputChange('fullName', text)}
                autoCapitalize="words"
              />
              {errors.fullName ? <Text style={styles.errorText}>{errors.fullName}</Text> : null}
            </View>

            {/* Phone Number */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>PHONE NUMBER</Text>
              <TextInput
                style={styles.input}
                placeholder="1234567890"
                placeholderTextColor="#999"
                value={formData.phoneNumber}
                onChangeText={(text) => handleInputChange('phoneNumber', text)}
                keyboardType="phone-pad"
                maxLength={10}
              />
              {errors.phoneNumber ? <Text style={styles.errorText}>{errors.phoneNumber}</Text> : null}
            </View>

            {/* Emergency Contact */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>EMERGENCY CONTACT NO.</Text>
              <TextInput
                style={styles.input}
                placeholder="0987654321"
                placeholderTextColor="#999"
                value={formData.emergencyContact}
                onChangeText={(text) => handleInputChange('emergencyContact', text)}
                keyboardType="phone-pad"
                maxLength={10}
              />
              {errors.emergencyContact ? <Text style={styles.errorText}>{errors.emergencyContact}</Text> : null}
            </View>

            {/* Date of Birth */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>DATE OF BIRTH</Text>
              <TextInput
                style={styles.input}
                placeholder="DD - MM -YYYY"
                placeholderTextColor="#999"
                value={formData.dateOfBirth}
                onChangeText={(text) => {
                  const formatted = formatDateOfBirth(text);
                  handleInputChange('dateOfBirth', formatted);
                }}
                keyboardType="numeric"
                maxLength={10}
              />
              {errors.dateOfBirth ? <Text style={styles.errorText}>{errors.dateOfBirth}</Text> : null}
            </View>
          </View>

          {/* Terms and Privacy */}
          <View style={styles.termsContainer}>
            <TouchableOpacity 
              style={styles.checkboxContainer}
              onPress={() => setIsAgreed(!isAgreed)}
            >
              <View style={[styles.checkbox, isAgreed && styles.checkboxChecked]}>
                {isAgreed && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.termsText}>
                By singing up, you agree to terms and privacy policy of Just for Hearts. You provide your consent that we can reach out to you over call or whatsapp to provide details about our services
              </Text>
            </TouchableOpacity>
          </View>

          {/* Create Account Button */}
          <TouchableOpacity 
            style={styles.createButton}
            onPress={handleCreateAccount}
          >
            <Text style={styles.createButtonText}>CREATE ACCOUNT</Text>
          </TouchableOpacity>

          {/* Sign In Link */}
          <View style={styles.signInContainer}>
            <Text style={styles.signInText}>Already have an account ? </Text>
            <TouchableOpacity onPress={onSignIn}>
              <Text style={styles.signInLink}>Sign in</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    minHeight: screenHeight, // Ensure full screen height
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingTop: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
    backgroundColor: '#f8f9fa',
  },
  backArrow: {
    fontSize: 24,
    color: '#333',
    fontWeight: 'bold',
  },
  headerTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  heartIcon: {
    width: 24,
    height: 24,
    marginRight: 8,
  },
  headerText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  placeholder: {
    width: 50,
  },
  scrollView: {
    flex: 1,
  },
  body: {
    paddingHorizontal: 30,
    paddingTop: 20,
    paddingBottom: 40,
  },
  titleContainer: {
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#6366f1',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  formContainer: {
    marginBottom: 30,
  },
  inputGroup: {
    marginBottom: 25,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  input: {
    fontSize: 16,
    color: '#333',
    paddingVertical: 15,
    paddingHorizontal: 0,
    borderBottomWidth: 2,
    borderBottomColor: '#6366f1',
  },
  errorText: {
    color: '#ff4757',
    fontSize: 14,
    marginTop: 8,
    fontWeight: '500',
  },
  termsContainer: {
    marginBottom: 30,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 4,
    marginRight: 12,
    marginTop: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#6366f1',
    borderColor: '#6366f1',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  termsText: {
    flex: 1,
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  createButton: {
    width: '100%',
    height: 50,
    backgroundColor: '#6366f1',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: '#6366f1',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  createButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  signInContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signInText: {
    color: '#666',
    fontSize: 14,
  },
  signInLink: {
    color: '#6366f1',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default SignupScreen;
