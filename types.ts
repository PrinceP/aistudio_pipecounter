export interface PipeCoordinate {
  x: number;
  y: number;
  id: string;
}

export interface Job {
  id: string;
  locationName: string;
  timestamp: number;
  userName: string;
  imageUrl: string; // The original raw image
  feedbackImageUrl?: string; // The processed image with AR overlays burned in
  detectedCount: number;
  verifiedCount: number;
  pipes: PipeCoordinate[];
  status: 'pending' | 'completed';
  thumbnailUrl?: string; // For grid view optimization
}

export interface LocationData {
  id: string;
  name: string;
  address: string;
  jobs: Job[];
}

export enum AppRoute {
  ONBOARDING = 'onboarding',
  LOGIN = 'login',
  HOME = 'home',
  CAMERA = 'camera',
  ANALYSIS = 'analysis',
  JOB_DETAILS = 'job_details'
}