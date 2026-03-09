/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import Markdown from 'react-markdown';
import { categories } from './data';
import { Topic, CategoryType, Subtopic, IconName, Category } from './types';
import { generateArticle } from './services/articleService';

/**
 * A simple Toast component for user feedback.
 */
const Toast = ({ message, isVisible, onHide }: { message: string; isVisible: boolean; onHide: () => void }): React.JSX.Element => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onHide, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onHide]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 20, x: '-50%' }}
          className="fixed bottom-8 left-1/2 z-[200] bg-[#1A1A1A] text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-white/10"
        >
          <Icons.CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span className="text-sm font-medium">{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/**
 * A type-safe component to render Lucide icons by name.
 */
const IconComponent = ({ name, className }: { name: IconName; className?: string }): React.JSX.Element => {
  const Icon = Icons[name] as React.ElementType || Icons.HelpCircle;
  return <Icon className={className} />;
};

/**
 * The main application component for Ethos & Essence.
 */
export default function App(): React.JSX.Element {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('business');
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [selectedSubtopic, setSelectedSubtopic] = useState<Subtopic | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState<{ message: string; visible: boolean }>({ message: '', visible: false });
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedTopic) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedTopic]);

  const showToast = (message: string): void => {
    setToast({ message, visible: true });
  };

  const handleShare = (title: string): void => {
    navigator.clipboard.writeText(window.location.href);
    showToast(`Link to "${title}" copied to clipboard`);
  };

  const toggleBookmark = (id: string): void => {
    setBookmarkedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        showToast('Removed from bookmarks');
      } else {
        next.add(id);
        showToast('Added to bookmarks');
      }
      return next;
    });
  };

  // Memoize the current category to avoid unnecessary lookups
  const currentCategory = useMemo((): Category => 
    categories.find(c => c.id === activeCategory)!, 
  [activeCategory]);

  // Filter topics based on search query
  const filteredTopics = useMemo((): Topic[] => {
    if (!searchQuery.trim()) return currentCategory.topics;
    
    const query = searchQuery.toLowerCase().trim();
    return currentCategory.topics.filter(topic => 
      topic.title.toLowerCase().includes(query) || 
      topic.description.toLowerCase().includes(query) ||
      topic.subtopics.some(st => st.title.toLowerCase().includes(query))
    );
  }, [currentCategory, searchQuery]);

  /**
   * Handles switching between categories.
   */
  const handleCategoryChange = (catId: CategoryType): void => {
    setActiveCategory(catId);
    setSelectedTopic(null);
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] text-[#1A1A1A] font-sans selection:bg-[#1A1A1A] selection:text-white">
      {/* Header Section */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#1A1A1A] rounded-xl flex items-center justify-center text-white">
              <Icons.BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-tight">Ethos & Essence</h1>
              <p className="text-xs text-[#9E9E9E] uppercase tracking-widest font-medium">Professional Excellence Guide</p>
            </div>
          </div>

          {/* Category Navigation */}
          <nav className="flex items-center gap-2 bg-[#F0F0F0] p-1 rounded-xl">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id as CategoryType)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeCategory === cat.id 
                    ? 'bg-white text-[#1A1A1A] shadow-sm' 
                    : 'text-[#9E9E9E] hover:text-[#1A1A1A]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Intro Section */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4">
              {currentCategory.title}
            </h2>
            <p className="text-lg text-[#666666] max-w-2xl leading-relaxed">
              {currentCategory.description}
            </p>
          </motion.div>

          {/* Search Bar */}
          <div className="mt-8 flex items-center gap-4 max-w-md">
            <div className="relative flex-1">
              <Icons.Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9E9E9E]" />
              <input
                type="text"
                placeholder="Search topics or subtopics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-black/5 rounded-xl py-3 pl-10 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-black/5 transition-all"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-black/5 rounded-full transition-colors"
                >
                  <Icons.X className="w-3 h-3 text-[#9E9E9E]" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Topics Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTopics.map((topic, index) => (
            <motion.article
              key={topic.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.03 }}
              onClick={() => setSelectedTopic(topic)}
              className="group cursor-pointer bg-white p-8 rounded-3xl border border-black/5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-[#F5F5F5] rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#1A1A1A] group-hover:text-white transition-colors duration-300">
                <IconComponent name={topic.icon} className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-medium mb-3 tracking-tight">{topic.title}</h3>
              <p className="text-sm text-[#666666] leading-relaxed mb-6 line-clamp-2">
                {topic.description}
              </p>
              <div className="flex items-center text-xs font-semibold uppercase tracking-wider text-[#9E9E9E] group-hover:text-[#1A1A1A] transition-colors">
                Explore 10 Subtopics <Icons.ArrowRight className="w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.article>
          ))}
        </section>
      </main>

      {/* Topic Detail Modal */}
      <AnimatePresence>
        {selectedTopic && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTopic(null)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-8 md:p-12 border-b border-black/5 flex items-start justify-between bg-[#F9F9F9]">
                <div className="flex gap-6">
                  <div className="w-16 h-16 bg-[#1A1A1A] text-white rounded-2xl flex items-center justify-center shrink-0">
                    <IconComponent name={selectedTopic.icon} className="w-8 h-8" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#9E9E9E] mb-2">
                      {activeCategory === 'business' ? 'Business Ethics' : 'Life Fundamentals'}
                    </div>
                    <h2 className="text-3xl font-medium tracking-tight mb-2">{selectedTopic.title}</h2>
                    <p className="text-[#666666] max-w-xl">{selectedTopic.description}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedTopic(null)}
                  className="p-2 hover:bg-black/5 rounded-full transition-colors"
                  aria-label="Close modal"
                >
                  <Icons.X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 md:p-12">
                <AnimatePresence mode="wait">
                  {!selectedSubtopic ? (
                    <motion.div
                      key="subtopics-list"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-8"
                    >
                      {selectedTopic.subtopics.map((sub, idx) => (
                        <motion.div
                          key={sub.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          onClick={() => setSelectedSubtopic(sub)}
                          className="flex gap-4 group/sub cursor-pointer p-4 rounded-2xl hover:bg-[#F9F9F9] transition-colors border border-transparent hover:border-black/5"
                        >
                          <div className="text-[#9E9E9E] font-mono text-xs pt-1 group-hover/sub:text-[#1A1A1A] transition-colors">
                            {(idx + 1).toString().padStart(2, '0')}
                          </div>
                          <div>
                            <h4 className="font-semibold text-lg mb-1 tracking-tight group-hover/sub:text-[#1A1A1A] transition-colors">{sub.title}</h4>
                            <p className="text-sm text-[#666666] leading-relaxed mb-2">{sub.description}</p>
                            <span className="text-[10px] font-bold uppercase tracking-widest text-[#9E9E9E] group-hover/sub:text-[#1A1A1A] flex items-center gap-1">
                              Read Full Article <Icons.ChevronRight className="w-3 h-3" />
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="article-view"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="max-w-3xl mx-auto"
                    >
                      <button
                        onClick={() => setSelectedSubtopic(null)}
                        className="mb-8 flex items-center gap-2 text-sm font-semibold text-[#9E9E9E] hover:text-[#1A1A1A] transition-colors group"
                      >
                        <Icons.ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        Back to Subtopics
                      </button>
                      
                      <div className="markdown-body prose prose-zinc max-w-none prose-headings:tracking-tight prose-h1:text-4xl prose-h2:text-2xl prose-h2:mt-12 prose-p:text-[#444444] prose-p:leading-relaxed prose-strong:text-[#1A1A1A]">
                        <Markdown>
                          {selectedSubtopic.content || generateArticle(selectedSubtopic)}
                        </Markdown>
                      </div>

                      <div className="mt-16 pt-8 border-t border-black/5 flex justify-between items-center">
                        <button
                          onClick={() => setSelectedSubtopic(null)}
                          className="text-sm font-medium text-[#9E9E9E] hover:text-[#1A1A1A] transition-colors"
                        >
                          Finished Reading
                        </button>
                        <div className="flex gap-4">
                          <button 
                            onClick={() => handleShare(selectedSubtopic.title)}
                            className="p-2 hover:bg-black/5 rounded-full transition-colors text-[#9E9E9E] hover:text-[#1A1A1A]"
                            title="Share article"
                          >
                            <Icons.Share2 className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => toggleBookmark(selectedSubtopic.id)}
                            className={`p-2 hover:bg-black/5 rounded-full transition-colors ${
                              bookmarkedIds.has(selectedSubtopic.id) ? 'text-emerald-600' : 'text-[#9E9E9E] hover:text-[#1A1A1A]'
                            }`}
                            title={bookmarkedIds.has(selectedSubtopic.id) ? 'Remove bookmark' : 'Bookmark article'}
                          >
                            <Icons.Bookmark className={`w-4 h-4 ${bookmarkedIds.has(selectedSubtopic.id) ? 'fill-current' : ''}`} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="p-6 bg-[#F9F9F9] border-t border-black/5 flex justify-center">
                <button
                  onClick={() => {
                    setSelectedTopic(null);
                    setSelectedSubtopic(null);
                  }}
                  className="px-8 py-3 bg-[#1A1A1A] text-white rounded-xl text-sm font-medium hover:bg-black/80 transition-colors"
                >
                  Close Topic
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer Section */}
      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-black/5 mt-24">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Icons.Shield className="w-5 h-5 text-[#9E9E9E]" />
            <span className="text-sm font-medium text-[#9E9E9E]">Ethos & Essence © 2026</span>
          </div>
          <div className="flex gap-8">
            <button 
              onClick={() => showToast('Privacy Policy coming soon')}
              className="text-xs font-bold uppercase tracking-widest text-[#9E9E9E] hover:text-[#1A1A1A] transition-colors"
            >
              Privacy
            </button>
            <button 
              onClick={() => showToast('Terms of Service coming soon')}
              className="text-xs font-bold uppercase tracking-widest text-[#9E9E9E] hover:text-[#1A1A1A] transition-colors"
            >
              Terms
            </button>
            <button 
              onClick={() => showToast('Contact support: support@ethosessence.com')}
              className="text-xs font-bold uppercase tracking-widest text-[#9E9E9E] hover:text-[#1A1A1A] transition-colors"
            >
              Contact
            </button>
          </div>
        </div>
      </footer>

      <Toast 
        message={toast.message} 
        isVisible={toast.visible} 
        onHide={() => setToast(prev => ({ ...prev, visible: false }))} 
      />
    </div>
  );
}

