import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
} from 'react-native';
import {
  Search,
  MapPin,
  Hotel,
  UtensilsCrossed,
  Camera,
  ShoppingBag,
  Sun,
  Shield,
} from 'lucide-react-native';

export default function HomeScreen() {
  const quickButtons = [
    { icon: Hotel, title: 'Hotels', color: '#FF6B6B' },
    { icon: UtensilsCrossed, title: 'Food', color: '#4ECDC4' },
    { icon: Camera, title: 'Attractions', color: '#45B7D1' },
    { icon: ShoppingBag, title: 'Shopping', color: '#96CEB4' },
  ];

  const suggestedTrips = [
    {
      title: 'Paris Weekend',
      image: 'https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=400',
      price: '$1,299',
      duration: '3 days',
    },
    {
      title: 'Tokyo Adventure',
      image: 'https://images.pexels.com/photos/2412603/pexels-photo-2412603.jpeg?auto=compress&cs=tinysrgb&w=400',
      price: '$2,199',
      duration: '7 days',
    },
    {
      title: 'Bali Retreat',
      image: 'https://images.pexels.com/photos/2507007/pexels-photo-2507007.jpeg?auto=compress&cs=tinysrgb&w=400',
      price: '$899',
      duration: '5 days',
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.greeting}>Good morning!</Text>
          <Text style={styles.subGreeting}>Where would you like to explore?</Text>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Search size={20} color="#8E8E93" />
          <TextInput
            style={styles.searchInput}
            placeholder="Enter destination"
            placeholderTextColor="#8E8E93"
          />
        </View>
        <TouchableOpacity style={styles.locationButton}>
          <MapPin size={20} color="#0077BE" />
        </TouchableOpacity>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          {quickButtons.map((button, index) => (
            <TouchableOpacity key={index} style={styles.quickButton}>
              <View style={[styles.quickButtonIcon, { backgroundColor: button.color }]}>
                <button.icon size={24} color="#FFFFFF" />
              </View>
              <Text style={styles.quickButtonText}>{button.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Weather & Safety */}
      <View style={styles.infoCards}>
        <View style={styles.infoCard}>
          <Sun size={24} color="#FF6B6B" />
          <View style={styles.infoCardContent}>
            <Text style={styles.infoCardTitle}>Weather</Text>
            <Text style={styles.infoCardSubtitle}>24°C · Sunny</Text>
          </View>
        </View>
        <View style={styles.infoCard}>
          <Shield size={24} color="#4ECDC4" />
          <View style={styles.infoCardContent}>
            <Text style={styles.infoCardTitle}>Safety</Text>
            <Text style={styles.infoCardSubtitle}>All Clear</Text>
          </View>
        </View>
      </View>

      {/* Suggested Trips */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Suggested Trips</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {suggestedTrips.map((trip, index) => (
            <TouchableOpacity key={index} style={styles.tripCard}>
              <Image source={{ uri: trip.image }} style={styles.tripImage} />
              <View style={styles.tripContent}>
                <Text style={styles.tripTitle}>{trip.title}</Text>
                <Text style={styles.tripDuration}>{trip.duration}</Text>
                <Text style={styles.tripPrice}>{trip.price}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Trending Spots */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Trending Spots</Text>
        <View style={styles.trendingSpots}>
          <TouchableOpacity style={styles.trendingSpot}>
            <Image
              source={{
                uri: 'https://images.pexels.com/photos/1098365/pexels-photo-1098365.jpeg?auto=compress&cs=tinysrgb&w=400',
              }}
              style={styles.trendingImage}
            />
            <View style={styles.trendingOverlay}>
              <Text style={styles.trendingTitle}>Santorini</Text>
              <Text style={styles.trendingSubtitle}>Greek Islands</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.trendingSpot}>
            <Image
              source={{
                uri: 'https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=400',
              }}
              style={styles.trendingImage}
            />
            <View style={styles.trendingOverlay}>
              <Text style={styles.trendingTitle}>Machu Picchu</Text>
              <Text style={styles.trendingSubtitle}>Peru</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    backgroundColor: '#0077BE',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 30,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerContent: {
    alignItems: 'center',
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  subGreeting: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: -20,
    marginBottom: 20,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#1C1C1E',
  },
  locationButton: {
    width: 48,
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 16,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickButton: {
    alignItems: 'center',
    flex: 1,
  },
  quickButtonIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickButtonText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1C1C1E',
  },
  infoCards: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 24,
    gap: 12,
  },
  infoCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
    borderRadius: 12,
    padding: 16,
  },
  infoCardContent: {
    marginLeft: 12,
  },
  infoCardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  infoCardSubtitle: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 2,
  },
  tripCard: {
    width: 200,
    marginRight: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  tripImage: {
    width: '100%',
    height: 120,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  tripContent: {
    padding: 12,
  },
  tripTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 4,
  },
  tripDuration: {
    fontSize: 12,
    color: '#8E8E93',
    marginBottom: 4,
  },
  tripPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0077BE',
  },
  trendingSpots: {
    flexDirection: 'row',
    gap: 12,
  },
  trendingSpot: {
    flex: 1,
    height: 150,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  trendingImage: {
    width: '100%',
    height: '100%',
  },
  trendingOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 12,
  },
  trendingTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  trendingSubtitle: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.9,
  },
});