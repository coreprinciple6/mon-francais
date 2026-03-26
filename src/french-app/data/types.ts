export type ExerciseType = 'fill-in-blank' | 'multiple-choice' | 'translation';

export interface FillInBlankQuestion {
  id: string;
  before: string;
  after: string;
  options: string[];
  correctAnswer: string;
}

export interface MultipleChoiceQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
}

export interface TranslationQuestion {
  id: string;
  prompt: string;
  modelAnswer: string;
}

export interface Exercise {
  id: string;
  title: string;
  subtitle: string;
  type: ExerciseType;
  fillInBlankQuestions?: FillInBlankQuestion[];
  multipleChoiceQuestions?: MultipleChoiceQuestion[];
  translationQuestions?: TranslationQuestion[];
}

export interface VocabularyItem {
  french: string;
  english: string;
  pronunciation?: string;
}

export interface ExamplePair {
  french: string;
  english: string;
  pronunciation?: string;
}

export interface GrammarRule {
  label: string;
  example: string;
  translation?: string;
  pronunciation?: string;
}

export interface LessonBlock {
  id: string;
  title: string;
  type: 'explanation' | 'vocabulary' | 'grammar-rule' | 'examples';
  content?: string;
  vocabularyItems?: VocabularyItem[];
  examples?: ExamplePair[];
  rules?: GrammarRule[];
}

export interface ClassData {
  id: string;
  classNumber: number;
  title: string;
  subtitle: string;
  lessonBlocks: LessonBlock[];
  exercises: Exercise[];
}

export interface ChapterData {
  id: string;
  chapterNumber: number;
  title: string;
  delfLevel: string;
  priority: string;
  classes: ClassData[];
}
