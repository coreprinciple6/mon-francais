import { ChapterData } from './types';
import { class1 } from './chapter1/class1';
import { class2 } from './chapter1/class2';
import { ch2class1 } from './chapter2/class1';
import { ch2class2 } from './chapter2/class2';
import { ch2class3 } from './chapter2/class3';
import { ch2class4 } from './chapter2/class4';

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
    classes: [ch2class1, ch2class2, ch2class3, ch2class4],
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
