export interface HouseInputs {
  location: string;
  latitude: number;
  longitude: number;
  areaSqft: number;
  bedrooms: number;
  bathrooms: number;
  ageOfHouse: number;
  distanceToCityCenter: number;
  distanceToMetro: number;
  distanceToSchool: number;
  distanceToHospital: number;
  parking: boolean;
  propertyType: 'Apartment' | 'Villa' | 'Independent House';
}

export interface PredictionResult {
  predictedPrice: number;
  priceRange: {
    min: number;
    max: number;
  };
  priceCategory: 'Low' | 'Medium' | 'High';
  keyFactors: string[];
  confidenceScore: number;
  locationDemandScore: number;
  insights: string;
}
