export type RelevanceTag = 'real_world_pm' | 'pmp_exam' | 'both';

// --- Curriculum & Content Models ---

export interface StudyPlan {
  id: string;
  targetWeeks: 4 | 5 | 6;
  startDate: string;
  phaseIds: string[];
}

export interface Phase {
  id: string;
  title: string;
  order: number;
  moduleIds: string[];
}

export interface Module {
  id: string;
  phaseId: string;
  title: string;
  order: number;
  relevance: RelevanceTag;
  lessonIds: string[];
  quizQuestionIds: string[];
  scenarioIds: string[];
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  order: number;
  relevance: RelevanceTag;
  content: string; // Markdown or HTML representation
  mindsetRuleIds: string[];
  glossaryTermIds: string[];
  courseMappings: CourseMapping[];
}

export interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
  relevance: RelevanceTag;
}

export interface MindsetRule {
  id: string;
  rule: string;
  explanation: string;
  relevance: RelevanceTag;
}

export interface CourseMapping {
  id: string;
  appEntityType: 'module' | 'lesson';
  appEntityId: string;
  udemySection: string;
  udemyVideoTitle: string;
}

// --- Assessment Models ---

export interface QuestionOption {
  id: string; // e.g., 'A', 'B', 'C', 'D'
  text: string;
  whyWrong?: string; // Explanation for why it's incorrect (absent if correct)
}

export interface Question {
  id: string;
  moduleId: string;
  text: string;
  options: QuestionOption[];
  correctOptionId: string;
  explanation: string; // The primary teaching explanation
  relevance: RelevanceTag;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Scenario extends Question {
  scenarioContext: string; // The narrative setup before the question
}

// --- Tracking & Performance Models ---

export type ConfidenceLevel = 'low' | 'medium' | 'high';

export interface AnswerRecord {
  questionId: string;
  selectedOptionId: string;
  confidence: ConfidenceLevel;
  isCorrect: boolean;
  timeTakenMs?: number;
}

export interface QuizAttempt {
  id: string;
  timestamp: string;
  type: 'scenario' | 'standard' | 'mixed';
  answers: AnswerRecord[];
}

/**
 * Tracks weakness/strength for a specific topic across boundaries.
 * Lower scores indicate less weakness. Higher scores = higher priority for review.
 */
export interface TopicPerformance {
  moduleId: string;
  conceptWeaknessScore: number;
  practicalWeaknessScore: number;
  pmpReasoningWeaknessScore: number;
  
  lastMissedAt?: string | null;
  consecutiveMisses: number;
  consecutiveCorrects: number;
}

export interface ReviewItem {
  id: string;
  entityId: string; // Fits questionId or scenarioId
  entityType: 'question' | 'scenario';
  moduleId: string;
  nextReviewDate: string; // ISO String
  intervalInDays: number;
  easeFactor: number; // For spacing logic
  status: 'learning' | 'review' | 'graduated';
}

export interface ReadinessScore {
  practicalScore: number; // 0-100 scale
  pmpScore: number;       // 0-100 scale
  overallConfidence: number; 
  evaluatedAt: string;
}

export interface Note {
  id: string;
  moduleId?: string;
  lessonId?: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}
