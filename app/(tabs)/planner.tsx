import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
} from 'react-native';
import { Plus, Calendar, DollarSign, Heart, MapPin, Clock, CreditCard as Edit3, Save, Sparkles } from 'lucide-react-native';

export default function PlannerScreen() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [tripDuration, setTripDuration] = useState('3');
  const [budget, setBudget] = useState('1000');

  const interests = [
    { id: 'heritage', title: 'Heritage', selected: false },
    { id: 'food', title: 'Food', selected: true },
    { id: 'adventure', title: 'Adventure', selected: true },
    { id: 'shopping', title: 'Shopping', selected: false },
    { id: 'nature', title: 'Nature', selected: true },
    { id: 'nightlife', title: 'Nightlife', selected: false },
  ];

  const sampleItinerary = [
    {
      day: 1,
      title: 'Arrival & City Tour',
      activities: [
        { time: '10:00', activity: 'Check-in at hotel', cost: '$120' },
        { time: '14:00', activity: 'City walking tour', cost: '$25' },
        { time: '18:00', activity: 'Welcome dinner', cost: '$40' },
      ],
    },
    {
      day: 2,
      title: 'Adventure Day',
      activities: [
        { time: '09:00', activity: 'Mountain hiking', cost: '$35' },
        { time: '13:00', activity: 'Local lunch', cost: '$20' },
        { time: '16:00', activity: 'Adventure park', cost: '$50' },
      ],
    },
    {
      day: 3,
      title: 'Cultural Experience',
      activities: [
        { time: '10:00', activity: 'Museum visit', cost: '$15' },
        { time: '14:00', activity: 'Food tour', cost: '$60' },
        { time: '19:00', activity: 'Cultural show', cost: '$30' },
      ],
    },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Trip Planner</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setShowCreateModal(true)}
        >
          <Plus size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* AI Generator Card */}
        <View style={styles.aiCard}>
          <View style={styles.aiCardHeader}>
            <Sparkles size={24} color="#FF6B6B" />
            <Text style={styles.aiCardTitle}>AI Trip Generator</Text>
          </View>
          <Text style={styles.aiCardSubtitle}>
            Create a personalized itinerary in seconds
          </Text>
          <TouchableOpacity
            style={styles.aiButton}
            onPress={() => setShowCreateModal(true)}
          >
            <Text style={styles.aiButtonText}>Generate Trip</Text>
          </TouchableOpacity>
        </View>

        {/* Sample Itinerary */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Tokyo Adventure</Text>
            <TouchableOpacity style={styles.editButton}>
              <Edit3 size={16} color="#0077BE" />
            </TouchableOpacity>
          </View>
          <Text style={styles.tripInfo}>3 days · $1,200 budget · Adventure, Food</Text>

          {sampleItinerary.map((day) => (
            <View key={day.day} style={styles.dayCard}>
              <View style={styles.dayHeader}>
                <View style={styles.dayNumber}>
                  <Text style={styles.dayNumberText}>{day.day}</Text>
                </View>
                <Text style={styles.dayTitle}>{day.title}</Text>
              </View>

              {day.activities.map((activity, index) => (
                <View key={index} style={styles.activityItem}>
                  <View style={styles.timeContainer}>
                    <Clock size={14} color="#8E8E93" />
                    <Text style={styles.activityTime}>{activity.time}</Text>
                  </View>
                  <View style={styles.activityContent}>
                    <Text style={styles.activityText}>{activity.activity}</Text>
                    <Text style={styles.activityCost}>{activity.cost}</Text>
                  </View>
                </View>
              ))}
            </View>
          ))}

          <TouchableOpacity style={styles.saveButton}>
            <Save size={16} color="#FFFFFF" />
            <Text style={styles.saveButtonText}>Save Itinerary</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Create Trip Modal */}
      <Modal
        visible={showCreateModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modal}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowCreateModal(false)}>
              <Text style={styles.modalCancel}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Create Trip</Text>
            <TouchableOpacity>
              <Text style={styles.modalDone}>Done</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Destination</Text>
              <TextInput
                style={styles.input}
                placeholder="Where are you going?"
                placeholderTextColor="#8E8E93"
              />
            </View>

            <View style={styles.inputRow}>
              <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
                <Text style={styles.inputLabel}>Duration (days)</Text>
                <TextInput
                  style={styles.input}
                  value={tripDuration}
                  onChangeText={setTripDuration}
                  keyboardType="numeric"
                />
              </View>
              <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
                <Text style={styles.inputLabel}>Budget ($)</Text>
                <TextInput
                  style={styles.input}
                  value={budget}
                  onChangeText={setBudget}
                  keyboardType="numeric"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Interests</Text>
              <View style={styles.interestsContainer}>
                {interests.map((interest) => (
                  <TouchableOpacity
                    key={interest.id}
                    style={[
                      styles.interestChip,
                      interest.selected && styles.selectedInterestChip,
                    ]}
                  >
                    <Text
                      style={[
                        styles.interestText,
                        interest.selected && styles.selectedInterestText,
                      ]}
                    >
                      {interest.title}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <TouchableOpacity style={styles.generateButton}>
              <Sparkles size={20} color="#FFFFFF" />
              <Text style={styles.generateButtonText}>Generate with AI</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E7',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1C1C1E',
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#0077BE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  aiCard: {
    backgroundColor: '#F2F2F7',
    borderRadius: 16,
    padding: 20,
    marginVertical: 16,
    borderWidth: 1,
    borderColor: '#E5E5E7',
  },
  aiCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  aiCardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginLeft: 8,
  },
  aiCardSubtitle: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 16,
  },
  aiButton: {
    backgroundColor: '#0077BE',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  aiButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1C1C1E',
  },
  editButton: {
    padding: 8,
  },
  tripInfo: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 16,
  },
  dayCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  dayHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  dayNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#0077BE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  dayNumberText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  dayTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 80,
  },
  activityTime: {
    fontSize: 12,
    color: '#8E8E93',
    marginLeft: 4,
  },
  activityContent: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  activityText: {
    fontSize: 14,
    color: '#1C1C1E',
    flex: 1,
  },
  activityCost: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0077BE',
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4ECDC4',
    borderRadius: 12,
    paddingVertical: 12,
    marginTop: 8,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginLeft: 8,
  },
  modal: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E7',
  },
  modalCancel: {
    fontSize: 16,
    color: '#8E8E93',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1C1C1E',
  },
  modalDone: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0077BE',
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F2F2F7',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1C1C1E',
  },
  inputRow: {
    flexDirection: 'row',
  },
  interestsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  interestChip: {
    backgroundColor: '#F2F2F7',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  selectedInterestChip: {
    backgroundColor: '#0077BE',
  },
  interestText: {
    fontSize: 14,
    color: '#8E8E93',
  },
  selectedInterestText: {
    color: '#FFFFFF',
  },
  generateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF6B6B',
    borderRadius: 12,
    paddingVertical: 16,
    marginTop: 20,
  },
  generateButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginLeft: 8,
  },
});