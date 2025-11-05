/**
 * LessonManager.js
 * Manages CRUD operations for lesson plans
 * Handles storage, retrieval, and manipulation of differentiated lesson plans
 */

class LessonManager {
  constructor(differentiationEngine) {
    this.engine = differentiationEngine;
    this.currentLesson = null;
    this.lessonHistory = [];
    this.storageKey = 'musictech-lessons';
    this.autoSaveEnabled = true;
    this.autoSaveInterval = null;
  }

  /**
   * Create a new lesson plan
   */
  createLesson(topic, duration = '90 minutes', options = {}) {
    const lesson = this.engine.generateBasicStructure(topic, duration);

    lesson.metadata = {
      author: options.author || '',
      school: options.school || '',
      yearGroup: options.yearGroup || 'A-Level',
      examBoard: options.examBoard || '',
      created: new Date().toISOString(),
      modified: new Date().toISOString(),
      version: '1.0'
    };

    lesson.commonMisconceptions = [];
    lesson.crossCurricularLinks = [];
    lesson.keywords = [];

    this.currentLesson = lesson;
    this.addToHistory(lesson);

    return lesson;
  }

  /**
   * Load a lesson plan
   */
  loadLesson(lessonData) {
    // Validate lesson structure
    const validation = this.engine.validateLessonPlan(lessonData);

    if (!validation.valid) {
      throw new Error(`Invalid lesson plan: ${validation.errors.join(', ')}`);
    }

    this.currentLesson = lessonData;
    this.addToHistory(lessonData);

    return {
      lesson: lessonData,
      validation: validation
    };
  }

  /**
   * Update current lesson
   */
  updateLesson(updates) {
    if (!this.currentLesson) {
      throw new Error('No current lesson to update');
    }

    this.currentLesson = {
      ...this.currentLesson,
      ...updates,
      metadata: {
        ...this.currentLesson.metadata,
        modified: new Date().toISOString()
      }
    };

    if (this.autoSaveEnabled) {
      this.saveToLocalStorage();
    }

    return this.currentLesson;
  }

  /**
   * Update a specific level in current lesson
   */
  updateLevel(level, levelData) {
    if (!this.currentLesson) {
      throw new Error('No current lesson to update');
    }

    if (!this.engine.getLevels().includes(level)) {
      throw new Error(`Invalid level: ${level}`);
    }

    this.currentLesson.levels[level] = {
      ...this.currentLesson.levels[level],
      ...levelData
    };

    this.currentLesson.metadata.modified = new Date().toISOString();

    if (this.autoSaveEnabled) {
      this.saveToLocalStorage();
    }

    return this.currentLesson;
  }

  /**
   * Add activity to a specific level
   */
  addActivity(level, activity) {
    if (!this.currentLesson) {
      throw new Error('No current lesson to update');
    }

    if (!this.currentLesson.levels[level]) {
      throw new Error(`Level ${level} not found in lesson`);
    }

    if (!this.currentLesson.levels[level].activities) {
      this.currentLesson.levels[level].activities = [];
    }

    this.currentLesson.levels[level].activities.push(activity);
    this.currentLesson.metadata.modified = new Date().toISOString();

    if (this.autoSaveEnabled) {
      this.saveToLocalStorage();
    }

    return this.currentLesson;
  }

  /**
   * Remove activity from a level
   */
  removeActivity(level, activityIndex) {
    if (!this.currentLesson || !this.currentLesson.levels[level]) {
      throw new Error('Invalid lesson or level');
    }

    if (!this.currentLesson.levels[level].activities) {
      return this.currentLesson;
    }

    this.currentLesson.levels[level].activities.splice(activityIndex, 1);
    this.currentLesson.metadata.modified = new Date().toISOString();

    if (this.autoSaveEnabled) {
      this.saveToLocalStorage();
    }

    return this.currentLesson;
  }

  /**
   * Add learning objective to a level
   */
  addObjective(level, objective) {
    if (!this.currentLesson || !this.currentLesson.levels[level]) {
      throw new Error('Invalid lesson or level');
    }

    if (!this.currentLesson.levels[level].learningObjectives) {
      this.currentLesson.levels[level].learningObjectives = [];
    }

    this.currentLesson.levels[level].learningObjectives.push(objective);
    this.currentLesson.metadata.modified = new Date().toISOString();

    if (this.autoSaveEnabled) {
      this.saveToLocalStorage();
    }

    return this.currentLesson;
  }

  /**
   * Add resource to a level
   */
  addResource(level, resource, type = 'required') {
    if (!this.currentLesson || !this.currentLesson.levels[level]) {
      throw new Error('Invalid lesson or level');
    }

    if (!this.currentLesson.levels[level].resources) {
      this.currentLesson.levels[level].resources = { required: [], support: [] };
    }

    if (!this.currentLesson.levels[level].resources[type]) {
      this.currentLesson.levels[level].resources[type] = [];
    }

    this.currentLesson.levels[level].resources[type].push(resource);
    this.currentLesson.metadata.modified = new Date().toISOString();

    if (this.autoSaveEnabled) {
      this.saveToLocalStorage();
    }

    return this.currentLesson;
  }

  /**
   * Add success criterion to a level
   */
  addSuccessCriterion(level, criterion) {
    if (!this.currentLesson || !this.currentLesson.levels[level]) {
      throw new Error('Invalid lesson or level');
    }

    if (!this.currentLesson.levels[level].successCriteria) {
      this.currentLesson.levels[level].successCriteria = [];
    }

    this.currentLesson.levels[level].successCriteria.push(criterion);
    this.currentLesson.metadata.modified = new Date().toISOString();

    if (this.autoSaveEnabled) {
      this.saveToLocalStorage();
    }

    return this.currentLesson;
  }

  /**
   * Get current lesson
   */
  getCurrentLesson() {
    return this.currentLesson;
  }

  /**
   * Clone current lesson
   */
  cloneLesson(newTopic = null) {
    if (!this.currentLesson) {
      throw new Error('No lesson to clone');
    }

    const cloned = JSON.parse(JSON.stringify(this.currentLesson));
    cloned.id = this.engine.generateId();
    cloned.metadata.created = new Date().toISOString();
    cloned.metadata.modified = new Date().toISOString();
    cloned.metadata.version = '1.0';

    if (newTopic) {
      cloned.topic = newTopic;
    }

    return cloned;
  }

  /**
   * Export lesson as JSON
   */
  exportAsJSON() {
    if (!this.currentLesson) {
      throw new Error('No lesson to export');
    }

    return JSON.stringify(this.currentLesson, null, 2);
  }

  /**
   * Import lesson from JSON
   */
  importFromJSON(jsonString) {
    try {
      const lessonData = JSON.parse(jsonString);
      return this.loadLesson(lessonData);
    } catch (error) {
      throw new Error(`Failed to import lesson: ${error.message}`);
    }
  }

  /**
   * Save to localStorage
   */
  saveToLocalStorage(key = null) {
    const storageKey = key || this.storageKey;

    try {
      // Get existing lessons
      const existing = this.getAllSavedLessons();

      // Add or update current lesson
      const index = existing.findIndex(l => l.id === this.currentLesson.id);
      if (index >= 0) {
        existing[index] = this.currentLesson;
      } else {
        existing.push(this.currentLesson);
      }

      localStorage.setItem(storageKey, JSON.stringify(existing));
      return true;
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
      return false;
    }
  }

  /**
   * Load from localStorage
   */
  loadFromLocalStorage(lessonId) {
    try {
      const lessons = this.getAllSavedLessons();
      const lesson = lessons.find(l => l.id === lessonId);

      if (!lesson) {
        throw new Error(`Lesson ${lessonId} not found`);
      }

      return this.loadLesson(lesson);
    } catch (error) {
      throw new Error(`Failed to load from localStorage: ${error.message}`);
    }
  }

  /**
   * Get all saved lessons
   */
  getAllSavedLessons() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Failed to retrieve lessons:', error);
      return [];
    }
  }

  /**
   * Delete a saved lesson
   */
  deleteSavedLesson(lessonId) {
    try {
      const lessons = this.getAllSavedLessons();
      const filtered = lessons.filter(l => l.id !== lessonId);
      localStorage.setItem(this.storageKey, JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.error('Failed to delete lesson:', error);
      return false;
    }
  }

  /**
   * Clear all saved lessons
   */
  clearAllSavedLessons() {
    try {
      localStorage.removeItem(this.storageKey);
      return true;
    } catch (error) {
      console.error('Failed to clear lessons:', error);
      return false;
    }
  }

  /**
   * Enable auto-save
   */
  enableAutoSave(intervalMs = 30000) {
    this.autoSaveEnabled = true;

    if (this.autoSaveInterval) {
      clearInterval(this.autoSaveInterval);
    }

    this.autoSaveInterval = setInterval(() => {
      if (this.currentLesson) {
        this.saveToLocalStorage();
        console.log('Auto-saved lesson');
      }
    }, intervalMs);
  }

  /**
   * Disable auto-save
   */
  disableAutoSave() {
    this.autoSaveEnabled = false;

    if (this.autoSaveInterval) {
      clearInterval(this.autoSaveInterval);
      this.autoSaveInterval = null;
    }
  }

  /**
   * Add to history (for undo functionality)
   */
  addToHistory(lesson) {
    const snapshot = JSON.parse(JSON.stringify(lesson));
    this.lessonHistory.push(snapshot);

    // Keep only last 20 states
    if (this.lessonHistory.length > 20) {
      this.lessonHistory.shift();
    }
  }

  /**
   * Undo last change
   */
  undo() {
    if (this.lessonHistory.length < 2) {
      return null; // Nothing to undo
    }

    // Remove current state
    this.lessonHistory.pop();

    // Get previous state
    const previous = this.lessonHistory[this.lessonHistory.length - 1];
    this.currentLesson = JSON.parse(JSON.stringify(previous));

    return this.currentLesson;
  }

  /**
   * Search lessons by topic
   */
  searchLessonsByTopic(searchTerm) {
    const lessons = this.getAllSavedLessons();
    const term = searchTerm.toLowerCase();

    return lessons.filter(lesson => {
      return lesson.topic.toLowerCase().includes(term) ||
             lesson.keywords?.some(k => k.toLowerCase().includes(term));
    });
  }

  /**
   * Get lesson summary
   */
  getLessonSummary(lesson = null) {
    const target = lesson || this.currentLesson;

    if (!target) {
      throw new Error('No lesson to summarize');
    }

    const stats = this.engine.getLevelStatistics(target);
    const validation = this.engine.validateLessonPlan(target);

    return {
      id: target.id,
      topic: target.topic,
      duration: target.duration,
      created: target.metadata?.created,
      modified: target.metadata?.modified,
      levels: Object.keys(target.levels).length,
      statistics: stats,
      valid: validation.valid,
      warnings: validation.warnings.length,
      errors: validation.errors.length
    };
  }

  /**
   * Duplicate level content to another level (with adjustments)
   */
  duplicateLevelTo(fromLevel, toLevel, adjustForLevel = true) {
    if (!this.currentLesson) {
      throw new Error('No current lesson');
    }

    if (!this.currentLesson.levels[fromLevel]) {
      throw new Error(`Source level ${fromLevel} not found`);
    }

    const sourceData = JSON.parse(JSON.stringify(this.currentLesson.levels[fromLevel]));

    if (adjustForLevel) {
      // Adjust learning objectives
      if (sourceData.learningObjectives) {
        sourceData.learningObjectives = this.engine.generateLearningObjectiveTemplate(
          toLevel,
          this.currentLesson.topic
        );
      }

      // Adjust activities based on target level
      if (sourceData.activities) {
        sourceData.activities = sourceData.activities.map(activity => {
          const adjusted = { ...activity };

          // Remove/add appropriate fields
          if (toLevel === 'foundation' || toLevel === 'developing') {
            if (!adjusted.scaffolding) adjusted.scaffolding = [];
            delete adjusted.independence;
            delete adjusted.extension;
          } else if (toLevel === 'secure') {
            delete adjusted.scaffolding;
            adjusted.independence = adjusted.independence || '';
            delete adjusted.extension;
          } else if (toLevel === 'advanced') {
            delete adjusted.scaffolding;
            delete adjusted.independence;
            adjusted.extension = adjusted.extension || '';
          }

          return adjusted;
        });
      }
    }

    this.currentLesson.levels[toLevel] = sourceData;
    this.currentLesson.metadata.modified = new Date().toISOString();

    return this.currentLesson;
  }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = LessonManager;
}
