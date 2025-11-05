/**
 * TemplateLibrary.js
 * Manages pre-built A-level Music Technology lesson templates
 * Provides access to curriculum-aligned differentiated lesson plans
 */

class TemplateLibrary {
  constructor() {
    this.templates = [];
    this.topics = [];
    this.loaded = false;
  }

  /**
   * Load templates and topics from JSON files
   */
  async loadData() {
    try {
      // Load topics
      const topicsResponse = await fetch('src/data/topics.json');
      const topicsData = await topicsResponse.json();
      this.topics = topicsData.topics;

      // Load templates
      const templatesResponse = await fetch('src/data/templates.json');
      const templatesData = await templatesResponse.json();
      this.templates = templatesData.templates;

      this.loaded = true;
      return { success: true, templates: this.templates.length, topics: this.topics.length };
    } catch (error) {
      console.error('Failed to load template data:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Get all topics
   */
  getAllTopics() {
    return this.topics;
  }

  /**
   * Get topics by category
   */
  getTopicsByCategory(category) {
    return this.topics.filter(t => t.category === category);
  }

  /**
   * Get all categories
   */
  getCategories() {
    const categories = [...new Set(this.topics.map(t => t.category))];
    return categories.sort();
  }

  /**
   * Get topic by ID
   */
  getTopicById(topicId) {
    return this.topics.find(t => t.id === topicId);
  }

  /**
   * Search topics by keyword
   */
  searchTopics(searchTerm) {
    const term = searchTerm.toLowerCase();
    return this.topics.filter(topic => {
      return topic.name.toLowerCase().includes(term) ||
             topic.description.toLowerCase().includes(term) ||
             topic.keywords.some(k => k.toLowerCase().includes(term));
    });
  }

  /**
   * Get all templates
   */
  getAllTemplates() {
    return this.templates;
  }

  /**
   * Get template by ID
   */
  getTemplateById(templateId) {
    return this.templates.find(t => t.id === templateId);
  }

  /**
   * Get templates for a specific topic
   */
  getTemplatesForTopic(topicId) {
    return this.templates.filter(t => t.topicId === topicId);
  }

  /**
   * Check if a template exists for a topic
   */
  hasTemplateForTopic(topicId) {
    return this.templates.some(t => t.topicId === topicId);
  }

  /**
   * Get template with enriched topic data
   */
  getEnrichedTemplate(templateId) {
    const template = this.getTemplateById(templateId);
    if (!template) return null;

    const topic = this.getTopicById(template.topicId);

    return {
      ...template,
      topicData: topic
    };
  }

  /**
   * Get topic with available templates
   */
  getTopicWithTemplates(topicId) {
    const topic = this.getTopicById(topicId);
    if (!topic) return null;

    const templates = this.getTemplatesForTopic(topicId);

    return {
      ...topic,
      templates: templates,
      hasTemplates: templates.length > 0
    };
  }

  /**
   * Get all topics with template availability
   */
  getAllTopicsWithTemplateInfo() {
    return this.topics.map(topic => ({
      ...topic,
      hasTemplate: this.hasTemplateForTopic(topic.id),
      templateCount: this.getTemplatesForTopic(topic.id).length
    }));
  }

  /**
   * Filter templates by criteria
   */
  filterTemplates(criteria) {
    let filtered = [...this.templates];

    if (criteria.duration) {
      filtered = filtered.filter(t => t.duration === criteria.duration);
    }

    if (criteria.topicId) {
      filtered = filtered.filter(t => t.topicId === criteria.topicId);
    }

    if (criteria.hasLevel) {
      filtered = filtered.filter(t => t.levels && t.levels[criteria.hasLevel]);
    }

    return filtered;
  }

  /**
   * Get template statistics
   */
  getTemplateStatistics(templateId) {
    const template = this.getTemplateById(templateId);
    if (!template) return null;

    const stats = {
      levels: {},
      totalActivities: 0,
      totalObjectives: 0,
      hasAssessment: false,
      hasMisconceptions: !!template.commonMisconceptions?.length,
      hasCrossCurricular: !!template.crossCurricularLinks?.length
    };

    Object.entries(template.levels || {}).forEach(([level, data]) => {
      const activitiesCount = data.activities?.length || 0;
      const objectivesCount = data.learningObjectives?.length || 0;

      stats.levels[level] = {
        activities: activitiesCount,
        objectives: objectivesCount,
        hasScaffolding: data.activities?.some(a => a.scaffolding?.length > 0) || false,
        hasResources: !!(data.resources?.required?.length || data.resources?.support?.length),
        hasSuccessCriteria: !!data.successCriteria?.length,
        hasAssessment: !!(data.assessment?.formative || data.assessment?.summative)
      };

      stats.totalActivities += activitiesCount;
      stats.totalObjectives += objectivesCount;
      stats.hasAssessment = stats.hasAssessment || stats.levels[level].hasAssessment;
    });

    return stats;
  }

  /**
   * Clone template as new lesson
   */
  cloneTemplate(templateId, customizations = {}) {
    const template = this.getTemplateById(templateId);
    if (!template) {
      throw new Error(`Template ${templateId} not found`);
    }

    // Deep clone
    const cloned = JSON.parse(JSON.stringify(template));

    // Generate new ID
    cloned.id = `lesson-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Add metadata
    cloned.metadata = {
      author: customizations.author || '',
      school: customizations.school || '',
      yearGroup: 'A-Level',
      examBoard: customizations.examBoard || '',
      created: new Date().toISOString(),
      modified: new Date().toISOString(),
      version: '1.0',
      templateSource: templateId
    };

    // Apply customizations
    if (customizations.duration) {
      cloned.duration = customizations.duration;
    }

    if (customizations.title) {
      cloned.title = customizations.title;
    }

    return cloned;
  }

  /**
   * Get recommended templates based on criteria
   */
  getRecommendedTemplates(criteria = {}) {
    let recommendations = [...this.templates];

    // Filter by complexity if student level is specified
    if (criteria.studentLevel) {
      // This would need more sophisticated logic in a real implementation
      recommendations = recommendations.filter(t => {
        return t.levels && t.levels[criteria.studentLevel];
      });
    }

    // Filter by focus area
    if (criteria.focusArea) {
      recommendations = recommendations.filter(t => {
        const topic = this.getTopicById(t.topicId);
        return topic && topic.category === criteria.focusArea;
      });
    }

    // Sort by some criteria (e.g., completeness)
    recommendations.sort((a, b) => {
      const statsA = this.getTemplateStatistics(a.id);
      const statsB = this.getTemplateStatistics(b.id);

      const scoreA = statsA.totalActivities + statsA.totalObjectives +
                    (statsA.hasAssessment ? 5 : 0) +
                    (statsA.hasMisconceptions ? 3 : 0);

      const scoreB = statsB.totalActivities + statsB.totalObjectives +
                    (statsB.hasAssessment ? 5 : 0) +
                    (statsB.hasMisconceptions ? 3 : 0);

      return scoreB - scoreA;
    });

    return recommendations.slice(0, criteria.limit || 5);
  }

  /**
   * Extract learning objectives from all templates for a topic
   */
  getAllObjectivesForTopic(topicId) {
    const templates = this.getTemplatesForTopic(topicId);
    const objectives = {
      foundation: new Set(),
      developing: new Set(),
      secure: new Set(),
      advanced: new Set()
    };

    templates.forEach(template => {
      Object.entries(template.levels || {}).forEach(([level, data]) => {
        if (data.learningObjectives) {
          data.learningObjectives.forEach(obj => objectives[level].add(obj));
        }
      });
    });

    // Convert Sets to Arrays
    return {
      foundation: Array.from(objectives.foundation),
      developing: Array.from(objectives.developing),
      secure: Array.from(objectives.secure),
      advanced: Array.from(objectives.advanced)
    };
  }

  /**
   * Get common misconceptions across all templates
   */
  getAllMisconceptions() {
    const misconceptions = new Map();

    this.templates.forEach(template => {
      if (template.commonMisconceptions) {
        const topic = this.getTopicById(template.topicId);
        const topicName = topic?.name || 'Unknown Topic';

        template.commonMisconceptions.forEach(misconception => {
          if (!misconceptions.has(misconception)) {
            misconceptions.set(misconception, []);
          }
          misconceptions.get(misconception).push(topicName);
        });
      }
    });

    return Array.from(misconceptions.entries()).map(([misconception, topics]) => ({
      misconception,
      topics: [...new Set(topics)]
    }));
  }

  /**
   * Export all templates as JSON
   */
  exportAllTemplates() {
    return JSON.stringify({
      exported: new Date().toISOString(),
      version: '1.0',
      templates: this.templates,
      topics: this.topics
    }, null, 2);
  }

  /**
   * Get library statistics
   */
  getLibraryStatistics() {
    return {
      totalTopics: this.topics.length,
      totalTemplates: this.templates.length,
      categories: this.getCategories().length,
      topicsWithTemplates: this.topics.filter(t => this.hasTemplateForTopic(t.id)).length,
      topicsWithoutTemplates: this.topics.filter(t => !this.hasTemplateForTopic(t.id)).length,
      averageActivitiesPerTemplate: this.templates.reduce((sum, t) => {
        const stats = this.getTemplateStatistics(t.id);
        return sum + stats.totalActivities;
      }, 0) / this.templates.length,
      templatesWithMisconceptions: this.templates.filter(t =>
        t.commonMisconceptions?.length > 0
      ).length
    };
  }

  /**
   * Check if library is loaded
   */
  isLoaded() {
    return this.loaded;
  }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = TemplateLibrary;
}
