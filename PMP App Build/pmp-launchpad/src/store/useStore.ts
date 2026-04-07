import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { 
  StudyPlan, 
  Note, 
  TopicPerformance, 
  ReviewItem, 
  ReadinessScore, 
  QuizAttempt 
} from '../types';

interface AppState {
  // User Data
  studyPlan: StudyPlan | null;
  notes: Note[];
  
  // Tracking
  topicPerformances: Record<string, TopicPerformance>; // Key = moduleId
  reviewQueue: ReviewItem[];
  quizAttempts: QuizAttempt[];
  readinessHistory: ReadinessScore[];
  
  // Actions
  setStudyPlan: (plan: StudyPlan) => void;
  addNote: (note: Note) => void;
  updateNote: (id: string, content: string) => void;
  deleteNote: (id: string) => void;
  
  // Quiz & Performance Engine
  recordQuizAttempt: (attempt: QuizAttempt) => void;
  updateTopicPerformance: (moduleId: string, updates: Partial<TopicPerformance>) => void;
  addReviewItem: (item: ReviewItem) => void;
  updateReviewItem: (id: string, updates: Partial<ReviewItem>) => void;
  
  // Readiness
  recordReadinessScore: (score: ReadinessScore) => void;
  
  // Reset
  resetStore: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      studyPlan: null,
      notes: [],
      topicPerformances: {},
      reviewQueue: [],
      quizAttempts: [],
      readinessHistory: [],

      setStudyPlan: (plan) => set({ studyPlan: plan }),
      
      addNote: (note) => set((state) => ({ 
        notes: [...state.notes, note] 
      })),
      
      updateNote: (id, content) => set((state) => ({
        notes: state.notes.map((n) => 
          n.id === id ? { ...n, content, updatedAt: new Date().toISOString() } : n
        )
      })),
      
      deleteNote: (id) => set((state) => ({
        notes: state.notes.filter((n) => n.id !== id)
      })),

      recordQuizAttempt: (attempt) => set((state) => ({
        quizAttempts: [...state.quizAttempts, attempt]
      })),

      updateTopicPerformance: (moduleId, updates) => set((state) => {
        const existing = state.topicPerformances[moduleId] || {
          moduleId,
          conceptWeaknessScore: 0,
          practicalWeaknessScore: 0,
          pmpReasoningWeaknessScore: 0,
          consecutiveMisses: 0,
          consecutiveCorrects: 0,
          lastMissedAt: null,
        };
        return {
          topicPerformances: {
            ...state.topicPerformances,
            [moduleId]: { ...existing, ...updates }
          }
        };
      }),

      addReviewItem: (item) => set((state) => ({
        reviewQueue: [...state.reviewQueue, item]
      })),

      updateReviewItem: (id, updates) => set((state) => ({
        reviewQueue: state.reviewQueue.map((item) => 
          item.id === id ? { ...item, ...updates } : item
        )
      })),

      recordReadinessScore: (score) => set((state) => ({
        readinessHistory: [...state.readinessHistory, score]
      })),

      resetStore: () => set({
        studyPlan: null,
        notes: [],
        topicPerformances: {},
        reviewQueue: [],
        quizAttempts: [],
        readinessHistory: []
      })
    }),
    {
      name: 'pmp-launchpad-storage', // unique name in localStorage
    }
  )
);
