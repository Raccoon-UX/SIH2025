import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Modal,
} from 'react-native';
import { Plus, Camera, MapPin, DollarSign, Calendar, Share, CreditCard as Edit3, FileText, Download, Heart } from 'lucide-react-native';

export default function DiaryScreen() {
  const [showAddModal, setShowAddModal] = useState(false);

  const diaryEntries = [
    {
      id: 1,
      date: 'Today, 2:30 PM',
      location: 'Eiffel Tower, Paris',
      image: 'https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=400',
      note: 'Amazing view from the top! The weather was perfect and the sunset was breathtaking.',
      expense: '$25',
      autoLogged: true,
    },
    {
      id: 2,
      date: 'Yesterday, 7:45 PM',
      location: 'Local Café, Montmartre',
      image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=400',
      note: 'Best croissants in Paris! Met some lovely locals who gave great recommendations.',
      expense: '$18',
      autoLogged: false,
    },
    {
      id: 3,
      date: 'Dec 20, 11:20 AM',
      location: 'Louvre Museum, Paris',
      image: 'https://images.pexels.com/photos/2240763/pexels-photo-2240763.jpeg?auto=compress&cs=tinysrgb&w=400',
      note: 'Spent the whole morning here. The Mona Lisa was smaller than expected but still incredible.',
      expense: '$15',
      autoLogged: true,
    },
  ];

  const tripStats = {
    totalDays: 5,
    placesVisited: 12,
    totalSpent: '$847',
    photosCount: 89,
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Travel Diary</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity style={styles.shareButton}>
            <Share size={20} color="#0077BE" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => setShowAddModal(true)}
          >
            <Plus size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Trip Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Current Trip: Paris Adventure</Text>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{tripStats.totalDays}</Text>
              <Text style={styles.statLabel}>Days</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{tripStats.placesVisited}</Text>
              <Text style={styles.statLabel}>Places</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{tripStats.totalSpent}</Text>
              <Text style={styles.statLabel}>Spent</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{tripStats.photosCount}</Text>
              <Text style={styles.statLabel}>Photos</Text>
            </View>
          </View>
        </View>

        {/* Generate Story Card */}
        <View style={styles.storyCard}>
          <View style={styles.storyHeader}>
            <FileText size={24} color="#FF6B6B" />
            <Text style={styles.storyTitle}>Generate Travel Story</Text>
          </View>
          <Text style={styles.storySubtitle}>
            Create a beautiful travel story from your memories
          </Text>
          <View style={styles.storyButtons}>
            <TouchableOpacity style={styles.storyButton}>
              <Download size={16} color="#0077BE" />
              <Text style={styles.storyButtonText}>PDF Album</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.storyButton}>
              <Share size={16} color="#0077BE" />
              <Text style={styles.storyButtonText}>Social Post</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Diary Entries */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Entries</Text>
          {diaryEntries.map((entry) => (
            <View key={entry.id} style={styles.entryCard}>
              <View style={styles.entryHeader}>
                <View style={styles.entryInfo}>
                  <Text style={styles.entryDate}>{entry.date}</Text>
                  <View style={styles.entryLocation}>
                    <MapPin size={14} color="#8E8E93" />
                    <Text style={styles.locationText}>{entry.location}</Text>
                  </View>
                </View>
                <View style={styles.entryActions}>
                  {entry.autoLogged && (
                    <View style={styles.autoLoggedBadge}>
                      <Text style={styles.autoLoggedText}>Auto</Text>
                    </View>
                  )}
                  <TouchableOpacity>
                    <Edit3 size={16} color="#8E8E93" />
                  </TouchableOpacity>
                </View>
              </View>

              <Image source={{ uri: entry.image }} style={styles.entryImage} />

              <View style={styles.entryContent}>
                <Text style={styles.entryNote}>{entry.note}</Text>
                <View style={styles.entryFooter}>
                  <View style={styles.expenseContainer}>
                    <DollarSign size={14} color="#4ECDC4" />
                    <Text style={styles.expenseText}>{entry.expense}</Text>
                  </View>
                  <TouchableOpacity style={styles.heartButton}>
                    <Heart size={16} color="#FF6B6B" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Add Entry Modal */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modal}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowAddModal(false)}>
              <Text style={styles.modalCancel}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>New Entry</Text>
            <TouchableOpacity>
              <Text style={styles.modalDone}>Save</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            <TouchableOpacity style={styles.photoButton}>
              <Camera size={40} color="#8E8E93" />
              <Text style={styles.photoButtonText}>Add Photo</Text>
            </TouchableOpacity>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Location</Text>
              <View style={styles.locationInput}>
                <MapPin size={20} color="#8E8E93" />
                <TextInput
                  style={styles.input}
                  placeholder="Where are you?"
                  placeholderTextColor="#8E8E93"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Notes</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Write about your experience..."
                placeholderTextColor="#8E8E93"
                multiline
                numberOfLines={4}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Expense</Text>
              <View style={styles.expenseInput}>
                <DollarSign size={20} color="#8E8E93" />
                <TextInput
                  style={styles.input}
                  placeholder="0.00"
                  placeholderTextColor="#8E8E93"
                  keyboardType="numeric"
                />
              </View>
            </View>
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
  headerButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  shareButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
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
  summaryCard: {
    backgroundColor: '#F2F2F7',
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
    marginBottom: 16,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0077BE',
  },
  statLabel: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 4,
  },
  storyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#E5E5E7',
  },
  storyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  storyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginLeft: 8,
  },
  storySubtitle: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 16,
  },
  storyButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  storyButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F2F2F7',
    borderRadius: 12,
    paddingVertical: 10,
  },
  storyButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#0077BE',
    marginLeft: 6,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 16,
  },
  entryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 16,
    paddingBottom: 12,
  },
  entryInfo: {},
  entryDate: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 4,
  },
  entryLocation: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 12,
    color: '#8E8E93',
    marginLeft: 4,
  },
  entryActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  autoLoggedBadge: {
    backgroundColor: '#4ECDC4',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  autoLoggedText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  entryImage: {
    width: '100%',
    height: 200,
  },
  entryContent: {
    padding: 16,
  },
  entryNote: {
    fontSize: 14,
    color: '#1C1C1E',
    lineHeight: 20,
    marginBottom: 12,
  },
  entryFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  expenseContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  expenseText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4ECDC4',
    marginLeft: 4,
  },
  heartButton: {
    padding: 4,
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
  photoButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F2F2F7',
    borderRadius: 12,
    paddingVertical: 40,
    marginBottom: 20,
    borderStyle: 'dashed',
    borderWidth: 2,
    borderColor: '#E5E5E7',
  },
  photoButtonText: {
    fontSize: 16,
    color: '#8E8E93',
    marginTop: 8,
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
  locationInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#1C1C1E',
    marginLeft: 8,
  },
  textArea: {
    backgroundColor: '#F2F2F7',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    height: 100,
    textAlignVertical: 'top',
    marginLeft: 0,
  },
  expenseInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});