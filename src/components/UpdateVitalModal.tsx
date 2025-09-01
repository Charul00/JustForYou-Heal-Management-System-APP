import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

interface UpdateVitalModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (value: string) => void;
  vitalType: {
    title: string;
    unit: string;
    currentValue: string;
    normalRange?: string;
  };
}

function UpdateVitalModal({
  visible,
  onClose,
  onSave,
  vitalType,
}: UpdateVitalModalProps): React.JSX.Element {
  const [value, setValue] = useState(vitalType.currentValue);

  const handleSave = () => {
    onSave(value);
    onClose();
  };

  const handleCancel = () => {
    setValue(vitalType.currentValue); // Reset to original value
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.container}
        >
          <View style={styles.modal}>
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.title}>Add {vitalType.title}</Text>
              <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                <Text style={styles.closeIcon}>✕</Text>
              </TouchableOpacity>
            </View>

            {/* Input Section */}
            <View style={styles.inputContainer}>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  value={value}
                  onChangeText={setValue}
                  keyboardType="numeric"
                  placeholder="Enter value"
                  placeholderTextColor="#999"
                />
                <Text style={styles.unitText}>{vitalType.unit}</Text>
              </View>
              <View style={styles.underline} />
            </View>

            {/* Normal Range Info */}
            {vitalType.normalRange && (
              <Text style={styles.normalRange}>{vitalType.normalRange}</Text>
            )}

            {/* Buttons */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>SAVE</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
                <Text style={styles.cancelButtonText}>CANCEL</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  container: {
    width: '100%',
    maxWidth: 400,
  },
  modal: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeIcon: {
    fontSize: 18,
    color: '#666',
    fontWeight: 'bold',
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'baseline',
    paddingBottom: 10,
  },
  input: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    padding: 0,
    margin: 0,
    textAlign: 'left',
  },
  unitText: {
    fontSize: 20,
    color: '#333',
    marginLeft: 10,
    fontWeight: '600',
  },
  underline: {
    height: 2,
    backgroundColor: '#6366f1',
    width: '100%',
  },
  normalRange: {
    fontSize: 14,
    color: '#666',
    marginBottom: 30,
    textAlign: 'left',
  },
  buttonContainer: {
    gap: 15,
  },
  saveButton: {
    backgroundColor: '#6366f1',
    borderRadius: 25,
    paddingVertical: 15,
    paddingHorizontal: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  cancelButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#6366f1',
    borderRadius: 25,
    paddingVertical: 13,
    paddingHorizontal: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButtonText: {
    color: '#6366f1',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

export default UpdateVitalModal;
