import { Category } from '../types';
import { businessTopics } from './business-topics';
import { lifeTopics } from './life-topics';

export const categories: Category[] = [
  {
    id: 'business',
    title: 'Business Ethics & Etiquette',
    description: 'Master the professional world with integrity, grace, and strategic moral leadership.',
    topics: businessTopics
  },
  {
    id: 'life',
    title: 'Life Fundamentals',
    description: 'Build a solid foundation for personal growth, resilience, and meaningful living.',
    topics: lifeTopics
  }
];
