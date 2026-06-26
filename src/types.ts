export interface Student {
  id: string;
  name: string;
  gender: 'boy' | 'girl';
  active: boolean;       // Included in roulette (present today)
  isCompleted: boolean;  // Already selected / presented
}

export type FilterType = 'all' | 'boy' | 'girl';

export interface PresentHistory {
  id: string;
  studentName: string;
  gender: 'boy' | 'girl';
  characterId: string;
  timestamp: string;
}
