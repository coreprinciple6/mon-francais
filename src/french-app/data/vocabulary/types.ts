export interface VocabWord {
  id: string;
  french: string;
  english: string;
  pronunciation: string;
  examples: { french: string; english: string }[];
}

export interface VocabTopic {
  id: string;
  name: string;
  description: string;
  words: VocabWord[];
}

export interface VocabLevel {
  id: string;
  level: number;
  title: string;
  description: string;
  wordCount: number;
  topics: VocabTopic[];
}
