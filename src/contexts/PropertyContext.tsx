import React, { createContext, useContext, ReactNode, useState } from 'react';
import API from '../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';


interface CreatePropertyData {
  propertyType: 'PG' | 'Room' | 'Flat';
  title: string;
  monthlyRent: number;
  securityDeposit?: number;
  location: string;
  latitude: number;   
  longitude: number; 
  genderPreference: 'Boys' | 'Girls' | 'Unisex';
  description: string;
  amenities: string[];
  photos: {
    uri: string;
    name: string;
    type: string;
  }[];
}

interface PropertyContextType {
  createProperty: (data: CreatePropertyData) => Promise<{
    success: boolean;
    message?: string;
  }>;

  fetchAmenities: () => Promise<void>;
  amenitiesList: {
    _id: string;
    name: string;
  }[];
}


const PropertyContext = createContext<PropertyContextType | undefined>(
  undefined
);

export const PropertyProvider = ({ children }: { children: ReactNode }) => {
    const [amenitiesList, setAmenitiesList] = useState<any[]>([]);


  const createProperty = async (data: CreatePropertyData) => {
    try {
      const formData = new FormData();

      formData.append('propertyType', data.propertyType);
      formData.append('title', data.title);
      formData.append('monthlyRent', String(data.monthlyRent));

      if (data.securityDeposit) {
        formData.append(
          'securityDeposit',
          String(data.securityDeposit)
        );
      }

      formData.append('location', data.location);
      formData.append('latitude', String(data.latitude));
      formData.append('longitude', String(data.longitude));
      formData.append('genderPreference', data.genderPreference);
      formData.append('description', data.description);
      formData.append(
        'amenities',
        JSON.stringify(data.amenities)
      );
      data.photos.forEach(photo => {
  formData.append('photos', {
    uri: photo.uri,
    name: photo.fileName || `photo_${Date.now()}.jpg`,
    type: photo.type,
  } as any);
});

      const token = await AsyncStorage.getItem('authToken');
      console.log("token coming", token);
      await API.post('/api/properties', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
      });

      return { success: true };
    } catch (err: any) {
      return {
        success: false,
        message:
          err.response?.data?.message ||
          'Failed to create property',
      };
    }
  };

    const fetchAmenities = async () => {
        try {
            const res = await API.get('/api/amenities');
            setAmenitiesList(res.data.amenities);
        } catch (error) {
            console.log('Fetch amenities error', error);
        }
    };

  return (
   <PropertyContext.Provider
    value={{
        createProperty,
        fetchAmenities,
        amenitiesList,
    }}
    >
    {children}
    </PropertyContext.Provider>

  );
};

export const useProperty = () => {
  const context = useContext(PropertyContext);
  if (!context) {
    throw new Error(
      'useProperty must be used within PropertyProvider'
    );
  }
  return context;
};
