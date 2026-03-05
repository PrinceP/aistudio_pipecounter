import { Job, LocationData } from "../types";

const STORAGE_KEY = 'pipecount_data';

const SAMPLE_DATA: LocationData[] = [
  {
    id: 'loc-1',
    name: 'Hazira Port Logistics',
    address: 'Port Road, Surat, Gujarat',
    jobs: [
      {
        id: 'job-101',
        locationName: 'Hazira Port Logistics',
        timestamp: Date.now() - 86400000,
        userName: 'Rajesh Patel',
        // High-quality verified industrial pipe stack image
        imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2000&auto=format&fit=crop', 
        feedbackImageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2000&auto=format&fit=crop',
        detectedCount: 142,
        verifiedCount: 142,
        pipes: [],
        status: 'completed'
      },
      {
        id: 'job-102',
        locationName: 'Hazira Port Logistics',
        timestamp: Date.now() - 172800000,
        userName: 'Amit Shah',
        imageUrl: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ead?q=80&w=2000&auto=format&fit=crop',
        feedbackImageUrl: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ead?q=80&w=2000&auto=format&fit=crop',
        detectedCount: 85,
        verifiedCount: 88,
        pipes: [],
        status: 'completed'
      }
    ]
  },
  {
    id: 'loc-2',
    name: 'Sanand GIDC Warehouse',
    address: 'Phase II, Sanand, Ahmedabad',
    jobs: [
      {
        id: 'job-103',
        locationName: 'Sanand GIDC Warehouse',
        timestamp: Date.now() - 3600000,
        userName: 'Vikram Mehta',
        imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2000&auto=format&fit=crop',
        feedbackImageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2000&auto=format&fit=crop',
        detectedCount: 210,
        verifiedCount: 210,
        pipes: [],
        status: 'completed'
      }
    ]
  },
  {
    id: 'loc-3',
    name: 'Mundra Storage Yard',
    address: 'Kutch District, Gujarat',
    jobs: []
  }
];

export const getLocations = (): LocationData[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    // Initialize with sample data
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_DATA));
    return SAMPLE_DATA;
  }
  return JSON.parse(stored);
};

export const saveJob = (locationId: string, job: Job) => {
  const locations = getLocations();
  const locationIndex = locations.findIndex(l => l.id === locationId);
  
  if (locationIndex >= 0) {
    locations[locationIndex].jobs.unshift(job);
  } else {
    // Create new location bucket if generic
    locations.unshift({
      id: locationId,
      name: locationId,
      address: 'Unknown Location',
      jobs: [job]
    });
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(locations));
  return locations;
};