export interface StylePalette {
  canvas: string;
  surface: string;
  ink: string;
  muted: string;
  border: string;
  accent: string;
}

export interface StyleFonts {
  display_latin: string;
  display_fa: string;
  body_latin: string;
  body_fa: string;
  mono: string;
}

export interface StyleProfileSummary {
  id: string;
  name_en: string;
  name_fa: string;
  family: string;
  cultural_scope: string;
  direction: string;
  mood: string[];
  best_for: string[];
  palette: StylePalette;
  fonts: StyleFonts;
  filePath: string;
  rawMarkdown: string;
  definition: string;
  antiPatterns: string;
}

export interface SkillFileItem {
  path: string;
  name: string;
  folder: string;
  size: number;
  ext: string;
}

export interface ValidationCheck {
  id: string;
  label: string;
  passed: boolean;
  detail: string;
}

export interface ScenarioTestResult {
  id: string;
  category: string;
  prompt: string;
  recommended_style: string;
  expected_direction: string;
  must_ask_clarification: boolean;
  passed: boolean;
  detail: string;
}

export interface SkillValidationReport {
  validation: {
    total: number;
    passed: number;
    failed: number;
    ok: boolean;
    checks: ValidationCheck[];
  };
  scenarios: {
    total: number;
    passed: number;
    failed: number;
    ok: boolean;
    items: ScenarioTestResult[];
  };
  ok: boolean;
}

export interface ClarifyingOption {
  id: string;
  label: string;
  description?: string;
  recommended?: boolean;
}

export interface ClarifyingQuestion {
  id: string;
  topic: string;
  question: string;
  options: ClarifyingOption[];
}

export type OutputLanguageChoice = 'auto-country' | 'fa' | 'en' | 'ar' | 'bilingual';

export type CulturalScopeChoice =
  | 'iran-local'
  | 'arabic-local'
  | 'country-specific'
  | 'international'
  | 'hybrid';

export interface DirectionSelection {
  language: OutputLanguageChoice;
  culturalScope: CulturalScopeChoice;
  targetCountry?: string;
}

export interface AnalyzeStepResponse {
  status: 'needs_clarification' | 'brief_ready';
  detectedLanguage: string;
  detectedDirection: 'rtl' | 'ltr' | 'mixed';
  detectedRegion: string;
  primaryDiscipline: string;
  reasoningSummary: string;
  evidence?: {
    explicit: string[];
    inferred: string[];
    unknown: string[];
  };
  questions?: ClarifyingQuestion[];
  brief?: DesignBriefResult;
}

export interface DesignBriefResult {
  projectTitle: string;
  primaryDiscipline: string;
  secondaryDeliverables: string[];
  commercialObjective: string;
  marketScope: string;
  languageAndDirection: string;
  localizationNotes: string[];
  primaryStyle: {
    id: string;
    nameFa: string;
    nameEn: string;
    rationale: string;
  };
  secondaryStyle: {
    role: string;
    name: string;
  };
  avoidedCliches: string[];
  palette: {
    canvas: string;
    surface: string;
    ink: string;
    muted: string;
    border: string;
    accent: string;
    notes: string;
  };
  typography: {
    displayFont: string;
    bodyFont: string;
    monoFont: string;
    scaleAndRtlRules: string;
  };
  layoutRules: string[];
  evidenceLedger: {
    explicit: string[];
    inferred: string[];
    assumed: string[];
    unknown: string[];
  };
  prompts: {
    universalPrompt: string;
    claudeCodePrompt: string;
    imagePrompt15Part: string;
  };
  qaChecklist: Array<{
    check: string;
    priority: 'بالا' | 'متوسط' | 'مهم';
    action: string;
  }>;
  limitations: string[];
}
