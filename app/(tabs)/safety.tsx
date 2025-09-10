import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import { TriangleAlert as AlertTriangle, Phone, MapPin, Shield, Heart, Navigation, PhoneCall, MessageCircle, Users, Clock } from 'lucide-react-native';

export default function SafetyScreen() {
  const [sosActive, setSosActive] = useState(false);

  const emergencyContacts = [
    { id: 1, name: 'John Doe', relation: 'Emergency Contact', phone: '+1-555-0123' },
    { id: 2, name: 'Jane Smith', relation: 'Family', phone: '+1-555-0456' },
  ];

  const nearbyEmergency = [
    {
      id: 1,
      name: 'City General Hospital',
      type: 'Hospital',
      distance: '0.8 km',
      phone: '+1-555-HELP',
      address: '123 Medical Center Dr',
      icon: Heart,
      color: '#FF6B6B',
    },
    {
      id: 2,
      name: 'Police Station 5th Precinct',
      type: 'Police',
      distance: '1.2 km',
      phone: '+1-555-POLICE',
      address: '456 Safety Blvd',
      icon: Shield,
      color: '#0077BE',
    },
  ];

  const helplines = [
    { country: 'USA', emergency: '911', police: '911', medical: '911' },
    { country: 'UK', emergency: '999', police: '999', medical: '999' },
    { country: 'France', emergency: '112', police: '17', medical: '15' },
    { country: 'Germany', emergency: '112', police: '110', medical: '112' },
  ];

  const handleSOS = () => {
    if (!sosActive) {
      Alert.alert(
        'Emergency SOS',
        'This will share your location with your emergency contacts. Continue?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Send SOS',
            style: 'destructive',
            onPress: () => {
              setSosActive(true);
              // In a real app, this would send location to emergency contacts
              setTimeout(() => setSosActive(false), 10000);
            },
          },
        ]
      );
    }
  };

  const callNumber = (phoneNumber: string) => {
    Linking.openURL(`tel:${phoneNumber}`);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Safety Center</Text>
        <View style={styles.statusIndicator}>
          <View style={[styles.statusDot, { backgroundColor: '#4ECDC4' }]} />
          <Text style={styles.statusText}>Safe Area</Text>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* SOS Button */}
        <View style={styles.sosSection}>
          <TouchableOpacity
            style={[styles.sosButton, sosActive && styles.sosButtonActive]}
            onPress={handleSOS}
            disabled={sosActive}
          >
            <View style={styles.sosButtonContent}>
              <AlertTriangle
                size={40}
                color="#FFFFFF"
                fill={sosActive ? '#FFFFFF' : 'transparent'}
              />
              <Text style={styles.sosButtonText}>
                {sosActive ? 'SOS SENT' : 'SOS'}
              </Text>
              <Text style={styles.sosButtonSubtext}>
                {sosActive ? 'Location shared' : 'Tap for emergency'}
              </Text>
            </View>
          </TouchableOpacity>
          {sosActive && (
            <View style={styles.sosActiveStatus}>
              <Clock size={16} color="#FF6B6B" />
              <Text style={styles.sosActiveText}>
                Emergency contacts notified with your location
              </Text>
            </View>
          )}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity
              style={styles.quickAction}
              onPress={() => callNumber('911')}
            >
              <PhoneCall size={24} color="#FF6B6B" />
              <Text style={styles.quickActionText}>Call 911</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction}>
              <MessageCircle size={24} color="#0077BE" />
              <Text style={styles.quickActionText}>Text Location</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction}>
              <Navigation size={24} color="#4ECDC4" />
              <Text style={styles.quickActionText}>Share Location</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Emergency Contacts */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Emergency Contacts</Text>
            <TouchableOpacity>
              <Users size={20} color="#0077BE" />
            </TouchableOpacity>
          </View>
          {emergencyContacts.map((contact) => (
            <TouchableOpacity
              key={contact.id}
              style={styles.contactCard}
              onPress={() => callNumber(contact.phone)}
            >
              <View style={styles.contactInfo}>
                <Text style={styles.contactName}>{contact.name}</Text>
                <Text style={styles.contactRelation}>{contact.relation}</Text>
              </View>
              <TouchableOpacity
                style={styles.callButton}
                onPress={() => callNumber(contact.phone)}
              >
                <Phone size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>

        {/* Nearby Emergency Services */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nearby Emergency Services</Text>
          {nearbyEmergency.map((service) => (
            <View key={service.id} style={styles.serviceCard}>
              <View style={[styles.serviceIcon, { backgroundColor: service.color }]}>
                <service.icon size={24} color="#FFFFFF" />
              </View>
              <View style={styles.serviceInfo}>
                <Text style={styles.serviceName}>{service.name}</Text>
                <Text style={styles.serviceType}>{service.type}</Text>
                <Text style={styles.serviceAddress}>{service.address}</Text>
                <View style={styles.serviceDistance}>
                  <MapPin size={12} color="#8E8E93" />
                  <Text style={styles.distanceText}>{service.distance}</Text>
                </View>
              </View>
              <TouchableOpacity
                style={styles.serviceCallButton}
                onPress={() => callNumber(service.phone)}
              >
                <Phone size={16} color="#0077BE" />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* International Helplines */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>International Emergency Numbers</Text>
          {helplines.map((country, index) => (
            <View key={index} style={styles.helplineCard}>
              <Text style={styles.countryName}>{country.country}</Text>
              <View style={styles.helplineNumbers}>
                <View style={styles.helplineItem}>
                  <Text style={styles.helplineLabel}>Emergency:</Text>
                  <TouchableOpacity onPress={() => callNumber(country.emergency)}>
                    <Text style={styles.helplineNumber}>{country.emergency}</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.helplineItem}>
                  <Text style={styles.helplineLabel}>Police:</Text>
                  <TouchableOpacity onPress={() => callNumber(country.police)}>
                    <Text style={styles.helplineNumber}>{country.police}</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.helplineItem}>
                  <Text style={styles.helplineLabel}>Medical:</Text>
                  <TouchableOpacity onPress={() => callNumber(country.medical)}>
                    <Text style={styles.helplineNumber}>{country.medical}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Safety Tips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Safety Tips</Text>
          <View style={styles.tipsContainer}>
            <View style={styles.tipCard}>
              <Shield size={20} color="#4ECDC4" />
              <View style={styles.tipContent}>
                <Text style={styles.tipTitle}>Stay Connected</Text>
                <Text style={styles.tipText}>
                  Share your location with trusted contacts when exploring new places
                </Text>
              </View>
            </View>
            <View style={styles.tipCard}>
              <MapPin size={20} color="#FF6B6B" />
              <View style={styles.tipContent}>
                <Text style={styles.tipTitle}>Know Your Location</Text>
                <Text style={styles.tipText}>
                  Always be aware of your current address and nearby landmarks
                </Text>
              </View>
            </View>
            <View style={styles.tipCard}>
              <Phone size={20} color="#0077BE" />
              <View style={styles.tipContent}>
                <Text style={styles.tipTitle}>Emergency Numbers</Text>
                <Text style={styles.tipText}>
                  Save local emergency numbers before traveling to new countries
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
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
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#4ECDC4',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  sosSection: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 32,
  },
  sosButton: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#FF6B6B',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FF6B6B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  sosButtonActive: {
    backgroundColor: '#FF3B30',
    shadowColor: '#FF3B30',
  },
  sosButtonContent: {
    alignItems: 'center',
  },
  sosButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 8,
  },
  sosButtonSubtext: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.9,
    marginTop: 4,
    textAlign: 'center',
  },
  sosActiveStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#FFE5E5',
    borderRadius: 20,
  },
  sosActiveText: {
    fontSize: 14,
    color: '#FF6B6B',
    marginLeft: 6,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 16,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  quickAction: {
    alignItems: 'center',
    flex: 1,
  },
  quickActionText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1C1C1E',
    marginTop: 8,
    textAlign: 'center',
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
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
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  contactRelation: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 2,
  },
  callButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#0077BE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  serviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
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
  serviceIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  serviceType: {
    fontSize: 12,
    color: '#0077BE',
    fontWeight: '500',
    marginTop: 2,
  },
  serviceAddress: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 4,
  },
  serviceDistance: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  distanceText: {
    fontSize: 12,
    color: '#8E8E93',
    marginLeft: 4,
  },
  serviceCallButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  helplineCard: {
    backgroundColor: '#F2F2F7',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  countryName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 8,
  },
  helplineNumbers: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  helplineItem: {
    alignItems: 'center',
  },
  helplineLabel: {
    fontSize: 12,
    color: '#8E8E93',
    marginBottom: 4,
  },
  helplineNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0077BE',
  },
  tipsContainer: {
    gap: 12,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F2F2F7',
    borderRadius: 12,
    padding: 16,
  },
  tipContent: {
    flex: 1,
    marginLeft: 12,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 4,
  },
  tipText: {
    fontSize: 12,
    color: '#8E8E93',
    lineHeight: 16,
  },
});