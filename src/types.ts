import * as Icons from 'lucide-react';

/**
 * Represents a single subtopic within a main topic.
 */
export interface Subtopic {
  /** Unique identifier for the subtopic */
  id: string;
  /** The title of the subtopic */
  title: string;
  /** A brief description of the subtopic's core concept */
  description: string;
  /** Comprehensive article content (Markdown) */
  content?: string;
}

/**
 * Valid Lucide icon names.
 */
export type IconName = keyof typeof Icons;

/**
 * Represents a main educational topic.
 */
export interface Topic {
  /** Unique identifier for the topic */
  id: string;
  /** The title of the topic */
  title: string;
  /** The name of the Lucide icon to display for this topic */
  icon: IconName;
  /** A high-level description of the topic's importance */
  description: string;
  /** A list of 10 subtopics for detailed learning */
  subtopics: Subtopic[];
}

/**
 * The primary categories of the application.
 */
export type CategoryType = 'business' | 'life';

/**
 * Represents a high-level category containing multiple topics.
 */
export interface Category {
  /** Unique identifier for the category */
  id: CategoryType;
  /** The display title of the category */
  title: string;
  /** A description of the category's focus */
  description: string;
  /** The list of topics belonging to this category */
  topics: Topic[];
}
