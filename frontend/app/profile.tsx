import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useAuth } from '../contexts/AuthContext';

export default function ProfileScreen() {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    height: '',
    weight: '',
    age: '',
    gender: '',
    goal: '',
    activity_level: '',
  });

  useEffect(() => {
    if (user) {
      setFormData({
        height: user.height ? user.height.toString() : '',
        weight: user.weight ? user.weight.toString() : '',
        age: user.age ? user.age.toString() : '',
        gender: user.gender || '',
        goal: user.goal || '',
        activity_level: user.activity_level || '',
      });
    }
  }, [user]);

  const handleSave = async () => {
    const profileData = {
      height: formData.height ? parseFloat(formData.height) : null,
      weight: formData.weight ? parseFloat(formData.weight) : null,
      age: formData.age ? parseInt(formData.age) : null,
      gender: formData.gender || null,
      goal: formData.goal || null,
      activity_level: formData.activity_level || null,
    };

    setIsLoading(true);
    const result = await updateProfile(profileData);
    setIsLoading(false);

    if (result.success) {
      setIsEditing(false);
      Alert.alert('Success', 'Profile updated successfully!');
    } else {
      Alert.alert('Error', result.error);
    }
  };

  const renderField = (label: string, value: string, placeholder: string, keyboardType: any = 'default', field: string) => (
    <View style={styles.fieldContainer}>
      <Text style={styles.label}>{label}</Text>
      {isEditing ? (
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={(text) => setFormData({ ...formData, [field]: text })}
          placeholder={placeholder}
          keyboardType={keyboardType}
        />
      ) : (
        <Text style={styles.value}>{value || 'Not set'}</Text>
      )}
    </View>
  );

  const renderPicker = (label: string, selectedValue: string, onValueChange: (value: string) => void, items: Array<{label: string, value: string}>) => (
    <View style={styles.fieldContainer}>
      <Text style={styles.label}>{label}</Text>
      {isEditing ? (
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={selectedValue}
            onValueChange={onValueChange}
            style={styles.picker}
          >
            <Picker.Item label="Select..." value="" />
            {items.map((item) => (
              <Picker.Item key={item.value} label={item.label} value={item.value} />
            ))}
          </Picker>
        </View>
      ) : (
        <Text style={styles.value}>
          {items.find(item => item.value === selectedValue)?.label || 'Not set'}
        </Text>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>My Profile</Text>
          <Text style={styles.subtitle}>{user?.username} • {user?.email}</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Personal Information</Text>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => setIsEditing(!isEditing)}
            >
              <Text style={styles.editButtonText}>
                {isEditing ? 'Cancel' : 'Edit'}
              </Text>
            </TouchableOpacity>
          </View>

          {renderField('Height', formData.height, 'Height in cm', 'numeric', 'height')}
          {renderField('Weight', formData.weight, 'Weight in kg', 'numeric', 'weight')}
          {renderField('Age', formData.age, 'Your age', 'numeric', 'age')}

          {renderPicker(
            'Gender',
            formData.gender,
            (value) => setFormData({ ...formData, gender: value }),
            [
              { label: 'Male', value: 'male' },
              { label: 'Female', value: 'female' },
              { label: 'Other', value: 'other' },
            ]
          )}

          {renderPicker(
            'Goal',
            formData.goal,
            (value) => setFormData({ ...formData, goal: value }),
            [
              { label: 'Weight Loss', value: 'weight_loss' },
              { label: 'Muscle Gain', value: 'muscle_gain' },
              { label: 'Maintenance', value: 'maintenance' },
            ]
          )}

          {renderPicker(
            'Activity Level',
            formData.activity_level,
            (value) => setFormData({ ...formData, activity_level: value }),
            [
              { label: 'Sedentary', value: 'sedentary' },
              { label: 'Lightly Active', value: 'lightly_active' },
              { label: 'Moderately Active', value: 'moderately_active' },
              { label: 'Very Active', value: 'very_active' },
              { label: 'Extremely Active', value: 'extremely_active' },
            ]
          )}

          {isEditing && (
            <TouchableOpacity
              style={[styles.saveButton, isLoading && styles.buttonDisabled]}
              onPress={handleSave}
              disabled={isLoading}
            >
              <Text style={styles.saveButtonText}>
                {isLoading ? 'Saving...' : 'Save Changes'}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>💡 Profile Tips</Text>
          <Text style={styles.infoText}>
            • Complete your profile for better nutrition recommendations{'\n'}
            • Your data is stored securely and used only for personalization{'\n'}
            • Update your goals anytime as your fitness journey evolves
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  editButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 6,
  },
  editButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  fieldContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  value: {
    fontSize: 16,
    color: '#666',
    padding: 10,
    backgroundColor: '#f9f9f9',
    borderRadius: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    backgroundColor: '#fff',
  },
  picker: {
    height: 50,
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  infoCard: {
    backgroundColor: '#e8f5e8',
    borderRadius: 12,
    padding: 20,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});