export enum AnalysisStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}

export interface SectionAnalysis {
  textSnippet: string;
  type: 'original' | 'suspicious' | 'ai_generated' | 'hybrid';
  explanation: string;
}

export interface CitationAnalysis {
  isValid: boolean;
  comments: string;
  suspiciousReferences: string[];
}

export interface AnalysisReport {
  similarityScore: number; // 0-100
  aiProbability: number; // 0-100
  overallVerdict: string;
  detectedStyles: string[];
  matchingSourceTypes: string[]; // NEW: e.g., "Ensayo Académico", "Artículo de Blog", "Texto IA sin editar"
  sections: SectionAnalysis[];
  citationAnalysis: CitationAnalysis;
  recommendations: string[];
}

export interface FileData {
  name: string;
  mimeType: string;
  base64: string;
  size: number;
}