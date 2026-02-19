
export enum ApprovalStatus {
  APPROVED = 'Approved',
  MODERATE = 'Moderate Risk',
  REJECTED = 'Not Recommended'
}

export interface SurvivalResult {
  score: number;
  probability: number;
  confidence: number;
  status: ApprovalStatus;
  costImpact: number;
  alternativeSpecies: string[];
  reasoning: string;
}

export interface PlantationLog {
  id: string;
  location: string;
  district: string;
  species: string;
  score: number;
  probability: number;
  status: ApprovalStatus;
  officer: string;
  date: string;
}

export interface SoilData {
  ph: string;
  nitrogen: string;
  moisture: string;
}
