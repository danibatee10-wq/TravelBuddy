// App.js — Travel Buddy Multi-Screen App
// Pertemuan 9 · React Navigation

import React, { createContext, useContext, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  TouchableOpacity,
  TextInput,
  Image,
  Alert,
  SafeAreaView,
  StatusBar,
  StyleSheet,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';

// ─────────────────────────────────────────────
// 1. DATA — 10 Destinations
// ─────────────────────────────────────────────
const destinations = [
  {
    id: '1',
    name: 'Bali',
    location: 'Indonesia',
    price: 3500000,
    rating: 4.9,
    duration: '5 hari',
    category: 'Beach',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
    description:
      'Bali adalah surga tropis yang memukau dengan pura megah, pantai eksotis, sawah berteras hijau, dan budaya Hindu yang kaya. Nikmati sunset di Tanah Lot dan explore Ubud Art Market.',
    tags: ['Beach', 'Culture', 'Nature'],
  },
  {
    id: '2',
    name: 'Raja Ampat',
    location: 'Papua Barat, Indonesia',
    price: 8500000,
    rating: 5.0,
    duration: '7 hari',
    category: 'Diving',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
    description:
      'Raja Ampat memiliki keanekaragaman hayati laut tertinggi di dunia. Snorkeling dan diving di sini memberikan pengalaman bawah laut yang tak terlupakan.',
    tags: ['Diving', 'Nature', 'Remote'],
  },
  {
    id: '3',
    name: 'Labuan Bajo',
    location: 'Nusa Tenggara Timur, Indonesia',
    price: 5500000,
    rating: 4.8,
    duration: '4 hari',
    category: 'Adventure',
    image: 'https://images.unsplash.com/photo-1612278675615-7b093b07772d?w=800&q=80',
    description:
      'Pintu gerbang menuju Taman Nasional Komodo, rumah bagi komodo — kadal terbesar di dunia. Jelajahi Pink Beach yang unik dan saksikan sunset spektakuler.',
    tags: ['Adventure', 'Wildlife', 'Beach'],
  },
  {
    id: '4',
    name: 'Yogyakarta',
    location: 'Jawa, Indonesia',
    price: 2000000,
    rating: 4.7,
    duration: '3 hari',
    category: 'Culture',
    image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800&q=80',
    description:
      'Kota budaya Jawa yang kaya warisan bersejarah. Kunjungi Candi Borobudur, Prambanan, dan nikmati kuliner gudeg yang khas.',
    tags: ['Culture', 'History', 'Food'],
  },
  {
    id: '5',
    name: 'Lombok',
    location: 'Nusa Tenggara Barat, Indonesia',
    price: 4000000,
    rating: 4.6,
    duration: '5 hari',
    category: 'Beach',
    image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=800&q=80',
    description:
      'Keindahan alam yang masih asri — dari puncak Gunung Rinjani hingga pantai Gili Trawangan yang cantik. Pesona alam dan budaya Sasak memukau.',
    tags: ['Beach', 'Hiking', 'Snorkeling'],
  },
  {
    id: '6',
    name: 'Manado',
    location: 'Sulawesi Utara, Indonesia',
    price: 4500000,
    rating: 4.7,
    duration: '4 hari',
    category: 'Diving',
    image: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=800&q=80',
    description:
      'Bunaken National Marine Park menawarkan diving terbaik di dunia dengan visibility hingga 40 meter dan keanekaragaman biota laut yang luar biasa.',
    tags: ['Diving', 'Nature', 'Marine'],
  },
  {
    id: '7',
    name: 'Danau Toba',
    location: 'Sumatera Utara, Indonesia',
    price: 2500000,
    rating: 4.5,
    duration: '3 hari',
    category: 'Nature',
    image: 'https://images.unsplash.com/photo-1604608672516-5e1bcd8e01e1?w=800&q=80',
    description:
      'Danau vulkanik terbesar di dunia. Di tengahnya terdapat Pulau Samosir yang kaya budaya Batak dan panorama alam yang memukau.',
    tags: ['Nature', 'Culture', 'Lake'],
  },
  {
    id: '8',
    name: 'Bromo',
    location: 'Jawa Timur, Indonesia',
    price: 1800000,
    rating: 4.8,
    duration: '2 hari',
    category: 'Adventure',
    image: 'https://images.unsplash.com/photo-1570641963303-92ce4845ed4c?w=800&q=80',
    description:
      'Saksikan matahari terbit spektakuler dari Penanjakan, lalu turun ke lautan pasir yang luas menuju kawah aktif Gunung Bromo.',
    tags: ['Adventure', 'Volcano', 'Nature'],
  },
  {
    id: '9',
    name: 'Wakatobi',
    location: 'Sulawesi Tenggara, Indonesia',
    price: 7000000,
    rating: 4.9,
    duration: '6 hari',
    category: 'Diving',
    image: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=800&q=80',
    description:
      'Surga bawah laut tersembunyi dengan 750 dari 850 spesies terumbu karang dunia. Salah satu destinasi diving paling biodiversitas di planet ini.',
    tags: ['Diving', 'Remote', 'Marine'],
  },
  {
    id: '10',
    name: 'Flores',
    location: 'Nusa Tenggara Timur, Indonesia',
    price: 5000000,
    rating: 4.7,
    duration: '5 hari',
    category: 'Adventure',
    image: 'https://images.unsplash.com/photo-1518471933542-4c3e4671df5d?w=800&q=80',
    description:
      'Danau Kelimutu dengan tiga kawah berwarna berbeda, kampung adat Wae Rebo, dan desa tradisional Bena — perpaduan alam dan budaya yang memukau.',
    tags: ['Adventure', 'Culture', 'Nature'],
  },
];

const formatPrice = (price) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(price);

// ─────────────────────────────────────────────
// 2. FAVORITES CONTEXT — Global State
// ─────────────────────────────────────────────
const FavoritesContext = createContext();

function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  const addFavorite = (dest) => {
    setFavorites((prev) =>
      prev.find((d) => d.id === dest.id) ? prev : [...prev, dest]
    );
  };

  const removeFavorite = (id) =>
    setFavorites((prev) => prev.filter((d) => d.id !== id));

  const isFavorite = (id) => favorites.some((d) => d.id === id);

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

const useFavorites = () => useContext(FavoritesContext);

// ─────────────────────────────────────────────
// 3. COLORS & STYLES
// ─────────────────────────────────────────────
const C = {
  primary: '#00b894',
  dark: '#1a1a2e',
  bg: '#f7f9fc',
  text: '#2d3436',
  sub: '#636e72',
  white: '#fff',
  danger: '#e74c3c',
  yellow: '#f9ca24',
};

// ─────────────────────────────────────────────
// 4. DESTINATION CARD — Reusable Component
// ─────────────────────────────────────────────
function DestinationCard({ item, onPress }) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const fav = isFavorite(item.id);

  const toggleFav = () =>
    fav ? removeFavorite(item.id) : addFavorite(item);

  return (
    <TouchableOpacity style={cs.card} onPress={onPress} activeOpacity={0.92}>
      <Image source={{ uri: item.image }} style={cs.cardImg} />

      <TouchableOpacity style={cs.favBtn} onPress={toggleFav} activeOpacity={0.8}>
        <Ionicons name={fav ? 'heart' : 'heart-outline'} size={18} color={fav ? C.danger : '#fff'} />
      </TouchableOpacity>

      <View style={cs.categoryBadge}>
        <Text style={cs.categoryText}>{item.category}</Text>
      </View>

      <View style={cs.cardInfo}>
        <Text style={cs.cardName} numberOfLines={1}>{item.name}</Text>
        <View style={cs.row}>
          <Ionicons name="location-outline" size={12} color={C.primary} />
          <Text style={cs.cardLoc}> {item.location}</Text>
        </View>
        <View style={cs.cardFooter}>
          <Text style={cs.cardPrice}>{formatPrice(item.price)}</Text>
          <View style={cs.ratingBadge}>
            <Ionicons name="star" size={11} color={C.yellow} />
            <Text style={cs.ratingText}> {item.rating}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

// ─────────────────────────────────────────────
// 5. HOME SCREEN
// ─────────────────────────────────────────────
const CATEGORIES = ['All', 'Beach', 'Diving', 'Adventure', 'Culture', 'Nature'];

function HomeScreen({ navigation }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? destinations
      : destinations.filter((d) => d.category === activeCategory);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 18, paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => (
          <View>
            {/* Header */}
            <View style={[cs.row, { justifyContent: 'space-between', paddingTop: 20, marginBottom: 20 }]}>
              <View>
                <Text style={{ fontSize: 13, color: C.sub }}>Halo, Traveler! 👋</Text>
                <Text style={cs.pageTitle}>Destinations</Text>
              </View>
              <View style={cs.avatar}>
                <Ionicons name="person" size={20} color={C.primary} />
              </View>
            </View>

            {/* Banner */}
            <View style={cs.banner}>
              <Text style={cs.bannerTitle}>Jelajahi Indonesia 🇮🇩</Text>
              <Text style={cs.bannerSub}>{destinations.length} destinasi menakjubkan</Text>
            </View>

            {/* Category Filter */}
            <Text style={cs.sectionLabel}>Kategori</Text>
            <FlatList
              data={CATEGORIES}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(c) => c}
              contentContainerStyle={{ gap: 8, paddingBottom: 16 }}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[cs.chip, activeCategory === item && cs.chipActive]}
                  onPress={() => setActiveCategory(item)}
                  activeOpacity={0.8}
                >
                  <Text style={[cs.chipText, activeCategory === item && cs.chipTextActive]}>
                    {item}
                  </Text>
                </TouchableOpacity>
              )}
            />
            <Text style={cs.sectionLabel}>
              {activeCategory === 'All' ? 'Semua Destinasi' : activeCategory} ({filtered.length})
            </Text>
          </View>
        )}
        renderItem={({ item }) => (
          <DestinationCard
            item={item}
            onPress={() => navigation.navigate('Detail', { destination: item })}
          />
        )}
      />
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────
// 6. DETAIL SCREEN
// ─────────────────────────────────────────────
function DetailScreen({ route, navigation }) {
  const { destination } = route.params; // ← extract dari route.params
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const fav = isFavorite(destination.id);

  const toggleFav = () => {
    if (fav) {
      removeFavorite(destination.id);
      Alert.alert('Dihapus', `${destination.name} dihapus dari favorit.`);
    } else {
      addFavorite(destination);
      Alert.alert('Ditambahkan! ❤️', `${destination.name} disimpan ke favorit.`);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <View style={{ height: 300, position: 'relative' }}>
          <Image source={{ uri: destination.image }} style={{ width: '100%', height: '100%' }} />
          <View style={StyleSheet.absoluteFill}>
            <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.2)' }} />
          </View>
          <TouchableOpacity style={cs.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={cs.heroFavBtn} onPress={toggleFav}>
            <Ionicons name={fav ? 'heart' : 'heart-outline'} size={22} color={fav ? C.danger : '#fff'} />
          </TouchableOpacity>
          <View style={{ position: 'absolute', bottom: 16, left: 18 }}>
            <Text style={{ fontSize: 28, fontWeight: '900', color: '#fff' }}>{destination.name}</Text>
            <View style={cs.row}>
              <Ionicons name="location" size={13} color="rgba(255,255,255,0.9)" />
              <Text style={{ color: 'rgba(255,255,255,0.9)', marginLeft: 3, fontSize: 13 }}>
                {destination.location}
              </Text>
            </View>
          </View>
        </View>

        <View style={{ padding: 20 }}>
          {/* Stats */}
          <View style={cs.statsRow}>
            <View style={cs.statCard}>
              <Ionicons name="star" size={22} color={C.yellow} />
              <Text style={cs.statVal}>{destination.rating}</Text>
              <Text style={cs.statLbl}>Rating</Text>
            </View>
            <View style={cs.statDivider} />
            <View style={cs.statCard}>
              <Ionicons name="time-outline" size={22} color={C.primary} />
              <Text style={cs.statVal}>{destination.duration}</Text>
              <Text style={cs.statLbl}>Durasi</Text>
            </View>
            <View style={cs.statDivider} />
            <View style={cs.statCard}>
              <Ionicons name="pricetag-outline" size={22} color="#a29bfe" />
              <Text style={[cs.statVal, { fontSize: 11 }]} numberOfLines={1}>
                {formatPrice(destination.price)}
              </Text>
              <Text style={cs.statLbl}>Mulai dari</Text>
            </View>
          </View>

          {/* Tags */}
          <View style={[cs.row, { flexWrap: 'wrap', gap: 8, marginBottom: 20 }]}>
            {destination.tags.map((t) => (
              <View key={t} style={cs.tag}>
                <Text style={cs.tagText}>#{t}</Text>
              </View>
            ))}
          </View>

          {/* Description */}
          <Text style={cs.sectionLabel}>Tentang Destinasi</Text>
          <Text style={{ fontSize: 14, color: C.sub, lineHeight: 22, marginBottom: 20 }}>
            {destination.description}
          </Text>

          {/* Included */}
          <Text style={cs.sectionLabel}>Yang Termasuk</Text>
          {['Akomodasi hotel bintang 3-4', 'Transportasi lokal', 'Tour guide profesional', 'Tiket masuk wisata utama'].map((inc, i) => (
            <View key={i} style={[cs.row, { marginBottom: 10, gap: 10 }]}>
              <View style={cs.checkCircle}>
                <Ionicons name="checkmark" size={13} color="#fff" />
              </View>
              <Text style={{ fontSize: 14, color: C.text }}>{inc}</Text>
            </View>
          ))}

          {/* Buttons */}
          <TouchableOpacity style={cs.bookBtn} activeOpacity={0.85}>
            <Ionicons name="airplane" size={18} color="#fff" />
            <Text style={cs.bookBtnText}>Book Sekarang</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[cs.favBtnOutline, fav && { backgroundColor: C.danger, borderColor: C.danger }]}
            onPress={toggleFav}
            activeOpacity={0.85}
          >
            <Ionicons name={fav ? 'heart' : 'heart-outline'} size={18} color={fav ? '#fff' : C.danger} />
            <Text style={[cs.favBtnOutlineText, fav && { color: '#fff' }]}>
              {fav ? 'Hapus dari Favorit' : 'Tambah ke Favorit'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────
// 7. SEARCH SCREEN (dengan nested Stack)
// ─────────────────────────────────────────────
function SearchScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);

  const results = destinations.filter(
    (d) =>
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.location.toLowerCase().includes(query.toLowerCase()) ||
      d.category.toLowerCase().includes(query.toLowerCase()) ||
      d.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <FlatList
        data={query.length > 0 ? results : []}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 18, paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={() => (
          <View>
            <Text style={[cs.pageTitle, { marginTop: 20 }]}>Cari Destinasi</Text>
            <Text style={{ color: C.sub, marginBottom: 16, fontSize: 13 }}>Temukan tempat impianmu</Text>

            {/* Search Input */}
            <View style={[cs.searchBox, focused && { borderColor: C.primary }]}>
              <Ionicons name="search-outline" size={20} color={focused ? C.primary : C.sub} />
              <TextInput
                style={{ flex: 1, fontSize: 15, color: C.text, marginLeft: 8 }}
                placeholder="Cari nama, lokasi, kategori..."
                placeholderTextColor={C.sub}
                value={query}
                onChangeText={setQuery}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                returnKeyType="search"
                autoCorrect={false}
              />
              {query.length > 0 && (
                <TouchableOpacity onPress={() => setQuery('')}>
                  <Ionicons name="close-circle" size={18} color={C.sub} />
                </TouchableOpacity>
              )}
            </View>

            {query.length === 0 ? (
              <View style={{ alignItems: 'center', paddingVertical: 40 }}>
                <Ionicons name="earth-outline" size={64} color="#dfe6e9" />
                <Text style={{ fontSize: 17, fontWeight: '800', color: C.dark, marginTop: 16 }}>
                  Cari Destinasi
                </Text>
                <Text style={{ color: C.sub, marginTop: 8, textAlign: 'center' }}>
                  Ketik nama kota, pulau, atau kategori wisata
                </Text>
                <Text style={{ color: C.sub, marginTop: 20, fontWeight: '700', fontSize: 13 }}>Coba cari:</Text>
                <View style={[cs.row, { flexWrap: 'wrap', gap: 8, marginTop: 10, justifyContent: 'center' }]}>
                  {['Bali', 'Diving', 'Beach', 'Adventure'].map((s) => (
                    <TouchableOpacity key={s} style={cs.suggestionChip} onPress={() => setQuery(s)}>
                      <Text style={{ color: '#fff', fontWeight: '700', fontSize: 13 }}>{s}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            ) : results.length === 0 ? (
              <View style={{ alignItems: 'center', paddingVertical: 40 }}>
                <Ionicons name="search-outline" size={64} color="#dfe6e9" />
                <Text style={{ fontSize: 17, fontWeight: '800', color: C.dark, marginTop: 16 }}>
                  Tidak ditemukan
                </Text>
                <Text style={{ color: C.sub, marginTop: 8 }}>Coba kata kunci lain</Text>
              </View>
            ) : (
              <Text style={{ color: C.sub, marginBottom: 12, fontWeight: '600' }}>
                {results.length} hasil untuk "{query}"
              </Text>
            )}
          </View>
        )}
        renderItem={({ item }) => (
          <DestinationCard
            item={item}
            onPress={() => navigation.navigate('SearchDetail', { destination: item })}
          />
        )}
      />
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────
// 8. FAVORITES SCREEN
// ─────────────────────────────────────────────
function FavoritesScreen({ navigation }) {
  const { favorites } = useFavorites();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          { paddingHorizontal: 18, paddingBottom: 30 },
          favorites.length === 0 && { flex: 1 },
        ]}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => (
          <View style={[cs.row, { justifyContent: 'space-between', alignItems: 'center', paddingTop: 20, marginBottom: 20 }]}>
            <View>
              <Text style={cs.pageTitle}>Favoritku</Text>
              {favorites.length > 0 && (
                <Text style={{ color: C.sub, fontSize: 13, marginTop: 2 }}>
                  {favorites.length} destinasi tersimpan ❤️
                </Text>
              )}
            </View>
            {favorites.length > 0 && (
              <View style={cs.favCountBadge}>
                <Text style={{ color: '#fff', fontSize: 18, fontWeight: '900' }}>{favorites.length}</Text>
              </View>
            )}
          </View>
        )}
        ListEmptyComponent={() => (
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 80 }}>
            <Ionicons name="heart-outline" size={80} color="#dfe6e9" />
            <Text style={{ fontSize: 20, fontWeight: '800', color: C.dark, marginTop: 20 }}>
              Belum Ada Favorit
            </Text>
            <Text style={{ color: C.sub, textAlign: 'center', marginTop: 10, lineHeight: 22 }}>
              Tap ikon ❤️ di destinasi yang kamu suka untuk menyimpannya di sini.
            </Text>
            <TouchableOpacity
              style={[cs.bookBtn, { marginTop: 28 }]}
              onPress={() => navigation.getParent()?.navigate('HomeTab')}
            >
              <Ionicons name="compass-outline" size={18} color="#fff" />
              <Text style={cs.bookBtnText}>Jelajahi Destinasi</Text>
            </TouchableOpacity>
          </View>
        )}
        renderItem={({ item }) => (
          <DestinationCard
            item={item}
            onPress={() => navigation.navigate('FavDetail', { destination: item })}
          />
        )}
      />
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────
// 9. NAVIGATORS
// ─────────────────────────────────────────────
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Home Stack: HomeScreen → DetailScreen
function HomeStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain" component={HomeScreen} />
      <Stack.Screen name="Detail" component={DetailScreen} />
    </Stack.Navigator>
  );
}

// Search Stack (nested): SearchScreen → DetailScreen  ← BONUS nested navigation
function SearchStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SearchMain" component={SearchScreen} />
      <Stack.Screen name="SearchDetail" component={DetailScreen} />
    </Stack.Navigator>
  );
}

// Favorites Stack: FavoritesScreen → DetailScreen
function FavStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="FavMain" component={FavoritesScreen} />
      <Stack.Screen name="FavDetail" component={DetailScreen} />
    </Stack.Navigator>
  );
}

// Favorites tab icon dengan badge counter ← BONUS
function FavTabIcon({ color, size, focused }) {
  const { favorites } = useFavorites();
  return (
    <View>
      <Ionicons name={focused ? 'heart' : 'heart-outline'} size={size} color={color} />
      {favorites.length > 0 && (
        <View style={cs.tabBadge}>
          <Text style={cs.tabBadgeText}>{favorites.length}</Text>
        </View>
      )}
    </View>
  );
}

// Bottom Tab Navigator
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: C.primary,
        tabBarInactiveTintColor: '#b2bec3',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 0,
          elevation: 20,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.08,
          shadowRadius: 16,
          height: 65,
          paddingBottom: 10,
          paddingTop: 6,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '700' },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? 'home' : 'home-outline'} size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="SearchTab"
        component={SearchStackNavigator}
        options={{
          title: 'Search',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? 'search' : 'search-outline'} size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="FavoritesTab"
        component={FavStackNavigator}
        options={{
          title: 'Favorites',
          tabBarIcon: (props) => <FavTabIcon {...props} />,
        }}
      />
    </Tab.Navigator>
  );
}

// ─────────────────────────────────────────────
// 10. ROOT APP
// ─────────────────────────────────────────────
export default function App() {
  return (
    <FavoritesProvider>
      <NavigationContainer>
        <TabNavigator />
      </NavigationContainer>
    </FavoritesProvider>
  );
}

// ─────────────────────────────────────────────
// 11. STYLESHEET
// ─────────────────────────────────────────────
const cs = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  pageTitle: { fontSize: 28, fontWeight: '900', color: C.dark, letterSpacing: -0.5 },
  sectionLabel: { fontSize: 15, fontWeight: '800', color: C.dark, marginBottom: 12 },

  // Banner
  banner: {
    backgroundColor: C.primary,
    borderRadius: 20,
    padding: 22,
    marginBottom: 24,
  },
  bannerTitle: { fontSize: 19, fontWeight: '800', color: '#fff', marginBottom: 6 },
  bannerSub: { fontSize: 13, color: 'rgba(255,255,255,0.85)' },

  // Avatar
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#e8faf5',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: C.primary,
  },

  // Category chips
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderWidth: 1.5,
    borderColor: '#dfe6e9',
  },
  chipActive: { backgroundColor: C.primary, borderColor: C.primary },
  chipText: { fontSize: 13, fontWeight: '600', color: C.sub },
  chipTextActive: { color: '#fff' },

  // Card
  card: {
    backgroundColor: C.white,
    borderRadius: 20,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    overflow: 'hidden',
  },
  cardImg: { width: '100%', height: 200, backgroundColor: '#dfe6e9' },
  favBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderRadius: 20,
    padding: 6,
  },
  categoryBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: C.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  categoryText: { color: '#fff', fontSize: 11, fontWeight: '700', letterSpacing: 0.4 },
  cardInfo: { padding: 14 },
  cardName: { fontSize: 17, fontWeight: '800', color: C.dark, marginBottom: 5 },
  cardLoc: { fontSize: 12, color: C.sub },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  cardPrice: { fontSize: 14, fontWeight: '700', color: C.primary },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff9e6',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  ratingText: { fontSize: 12, fontWeight: '700', color: C.yellow },

  // Detail
  backBtn: {
    position: 'absolute',
    top: 50,
    left: 16,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 20,
    padding: 8,
  },
  heroFavBtn: {
    position: 'absolute',
    top: 50,
    right: 16,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 20,
    padding: 8,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
    alignItems: 'center',
  },
  statCard: { flex: 1, alignItems: 'center', gap: 4 },
  statDivider: { width: 1, height: 50, backgroundColor: '#f0f0f0' },
  statVal: { fontSize: 13, fontWeight: '800', color: C.dark, textAlign: 'center' },
  statLbl: { fontSize: 11, color: C.sub, textAlign: 'center' },
  tag: {
    backgroundColor: '#e8faf5',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#b2dfdb',
  },
  tagText: { color: C.primary, fontSize: 12, fontWeight: '700' },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: C.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookBtn: {
    backgroundColor: C.primary,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 24,
    marginBottom: 12,
  },
  bookBtnText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  favBtnOutline: {
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    borderWidth: 2,
    borderColor: C.danger,
    marginBottom: 30,
  },
  favBtnOutlineText: { color: C.danger, fontSize: 16, fontWeight: '800' },

  // Search
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  suggestionChip: {
    backgroundColor: C.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },

  // Favorites
  favCountBadge: {
    backgroundColor: C.danger,
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Tab badge
  tabBadge: {
    position: 'absolute',
    top: -4,
    right: -8,
    backgroundColor: C.danger,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
  },
  tabBadgeText: { color: '#fff', fontSize: 9, fontWeight: '900' },
});