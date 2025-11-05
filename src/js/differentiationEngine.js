/**
 * DifferentiationEngine.js
 * Core logic for managing differentiation levels in A-level Music Technology lessons
 * Implements sophisticated multi-tier differentiation framework
 */

class DifferentiationEngine {
  constructor() {
    this.levels = ['foundation', 'developing', 'secure', 'advanced'];
    this.levelDescriptions = {
      foundation: {
        name: 'Foundation',
        color: '#4CAF50',
        description: 'Essential concepts with maximum scaffolding and support',
        characteristics: [
          'Step-by-step guidance',
          'Visual aids and demonstrations',
          'Simplified terminology',
          'Structured worksheets',
          'Partner/group work encouraged',
          'Heavy scaffolding',
          'Success at this level: Understanding core concepts'
        ],
        bloomsLevel: ['Remember', 'Understand']
      },
      developing: {
        name: 'Developing',
        color: '#2196F3',
        description: 'Building confidence with guided practice and moderate support',
        characteristics: [
          'Structured tasks with guidance',
          'Parameter exploration',
          'Problem-solving with support',
          'Developing technical vocabulary',
          'Beginning independent decision-making',
          'Reference materials provided',
          'Success at this level: Applying knowledge with support'
        ],
        bloomsLevel: ['Understand', 'Apply']
      },
      secure: {
        name: 'Secure',
        color: '#FF9800',
        description: 'Independent application of knowledge and skills',
        characteristics: [
          'Self-directed tasks',
          'Problem-solving independently',
          'Creative application',
          'Technical justification',
          'Integration of multiple concepts',
          'Professional workflow emerging',
          'Success at this level: Independent competency'
        ],
        bloomsLevel: ['Apply', 'Analyze']
      },
      advanced: {
        name: 'Advanced',
        color: '#9C27B0',
        description: 'Extension, mastery, and professional-level challenges',
        characteristics: [
          'Advanced techniques',
          'Analysis and replication',
          'Creative mastery',
          'Research and investigation',
          'Professional-standard outputs',
          'Critical evaluation',
          'Success at this level: Mastery and extension'
        ],
        bloomsLevel: ['Analyze', 'Evaluate', 'Create']
      }
    };
  }

  /**
   * Get all differentiation levels
   */
  getLevels() {
    return this.levels;
  }

  /**
   * Get detailed information about a specific level
   */
  getLevelInfo(level) {
    if (!this.levelDescriptions[level]) {
      throw new Error(`Invalid differentiation level: ${level}`);
    }
    return this.levelDescriptions[level];
  }

  /**
   * Get all level descriptions
   */
  getAllLevelInfo() {
    return this.levelDescriptions;
  }

  /**
   * Validate that a lesson plan has all required differentiation components
   */
  validateLessonPlan(lessonPlan) {
    const errors = [];
    const warnings = [];

    // Check basic structure
    if (!lessonPlan.levels) {
      errors.push('Lesson plan must have a "levels" object');
      return { valid: false, errors, warnings };
    }

    // Validate each level
    this.levels.forEach(level => {
      if (!lessonPlan.levels[level]) {
        warnings.push(`Missing differentiation level: ${level}`);
        return;
      }

      const levelData = lessonPlan.levels[level];

      // Required fields
      if (!levelData.learningObjectives || levelData.learningObjectives.length === 0) {
        errors.push(`${level}: Missing or empty learning objectives`);
      }

      if (!levelData.activities || levelData.activities.length === 0) {
        errors.push(`${level}: Missing or empty activities`);
      }

      if (!levelData.successCriteria || levelData.successCriteria.length === 0) {
        warnings.push(`${level}: Missing success criteria`);
      }

      // Validate activities structure
      if (levelData.activities) {
        levelData.activities.forEach((activity, index) => {
          if (!activity.name) {
            errors.push(`${level}: Activity ${index + 1} missing name`);
          }
          if (!activity.description) {
            errors.push(`${level}: Activity ${index + 1} missing description`);
          }
        });
      }

      // Check for appropriate scaffolding at foundation/developing
      if ((level === 'foundation' || level === 'developing') && levelData.activities) {
        const hasScaffolding = levelData.activities.some(activity =>
          activity.scaffolding && activity.scaffolding.length > 0
        );
        if (!hasScaffolding) {
          warnings.push(`${level}: Consider adding scaffolding to activities`);
        }
      }

      // Check for independence/extension at secure/advanced
      if ((level === 'secure' || level === 'advanced') && levelData.activities) {
        const hasIndependence = levelData.activities.some(activity =>
          activity.independence || activity.extension
        );
        if (!hasIndependence) {
          warnings.push(`${level}: Consider adding independence/extension notes`);
        }
      }
    });

    return {
      valid: errors.length === 0,
      errors,
      warnings
    };
  }

  /**
   * Generate a basic lesson plan structure for a topic
   */
  generateBasicStructure(topic, duration = '90 minutes') {
    const structure = {
      id: this.generateId(),
      topic: topic,
      duration: duration,
      createdAt: new Date().toISOString(),
      levels: {}
    };

    this.levels.forEach(level => {
      structure.levels[level] = {
        learningObjectives: [],
        activities: [],
        resources: {
          required: [],
          support: []
        },
        successCriteria: [],
        assessment: {
          formative: '',
          summative: ''
        }
      };
    });

    return structure;
  }

  /**
   * Create an activity template
   */
  createActivity(name, description, duration, level) {
    const activity = {
      name,
      description,
      duration
    };

    // Add level-appropriate fields
    if (level === 'foundation' || level === 'developing') {
      activity.scaffolding = [];
    }

    if (level === 'secure') {
      activity.independence = '';
    }

    if (level === 'advanced') {
      activity.extension = '';
    }

    return activity;
  }

  /**
   * Suggest appropriate activity duration based on level and lesson duration
   */
  suggestActivityDuration(totalDuration, numberOfActivities, level) {
    // Parse duration (assumes format like "90 minutes")
    const totalMinutes = parseInt(totalDuration);
    if (isNaN(totalMinutes)) {
      return '20 mins';
    }

    // Foundation and developing may need more time due to scaffolding
    const timeMultiplier = (level === 'foundation' || level === 'developing') ? 1.2 : 1.0;
    const baseTime = (totalMinutes / numberOfActivities) * timeMultiplier;

    return `${Math.round(baseTime)} mins`;
  }

  /**
   * Get recommended number of activities based on lesson duration and level
   */
  recommendActivityCount(duration, level) {
    const totalMinutes = parseInt(duration);

    // Foundation: fewer, longer activities with more scaffolding
    // Advanced: potentially more varied activities
    const recommendations = {
      foundation: Math.max(2, Math.floor(totalMinutes / 30)),
      developing: Math.max(2, Math.floor(totalMinutes / 25)),
      secure: Math.max(3, Math.floor(totalMinutes / 25)),
      advanced: Math.max(3, Math.floor(totalMinutes / 25))
    };

    return recommendations[level] || 3;
  }

  /**
   * Generate learning objectives appropriate for level
   */
  generateLearningObjectiveTemplate(level, topic) {
    const templates = {
      foundation: [
        `Identify key concepts in ${topic}`,
        `Demonstrate basic ${topic} techniques with guidance`,
        `Recognize ${topic} in musical examples`
      ],
      developing: [
        `Explain the purpose and application of ${topic}`,
        `Apply ${topic} techniques with appropriate support`,
        `Begin to make informed decisions about ${topic}`
      ],
      secure: [
        `Independently apply ${topic} techniques`,
        `Make informed decisions about ${topic} in musical contexts`,
        `Integrate ${topic} with other production concepts`
      ],
      advanced: [
        `Demonstrate mastery of advanced ${topic} techniques`,
        `Analyze and replicate professional ${topic} approaches`,
        `Make sophisticated decisions about ${topic} in production contexts`
      ]
    };

    return templates[level] || [];
  }

  /**
   * Compare two levels to determine progression
   */
  getLevelProgression(fromLevel, toLevel) {
    const fromIndex = this.levels.indexOf(fromLevel);
    const toIndex = this.levels.indexOf(toLevel);

    if (fromIndex === -1 || toIndex === -1) {
      throw new Error('Invalid level comparison');
    }

    return {
      progression: toIndex - fromIndex,
      message: toIndex > fromIndex ? 'Advancing' : toIndex < fromIndex ? 'Reviewing' : 'Same level'
    };
  }

  /**
   * Get next level for progression
   */
  getNextLevel(currentLevel) {
    const currentIndex = this.levels.indexOf(currentLevel);
    if (currentIndex === -1 || currentIndex === this.levels.length - 1) {
      return null;
    }
    return this.levels[currentIndex + 1];
  }

  /**
   * Get previous level for review/scaffolding
   */
  getPreviousLevel(currentLevel) {
    const currentIndex = this.levels.indexOf(currentLevel);
    if (currentIndex <= 0) {
      return null;
    }
    return this.levels[currentIndex - 1];
  }

  /**
   * Generate a unique ID for lesson plans
   */
  generateId() {
    return `lesson-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Calculate total activity time for a level
   */
  calculateTotalTime(levelData) {
    if (!levelData.activities) return 0;

    return levelData.activities.reduce((total, activity) => {
      const duration = activity.duration || '0 mins';
      const minutes = parseInt(duration);
      return total + (isNaN(minutes) ? 0 : minutes);
    }, 0);
  }

  /**
   * Export level statistics
   */
  getLevelStatistics(lessonPlan) {
    const stats = {};

    this.levels.forEach(level => {
      if (!lessonPlan.levels[level]) {
        stats[level] = null;
        return;
      }

      const levelData = lessonPlan.levels[level];
      stats[level] = {
        objectivesCount: levelData.learningObjectives?.length || 0,
        activitiesCount: levelData.activities?.length || 0,
        totalTime: this.calculateTotalTime(levelData),
        hasScaffolding: levelData.activities?.some(a => a.scaffolding?.length > 0) || false,
        hasAssessment: !!(levelData.assessment?.formative || levelData.assessment?.summative),
        resourcesCount: (levelData.resources?.required?.length || 0) +
                       (levelData.resources?.support?.length || 0)
      };
    });

    return stats;
  }

  /**
   * Suggest improvements for a lesson plan
   */
  suggestImprovements(lessonPlan) {
    const suggestions = [];
    const validation = this.validateLessonPlan(lessonPlan);

    // Add validation warnings as suggestions
    suggestions.push(...validation.warnings);

    // Check for balance across levels
    const stats = this.getLevelStatistics(lessonPlan);
    const activityCounts = Object.values(stats)
      .filter(s => s !== null)
      .map(s => s.activitiesCount);

    const maxActivities = Math.max(...activityCounts);
    const minActivities = Math.min(...activityCounts);

    if (maxActivities - minActivities > 2) {
      suggestions.push('Consider balancing activity counts across levels for consistency');
    }

    // Check time allocation
    Object.entries(stats).forEach(([level, levelStats]) => {
      if (!levelStats) return;

      const expectedTime = parseInt(lessonPlan.duration);
      if (!isNaN(expectedTime) && levelStats.totalTime > expectedTime * 1.1) {
        suggestions.push(`${level}: Total activity time (${levelStats.totalTime} mins) exceeds lesson duration`);
      }
    });

    // Check for common misconceptions
    if (!lessonPlan.commonMisconceptions || lessonPlan.commonMisconceptions.length === 0) {
      suggestions.push('Consider adding common misconceptions to help teachers anticipate student difficulties');
    }

    return suggestions;
  }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = DifferentiationEngine;
}
