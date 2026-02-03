export type CaseCategory = 'missing' | 'murder' | 'theft';

export interface CaseSummary {
  id: string;
  title: string;
  date: string;
  category: CaseCategory;
  summary: string;
  status: 'UNSOLVED' | 'COLD' | 'REOPENED';
}

export interface Character {
  name: string;
  role: string; // e.g., Victim, Suspect, Witness
  relation: string; // Relation to victim/event
  avatarUrl?: string;
}

export interface EvidenceItem {
  id: string;
  name: string;
  description: string;
  type: 'photo' | 'document' | 'object';
  url?: string;
}

export interface TimelineEvent {
  time: string;
  description: string;
}

export interface CaseDetail extends CaseSummary {
  location: string;
  backgroundStory: string; // The setup
  overview: string; // Police report summary
  characters: Character[];
  evidence: EvidenceItem[];
  witnessTestimony: string;
  timeline: TimelineEvent[];
  truth: string; // The solution (hidden initially)
}

export interface NavigationState {
  view: 'home' | 'list' | 'detail';
  category: CaseCategory | null;
  selectedCaseId: string | null;
}
