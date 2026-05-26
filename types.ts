export type AnimalType = 'cow' | 'camel';

export interface UserProfile {
  name: string;
  phone: string;
  city: string;
  address: string;
  isVerified: boolean;
}

export interface Preferences {
  animal: AnimalType;
  parts: number;
  budgetPerPart: number;
  customBudget?: number;
  distance: '1km' | '5km' | '10km' | 'city' | 'country';
}

export interface GroupMember {
  id: string;
  name: string;
  phone: string;
  city: string;
  address: string;
  parts: number;
  joinedAt: string;
  distanceKm: number;
  trustScore: number; // For trust/rating system
}

export interface QurbaniGroup {
  id: string;
  animalType: AnimalType;
  targetBudget: number;
  city: string;
  currentParts: number;
  members: GroupMember[];
  isCompleted: boolean;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
  isSystem?: boolean;
}

export type AppLanguage = 'en' | 'ur';

export interface Rating {
  userId: string;
  ratingValue: number;
  comment: string;
}
