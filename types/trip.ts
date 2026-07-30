export interface DayPlan {
  day: number;
  morning: string;
  afternoon: string;
  evening: string;
  restaurant: string;
  googleMaps: string;
  rainyBackup: string;
}

export interface TripSummary {
  destination: string;
  duration: string;
  budget: string;
  bestSeason: string;
  estimatedCost: string;
}

export interface CultureGuide {
  etiquette: string[];
  tipping: string;
  emergency: string;
  transport: string;
  phrases: string[];
}

export interface PackingChecklist {
  clothing: string[];
  electronics: string[];
  medicines: string[];
  documents: string[];
  money: string[];
  optional: string[];
}

export interface TripResponse {
  summary: TripSummary;
  itinerary: DayPlan[];
  cultureGuide: CultureGuide;
  packingChecklist: PackingChecklist;
}