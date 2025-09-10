import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';
import {
  Search,
  Filter,
  Hotel,
  UtensilsCrossed,
  Camera,
  Hospital,
  Shield,
  Calendar,
  Star,
  MapPin,
  Navigation,
} from 'lucide-react-native';

export default function NearbyScreen() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', title: 'All', icon: Filter },
    { id: 'hotels', title: 'Hotels', icon: Hotel },
    { id: 'food', title: 'Food', icon: UtensilsCrossed },
    { id: 'places', title: 'Places', icon: Camera },
    { id: 'hospital', title: 'Hospital', icon: Hospital },
    { id: 'police', title: 'Police', icon: Shield },
    { id: 'events', title: 'Events', icon: Calendar },
  ];

  const nearbyPlaces = [
    {
      id: 1,
      name: 'The Grand Hotel',
      type: 'Hotel',
      image: 'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.8,
      distance: '0.5 km',
      price: '$120/night',
      description: 'Luxury hotel in city center',
    },
    {
      id: 2,
      name: 'Local Bistro',
      type: 'Restaurant',
      image: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.5,
      distance: '0.2 km',
      price: '$$',
      description: 'Authentic local cuisine',
    },
    {
      id: 3,
      name: 'City Museum',
      type: 'Attraction',
      image: 'https://images.pexels.com/photos/1578662/pexels-photo-1578662.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.7,
      distance: '1.2 km',
      price: '$15',
      description: 'Historical artifacts and art',
    },
    {
      id: 4,
      name: 'Central Hospital',
      type: 'Hospital',
      image: 'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.2,
      distance: '0.8 km',
      price: 'Emergency',
      description: '24/7 emergency services',
    },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Nearby Places</Text>
        <TouchableOpacity style={styles.navigationButton}>
          <Navigation size={20} color="#0077BE" />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Search size={20} color="#8E8E93" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search nearby places..."
            placeholderTextColor="#8E8E93"
          />
        </View>
      </View>

      {/* Map Placeholder */}
      <View style={styles.mapContainer}>
        <View style={styles.mapPlaceholder}>
          <MapPin size={40} color="#0077BE" />
          <Text style={styles.mapText}>Interactive Map View</Text>
          <Text style={styles.mapSubtext}>Tap to explore places on map</Text>
        </View>
      </View>

      {/* Filters */}
      <View style={styles.filtersContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter.id}
              style={[
                styles.filterButton,
                activeFilter === filter.id && styles.activeFilterButton,
              ]}
              onPress={() => setActiveFilter(filter.id)}
            >
              <filter.icon
                size={16}
                color={activeFilter === filter.id ? '#FFFFFF' : '#8E8E93'}
              />
              <Text
                style={[
                  styles.filterText,
                  activeFilter === filter.id && styles.activeFilterText,
                ]}
              >
                {filter.title}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Places List */}
      <ScrollView style={styles.placesList} showsVerticalScrollIndicator={false}>
        {nearbyPlaces.map((place) => (
          <TouchableOpacity key={place.id} style={styles.placeCard}>
            <Image source={{ uri: place.image }} style={styles.placeImage} />
            <View style={styles.placeContent}>
              <View style={styles.placeHeader}>
                <Text style={styles.placeName}>{place.name}</Text>
                <View style={styles.ratingContainer}>
                  <Star size={14} color="#FFD700" fill="#FFD700" />
                  <Text style={styles.rating}>{place.rating}</Text>
                </View>
              </View>
              <Text style={styles.placeType}>{place.type}</Text>
              <Text style={styles.placeDescription}>{place.description}</Text>
              <View style={styles.placeFooter}>
                <View style={styles.distanceContainer}>
                  <MapPin size={14} color="#8E8E93" />
                  <Text style={styles.distance}>{place.distance}</Text>
                </View>
                <Text style={styles.price}>{place.price}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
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
  navigationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 44,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#1C1C1E',
  },
  mapContainer: {
    height: 150,
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  mapPlaceholder: {
    flex: 1,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
    marginTop: 8,
  },
  mapSubtext: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 4,
  },
  filtersContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
  },
  activeFilterButton: {
    backgroundColor: '#0077BE',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#8E8E93',
    marginLeft: 6,
  },
  activeFilterText: {
    color: '#FFFFFF',
  },
  placesList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  placeCard: {
    flexDirection: 'row',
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
  placeImage: {
    width: 100,
    height: 100,
  },
  placeContent: {
    flex: 1,
    padding: 12,
  },
  placeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  placeName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1C1C1E',
    flex: 1,
    marginRight: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1C1C1E',
    marginLeft: 4,
  },
  placeType: {
    fontSize: 12,
    color: '#0077BE',
    fontWeight: '500',
    marginBottom: 4,
  },
  placeDescription: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 8,
  },
  placeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  distanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  distance: {
    fontSize: 12,
    color: '#8E8E93',
    marginLeft: 4,
  },
  price: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0077BE',
  },
});