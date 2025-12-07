export interface NeuroLensScores {
  focus: number;
  cognitive_load: number;
  stress: number;
  fatigue: number;
  emotional_stability: number;
}

export interface NeuroLensLabels {
  overall_state: string;
  risk_level: string;
}

export interface NeuroLensStudyBlock {
  label: string;
  duration_minutes: number;
  activity_type: string;
  description: string;
}

export interface NeuroLensStudyPlan {
  blocks: NeuroLensStudyBlock[];
  notes: string;
}

export interface NeuroLensAnalysis {
  scores: NeuroLensScores;
  labels: NeuroLensLabels;
  insights: string[];
  actions_next_hour: string[];
  study_plan_next_3_hours: NeuroLensStudyPlan;
}

export interface UploadState {
  file: File | null;
  previewUrl: string | null;
  context: string;
}
