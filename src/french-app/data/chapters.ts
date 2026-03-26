import { ChapterData } from './types';
import { class1 } from './chapter1/class1';
import { class2 } from './chapter1/class2';

export const chapters: ChapterData[] = [
  {
    id: 'chapter-1',
    chapterNumber: 1,
    title: 'Articles',
    delfLevel: 'A1',
    priority: 'Essential',
    classes: [class1, class2],
  },
  {
    id: 'chapter-2',
    chapterNumber: 2,
    title: 'Gender of Nouns',
    delfLevel: 'A1',
    priority: 'Essential',
    classes: [],
  },
  {
    id: 'chapter-3',
    chapterNumber: 3,
    title: 'Plurals of Nouns',
    delfLevel: 'A1',
    priority: 'Essential',
    classes: [],
  },
  {
    id: 'chapter-4',
    chapterNumber: 4,
    title: 'Numbers',
    delfLevel: 'A1',
    priority: 'Essential',
    classes: [],
  },
  {
    id: 'chapter-5',
    chapterNumber: 5,
    title: 'Vocabulary',
    delfLevel: 'A1-A2',
    priority: 'Essential',
    classes: [],
  },
  {
    id: 'chapter-6',
    chapterNumber: 6,
    title: 'Building Sentences',
    delfLevel: 'A1',
    priority: 'Essential',
    classes: [],
  },
];
