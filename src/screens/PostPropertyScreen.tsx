import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useProperty } from '../contexts/PropertyContext';
import { launchImageLibrary } from 'react-native-image-picker';
import OSMMapPicker from '../components/OSMMapPicker';

export default function PostPropertyScreen({ navigation }: any) {
  const [propertyType, setPropertyType] = useState('PG');
  const [gender, setGender] = useState('Boys');
  const [coords, setCoords] = useState<{lat: number; lng: number} | null>(null);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const { createProperty, fetchAmenities, amenitiesList } = useProperty();
  const searchTimeout = useRef<NodeJS.Timeout | null>(null);

  const [title, setTitle] = useState('');
  const [monthlyRent, setMonthlyRent] = useState('');
  const [securityDeposit, setSecurityDeposit] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [amenities, setAmenities] = useState<string[]>([]);
  const [photos, setPhotos] = useState<any[]>([]);
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);


    useEffect(() => {
        fetchAmenities();
    }, []);


 const toggleAmenity = (item: any) => {
  setAmenities(prev =>
    prev.includes(item._id)
      ? prev.filter(a => a !== item._id)
      : [...prev, item._id],
  );
};





  const pickImages = () => {
  launchImageLibrary(
    {
      mediaType: 'photo',
      selectionLimit: 0, // 👈 allows multiple images
    },
    response => {
      if (response.didCancel || response.errorCode) return;

      if (response.assets) {
        setPhotos(prev => [...prev, ...response.assets]);
      }
    },
  );
};


  const handlePostProperty = async () => {
    if (
      !propertyType ||
      !title ||
      !monthlyRent ||
      !location ||
      !gender ||
      !description ||
      photos.length === 0
    ) {
      alert('Please fill all required fields and add at least one photo');
      return;
    }

    if (!coords) {
      alert('Please select location on map');
      return;
    }


    const res = await createProperty({
  propertyType,
  title,
  monthlyRent: Number(monthlyRent),
  securityDeposit: securityDeposit ? Number(securityDeposit) : undefined,
  location,
  latitude: coords.lat,
  longitude: coords.lng,
  genderPreference: gender,
  description,
  amenities,
  photos,
});


    if (res.success) {
      alert('Property posted successfully');
      navigation.goBack();
    } else {
      alert(res.message);
    }
  };

    const searchLocation = async (text: string) => {
  setLocation(text);

  if (searchTimeout.current) {
    clearTimeout(searchTimeout.current);
  }

  searchTimeout.current = setTimeout(async () => {
    if (text.length < 3) {
      setSuggestions([]);
      return;
    }

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=8&q=${encodeURIComponent(
          text
        )}`
      );

      const data = await res.json();

      setSuggestions(data || []);

      // 👇 AUTO MOVE MAP when user types full address
      if (data && data.length === 1) {
        setCoords({
          lat: parseFloat(data[0].lat),
          lng: parseFloat(data[0].lon),
        });
      }
    } catch (err) {
      setSuggestions([]);
    }
  }, 600);
};






  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.close}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Post Your Property</Text>
      </View>

      <Text style={styles.label}>Property Type</Text>
      <View style={styles.row}>
        {['PG', 'Room', 'Flat'].map(type => (
          <TouchableOpacity
            key={type}
            style={[
              styles.optionBox,
              propertyType === type && styles.activeBox,
            ]}
            onPress={() => setPropertyType(type)}
          >
            <Text
              style={[
                styles.optionText,
                propertyType === type && styles.activeText,
              ]}
            >
              {type}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Property Title */}
      <Text style={styles.label}>Property Title</Text>
      <TextInput
        placeholder="e.g., Spacious PG in Koramangala"
        style={styles.input}
        value={title}
        onChangeText={setTitle}
      />

      {/* Monthly Rent */}
      <Text style={styles.label}>Monthly Rent (₹)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={monthlyRent}
        onChangeText={setMonthlyRent}
      />

      {/* Security Deposit */}
      <Text style={styles.label}>Security / Advance (₹)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={securityDeposit}
        onChangeText={setSecurityDeposit}
      />

      {/* Location */}
      <Text style={styles.label}>Location</Text>
      <TextInput
        placeholder="Enter full address"
        style={styles.input}
        value={location}
        onChangeText={searchLocation}
      />
      <TouchableOpacity
  onPress={async () => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
          location
        )}`
      );
      const data = await res.json();

      if (data.length > 0) {
        setCoords({
          lat: parseFloat(data[0].lat),
          lng: parseFloat(data[0].lon),
        });
      } else {
        alert('Location not found. Please select on map.');
      }
    } catch {
      alert('Location search failed');
    }
  }}
>
  <Text style={{ color: '#2F66F3', marginTop: 6 }}>
    📍 Locate on Map
  </Text>
</TouchableOpacity>

      {suggestions.length > 0 && (
  <View style={styles.suggestionBox}>
    {suggestions.length > 0 && (
  <View style={styles.suggestionBox}>
    {suggestions.map(item => (
      <TouchableOpacity
        key={item.place_id}
        style={styles.suggestionItem}
        onPress={() => {
          setLocation(item.display_name);
          setCoords({
            lat: parseFloat(item.lat),
            lng: parseFloat(item.lon),
          });
          setSuggestions([]);
        }}
      >
        <Text style={styles.suggestionText}>
          {item.display_name}
        </Text>
        {item.address?.city && (
          <Text style={styles.suggestionSubText}>
            {item.address.city}, {item.address.state}
          </Text>
        )}
      </TouchableOpacity>
    ))}
  </View>
)}

  </View>
)}


      <OSMMapPicker
  center={coords || undefined}
  onSelect={(lat, lng, address) => {
    setLocation(address);
    setCoords({ lat, lng });
  }}
/>



      {/* Gender Preference */}
      <Text style={styles.label}>Gender Preference</Text>
      <View style={styles.row}>
        {['Boys', 'Girls', 'Unisex'].map(item => (
          <TouchableOpacity
            key={item}
            style={[styles.optionBox, gender === item && styles.activeBox]}
            onPress={() => setGender(item)}
          >
            <Text
              style={[styles.optionText, gender === item && styles.activeText]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Amenities */}
<Text style={styles.label}>Amenities</Text>
<View style={styles.rowWrap}>
  {amenitiesList.map(item => (
  <TouchableOpacity
    key={item._id}
    style={[
      styles.amenityBox,
      amenities.includes(item._id) && styles.activeBox,
    ]}
    onPress={() => toggleAmenity(item)}
  >
    <Text
      style={[
        styles.optionText,
        amenities.includes(item._id) && styles.activeText,
      ]}
    >
      {item.name}
    </Text>
  </TouchableOpacity>
))}

</View>


      {/* Upload Photos */}
      <Text style={styles.label}>Upload Photos</Text>
      <TouchableOpacity style={styles.uploadBox} onPress={pickImages}>
        <Text style={styles.camera}>📷</Text>
        <Text style={styles.uploadText}>
            {photos.length > 0 ? `${photos.length} Photos Added` : 'Add Photo'}
        </Text>
      </TouchableOpacity>

      {/* Description */}
      <Text style={styles.label}>Description</Text>
      <TextInput
        multiline
        style={[styles.input, styles.textArea]}
        placeholder="Describe your property, amenities, nearby places..."
        value={description}
        onChangeText={setDescription}
      />

      {/* Submit */}
      <TouchableOpacity style={styles.button} onPress={handlePostProperty}>
        <Text style={styles.buttonText}>Post Property</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  suggestionBox: {
  borderWidth: 1,
  borderColor: '#E5E7EB',
  borderRadius: 10,
  marginTop: 4,
  backgroundColor: '#FFF',
},

suggestionItem: {
  padding: 12,
  borderBottomWidth: 1,
  borderBottomColor: '#E5E7EB',
},
suggestionSubText: {
  fontSize: 11,
  color: '#6B7280',
},

suggestionText: {
  fontSize: 13,
  color: '#374151',
},

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },

  close: {
    fontSize: 20,
    marginRight: 10,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },

  label: {
    fontSize: 13,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
    marginTop: 18,
  },

  row: {
    flexDirection: 'row',
    gap: 10,
  },

  optionBox: {
    flex: 1,
    height: 44,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  activeBox: {
    borderColor: '#2F66F3',
    backgroundColor: '#EEF3FF',
  },

  optionText: {
    color: '#6B7280',
    fontSize: 14,
  },

  activeText: {
    color: '#2F66F3',
    fontWeight: '600',
  },

  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 14,
    backgroundColor: '#FFFFFF',
  },

  uploadBox: {
    width: 120,
    height: 120,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#E5E7EB',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  camera: {
    fontSize: 24,
  },

  uploadText: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },

  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },

  button: {
    backgroundColor: '#2F66F3',
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 30,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },

  rowWrap: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: 10,
},

amenityBox: {
  paddingHorizontal: 14,
  height: 38,
  borderWidth: 1,
  borderColor: '#E5E7EB',
  borderRadius: 20,
  justifyContent: 'center',
  alignItems: 'center',
},

});
