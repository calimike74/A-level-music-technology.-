/**
 * Core.js
 * Main application controller for A-level Music Technology Differentiation Framework
 * Coordinates all modules and manages UI interactions
 */

class DifferentiationApp {
  constructor() {
    this.engine = new DifferentiationEngine();
    this.lessonManager = new LessonManager(this.engine);
    this.templateLibrary = new TemplateLibrary();
    this.currentView = 'home';
    this.initialized = false;
  }

  /**
   * Initialize the application
   */
  async init() {
    console.log('Initializing A-Level Music Technology Differentiation Framework...');

    try {
      // Load template library
      const loadResult = await this.templateLibrary.loadData();

      if (!loadResult.success) {
        throw new Error(`Failed to load templates: ${loadResult.error}`);
      }

      console.log(`Loaded ${loadResult.templates} templates and ${loadResult.topics} topics`);

      // Setup UI
      this.setupEventListeners();
      this.renderHome();

      // Enable auto-save
      this.lessonManager.enableAutoSave();

      this.initialized = true;
      console.log('Application initialized successfully');

      return true;
    } catch (error) {
      console.error('Initialization failed:', error);
      this.showError('Failed to initialize application', error.message);
      return false;
    }
  }

  /**
   * Setup event listeners
   */
  setupEventListeners() {
    // Navigation
    document.getElementById('nav-home')?.addEventListener('click', () => this.showView('home'));
    document.getElementById('nav-create')?.addEventListener('click', () => this.showView('create'));
    document.getElementById('nav-templates')?.addEventListener('click', () => this.showView('templates'));
    document.getElementById('nav-saved')?.addEventListener('click', () => this.showView('saved'));

    // Create new lesson
    document.getElementById('btn-create-new')?.addEventListener('click', () => this.createNewLesson());

    // Load template
    document.getElementById('template-search')?.addEventListener('input', (e) =>
      this.searchTemplates(e.target.value)
    );

    // Save/Export
    document.getElementById('btn-save')?.addEventListener('click', () => this.saveCurrentLesson());
    document.getElementById('btn-export-json')?.addEventListener('click', () => this.exportJSON());
    document.getElementById('btn-export-print')?.addEventListener('click', () => this.exportPrint());

    // Import
    document.getElementById('btn-import')?.addEventListener('click', () => this.importLesson());

    // Level tabs
    this.engine.getLevels().forEach(level => {
      document.getElementById(`tab-${level}`)?.addEventListener('click', () =>
        this.showLevel(level)
      );
    });
  }

  /**
   * Show a specific view
   */
  showView(viewName) {
    this.currentView = viewName;

    // Hide all views
    document.querySelectorAll('.view').forEach(view => {
      view.classList.add('hidden');
    });

    // Show selected view
    const targetView = document.getElementById(`view-${viewName}`);
    if (targetView) {
      targetView.classList.remove('hidden');
    }

    // Update nav
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.remove('active');
    });
    document.getElementById(`nav-${viewName}`)?.classList.add('active');

    // Render view content
    switch (viewName) {
      case 'home':
        this.renderHome();
        break;
      case 'create':
        this.renderCreateView();
        break;
      case 'templates':
        this.renderTemplatesView();
        break;
      case 'saved':
        this.renderSavedLessonsView();
        break;
    }
  }

  /**
   * Render home view
   */
  renderHome() {
    const content = document.getElementById('home-content');
    if (!content) return;

    const stats = this.templateLibrary.getLibraryStatistics();

    content.innerHTML = `
      <div class="hero">
        <h1>A-Level Music Technology Differentiation Framework</h1>
        <p class="subtitle">Supporting every student from foundation to mastery</p>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-number">${stats.totalTopics}</div>
          <div class="stat-label">A-Level Topics</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">${stats.totalTemplates}</div>
          <div class="stat-label">Pre-built Templates</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">4</div>
          <div class="stat-label">Differentiation Levels</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">${this.lessonManager.getAllSavedLessons().length}</div>
          <div class="stat-label">Your Saved Lessons</div>
        </div>
      </div>

      <div class="quick-actions">
        <h2>Quick Actions</h2>
        <div class="action-buttons">
          <button class="btn btn-primary" onclick="app.showView('create')">
            <span class="icon">+</span>
            Create New Lesson
          </button>
          <button class="btn btn-secondary" onclick="app.showView('templates')">
            <span class="icon">📚</span>
            Browse Templates
          </button>
          <button class="btn btn-secondary" onclick="app.showView('saved')">
            <span class="icon">💾</span>
            My Saved Lessons
          </button>
        </div>
      </div>

      <div class="features-grid">
        <div class="feature-card">
          <h3>🎯 Four-Tier Differentiation</h3>
          <p>Foundation, Developing, Secure, and Advanced levels ensure every student is appropriately challenged.</p>
        </div>
        <div class="feature-card">
          <h3>🎵 Curriculum-Aligned</h3>
          <p>Pre-built templates covering the full A-level Music Technology specification.</p>
        </div>
        <div class="feature-card">
          <h3>📝 Comprehensive Planning</h3>
          <p>Learning objectives, activities, resources, and assessment all in one place.</p>
        </div>
        <div class="feature-card">
          <h3>💡 Evidence-Based</h3>
          <p>Built on research-backed differentiation principles and Bloom's Taxonomy.</p>
        </div>
      </div>
    `;
  }

  /**
   * Render templates view
   */
  renderTemplatesView() {
    const content = document.getElementById('templates-content');
    if (!content) return;

    const categories = this.templateLibrary.getCategories();
    const allTopics = this.templateLibrary.getAllTopicsWithTemplateInfo();

    let html = `
      <div class="view-header">
        <h2>Lesson Templates</h2>
        <p>Browse and use pre-built differentiated lesson plans</p>
      </div>

      <div class="search-box">
        <input type="text" id="template-search" placeholder="Search topics..." />
      </div>

      <div class="category-tabs">
        <button class="category-tab active" data-category="all">All Topics</button>
        ${categories.map(cat => `
          <button class="category-tab" data-category="${cat}">${cat}</button>
        `).join('')}
      </div>

      <div class="templates-grid" id="templates-grid">
    `;

    allTopics.forEach(topic => {
      const hasTemplate = topic.hasTemplate;
      html += `
        <div class="topic-card ${!hasTemplate ? 'no-template' : ''}" data-category="${topic.category}">
          <div class="topic-header">
            <h3>${topic.name}</h3>
            <span class="topic-category">${topic.category}</span>
          </div>
          <p>${topic.description}</p>
          <div class="topic-keywords">
            ${topic.keywords.slice(0, 3).map(k => `<span class="keyword">${k}</span>`).join('')}
          </div>
          ${hasTemplate ? `
            <button class="btn btn-sm btn-primary" onclick="app.loadTemplate('${topic.id}')">
              Use Template
            </button>
          ` : `
            <button class="btn btn-sm btn-secondary" onclick="app.createLessonForTopic('${topic.id}')">
              Create Custom
            </button>
          `}
        </div>
      `;
    });

    html += `</div>`;
    content.innerHTML = html;

    // Setup category filtering
    document.querySelectorAll('.category-tab').forEach(tab => {
      tab.addEventListener('click', (e) => {
        document.querySelectorAll('.category-tab').forEach(t => t.classList.remove('active'));
        e.target.classList.add('active');

        const category = e.target.dataset.category;
        document.querySelectorAll('.topic-card').forEach(card => {
          if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  /**
   * Load and use a template
   */
  loadTemplate(topicId) {
    const templates = this.templateLibrary.getTemplatesForTopic(topicId);

    if (templates.length === 0) {
      this.showError('No template available', 'This topic does not have a pre-built template yet.');
      return;
    }

    // Use the first template (in a real app, might show selection if multiple)
    const template = templates[0];
    const cloned = this.templateLibrary.cloneTemplate(template.id);

    this.lessonManager.loadLesson(cloned);
    this.showView('create');
    this.renderLessonEditor();

    this.showSuccess('Template loaded', `Loaded: ${template.title}`);
  }

  /**
   * Create lesson for a topic
   */
  createLessonForTopic(topicId) {
    const topic = this.templateLibrary.getTopicById(topicId);
    if (!topic) return;

    this.lessonManager.createLesson(topic.name, '90 minutes');
    this.showView('create');
    this.renderLessonEditor();

    this.showSuccess('Lesson created', `Created new lesson for: ${topic.name}`);
  }

  /**
   * Render create/edit view
   */
  renderCreateView() {
    const content = document.getElementById('create-content');
    if (!content) return;

    const lesson = this.lessonManager.getCurrentLesson();

    if (!lesson) {
      content.innerHTML = `
        <div class="empty-state">
          <h2>No Lesson Loaded</h2>
          <p>Create a new lesson or load a template to get started.</p>
          <button class="btn btn-primary" onclick="app.showCreateLessonDialog()">
            Create New Lesson
          </button>
          <button class="btn btn-secondary" onclick="app.showView('templates')">
            Browse Templates
          </button>
        </div>
      `;
      return;
    }

    this.renderLessonEditor();
  }

  /**
   * Render lesson editor
   */
  renderLessonEditor() {
    const content = document.getElementById('create-content');
    if (!content) return;

    const lesson = this.lessonManager.getCurrentLesson();
    if (!lesson) return;

    const validation = this.engine.validateLessonPlan(lesson);
    const stats = this.engine.getLevelStatistics(lesson);

    let html = `
      <div class="lesson-header">
        <div class="lesson-title-area">
          <h2 contenteditable="true" id="lesson-topic">${lesson.topic}</h2>
          <div class="lesson-meta">
            <input type="text" id="lesson-duration" value="${lesson.duration}" />
            <span class="validation-badge ${validation.valid ? 'valid' : 'invalid'}">
              ${validation.valid ? '✓ Valid' : '⚠ ' + validation.errors.length + ' issues'}
            </span>
          </div>
        </div>
        <div class="lesson-actions">
          <button class="btn btn-sm" onclick="app.saveCurrentLesson()">💾 Save</button>
          <button class="btn btn-sm" onclick="app.exportJSON()">📄 Export JSON</button>
          <button class="btn btn-sm" onclick="app.exportPrint()">🖨 Print</button>
        </div>
      </div>

      ${validation.warnings.length > 0 ? `
        <div class="alert alert-warning">
          <strong>Suggestions:</strong>
          <ul>
            ${validation.warnings.map(w => `<li>${w}</li>`).join('')}
          </ul>
        </div>
      ` : ''}

      <div class="level-tabs">
        ${this.engine.getLevels().map((level, index) => {
          const levelInfo = this.engine.getLevelInfo(level);
          const levelStats = stats[level];
          return `
            <button class="level-tab ${index === 0 ? 'active' : ''}"
                    id="tab-${level}"
                    data-level="${level}"
                    style="border-bottom-color: ${levelInfo.color}">
              <div class="level-tab-title">${levelInfo.name}</div>
              <div class="level-tab-stats">
                ${levelStats ? `${levelStats.objectivesCount} obj • ${levelStats.activitiesCount} act` : 'Empty'}
              </div>
            </button>
          `;
        }).join('')}
      </div>

      <div class="level-content" id="level-content">
        <!-- Level content will be rendered here -->
      </div>
    `;

    content.innerHTML = html;

    // Setup level tabs
    document.querySelectorAll('.level-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const level = tab.dataset.level;
        this.showLevel(level);
      });
    });

    // Show first level
    this.showLevel('foundation');
  }

  /**
   * Show a specific differentiation level
   */
  showLevel(level) {
    // Update active tab
    document.querySelectorAll('.level-tab').forEach(tab => {
      tab.classList.remove('active');
    });
    document.getElementById(`tab-${level}`)?.classList.add('active');

    // Render level content
    const content = document.getElementById('level-content');
    if (!content) return;

    const lesson = this.lessonManager.getCurrentLesson();
    if (!lesson || !lesson.levels[level]) return;

    const levelData = lesson.levels[level];
    const levelInfo = this.engine.getLevelInfo(level);

    let html = `
      <div class="level-info-panel" style="border-left-color: ${levelInfo.color}">
        <h3>${levelInfo.name} Level</h3>
        <p>${levelInfo.description}</p>
        <div class="characteristics">
          ${levelInfo.characteristics.map(c => `<span class="char-badge">${c}</span>`).join('')}
        </div>
      </div>

      <div class="level-section">
        <h3>Learning Objectives</h3>
        <div class="objectives-list">
          ${(levelData.learningObjectives || []).map((obj, i) => `
            <div class="objective-item">
              <input type="text" value="${obj}" data-index="${i}"
                     onchange="app.updateObjective('${level}', ${i}, this.value)" />
              <button class="btn-icon" onclick="app.removeObjective('${level}', ${i})">×</button>
            </div>
          `).join('')}
          <button class="btn btn-sm" onclick="app.addObjective('${level}')">+ Add Objective</button>
        </div>
      </div>

      <div class="level-section">
        <h3>Activities</h3>
        <div class="activities-list">
          ${(levelData.activities || []).map((activity, i) => this.renderActivity(activity, i, level)).join('')}
          <button class="btn btn-sm" onclick="app.addActivity('${level}')">+ Add Activity</button>
        </div>
      </div>

      <div class="level-section">
        <h3>Resources</h3>
        <div class="resources-section">
          <div class="resource-group">
            <h4>Required</h4>
            ${(levelData.resources?.required || []).map((res, i) => `
              <div class="resource-item">
                <input type="text" value="${res}" onchange="app.updateResource('${level}', 'required', ${i}, this.value)" />
                <button class="btn-icon" onclick="app.removeResource('${level}', 'required', ${i})">×</button>
              </div>
            `).join('')}
            <button class="btn btn-sm" onclick="app.addResource('${level}', 'required')">+ Add Required Resource</button>
          </div>
          <div class="resource-group">
            <h4>Support Materials</h4>
            ${(levelData.resources?.support || []).map((res, i) => `
              <div class="resource-item">
                <input type="text" value="${res}" onchange="app.updateResource('${level}', 'support', ${i}, this.value)" />
                <button class="btn-icon" onclick="app.removeResource('${level}', 'support', ${i})">×</button>
              </div>
            `).join('')}
            <button class="btn btn-sm" onclick="app.addResource('${level}', 'support')">+ Add Support Material</button>
          </div>
        </div>
      </div>

      <div class="level-section">
        <h3>Success Criteria</h3>
        <div class="success-criteria-list">
          ${(levelData.successCriteria || []).map((criterion, i) => `
            <div class="criterion-item">
              <input type="text" value="${criterion}"
                     onchange="app.updateSuccessCriterion('${level}', ${i}, this.value)" />
              <button class="btn-icon" onclick="app.removeSuccessCriterion('${level}', ${i})">×</button>
            </div>
          `).join('')}
          <button class="btn btn-sm" onclick="app.addSuccessCriterion('${level}')">+ Add Criterion</button>
        </div>
      </div>

      <div class="level-section">
        <h3>Assessment</h3>
        <div class="assessment-section">
          <div class="assessment-group">
            <label>Formative Assessment</label>
            <textarea id="assessment-formative-${level}"
                      onchange="app.updateAssessment('${level}', 'formative', this.value)"
                      placeholder="How will you assess understanding during the lesson?"
            >${levelData.assessment?.formative || ''}</textarea>
          </div>
          <div class="assessment-group">
            <label>Summative Assessment</label>
            <textarea id="assessment-summative-${level}"
                      onchange="app.updateAssessment('${level}', 'summative', this.value)"
                      placeholder="How will you assess final understanding?"
            >${levelData.assessment?.summative || ''}</textarea>
          </div>
        </div>
      </div>
    `;

    content.innerHTML = html;
  }

  /**
   * Render an activity
   */
  renderActivity(activity, index, level) {
    return `
      <div class="activity-card">
        <div class="activity-header">
          <input type="text" class="activity-name" value="${activity.name || ''}"
                 onchange="app.updateActivityField('${level}', ${index}, 'name', this.value)"
                 placeholder="Activity name" />
          <input type="text" class="activity-duration" value="${activity.duration || ''}"
                 onchange="app.updateActivityField('${level}', ${index}, 'duration', this.value)"
                 placeholder="20 mins" />
          <button class="btn-icon" onclick="app.removeActivity('${level}', ${index})">×</button>
        </div>
        <textarea class="activity-description"
                  onchange="app.updateActivityField('${level}', ${index}, 'description', this.value)"
                  placeholder="Activity description"
        >${activity.description || ''}</textarea>

        ${activity.scaffolding !== undefined ? `
          <div class="scaffolding-section">
            <h5>Scaffolding</h5>
            ${(activity.scaffolding || []).map((scaffold, i) => `
              <div class="scaffold-item">
                <input type="text" value="${scaffold}"
                       onchange="app.updateScaffolding('${level}', ${index}, ${i}, this.value)" />
                <button class="btn-icon" onclick="app.removeScaffolding('${level}', ${index}, ${i})">×</button>
              </div>
            `).join('')}
            <button class="btn btn-xs" onclick="app.addScaffolding('${level}', ${index})">+ Add Scaffolding</button>
          </div>
        ` : ''}

        ${activity.independence !== undefined ? `
          <div class="independence-section">
            <label>Independence Notes</label>
            <textarea onchange="app.updateActivityField('${level}', ${index}, 'independence', this.value)"
                      placeholder="How students work independently"
            >${activity.independence || ''}</textarea>
          </div>
        ` : ''}

        ${activity.extension !== undefined ? `
          <div class="extension-section">
            <label>Extension Opportunities</label>
            <textarea onchange="app.updateActivityField('${level}', ${index}, 'extension', this.value)"
                      placeholder="Extension activities for advanced students"
            >${activity.extension || ''}</textarea>
          </div>
        ` : ''}
      </div>
    `;
  }

  /**
   * Activity management methods
   */
  addActivity(level) {
    const lesson = this.lessonManager.getCurrentLesson();
    if (!lesson) return;

    const activity = this.engine.createActivity('New Activity', '', '20 mins', level);
    this.lessonManager.addActivity(level, activity);
    this.showLevel(level);
  }

  removeActivity(level, index) {
    if (confirm('Remove this activity?')) {
      this.lessonManager.removeActivity(level, index);
      this.showLevel(level);
    }
  }

  updateActivityField(level, index, field, value) {
    const lesson = this.lessonManager.getCurrentLesson();
    if (!lesson || !lesson.levels[level] || !lesson.levels[level].activities[index]) return;

    lesson.levels[level].activities[index][field] = value;
    this.lessonManager.updateLesson(lesson);
  }

  addScaffolding(level, activityIndex) {
    const lesson = this.lessonManager.getCurrentLesson();
    if (!lesson || !lesson.levels[level] || !lesson.levels[level].activities[activityIndex]) return;

    if (!lesson.levels[level].activities[activityIndex].scaffolding) {
      lesson.levels[level].activities[activityIndex].scaffolding = [];
    }

    lesson.levels[level].activities[activityIndex].scaffolding.push('New scaffolding item');
    this.lessonManager.updateLesson(lesson);
    this.showLevel(level);
  }

  updateScaffolding(level, activityIndex, scaffoldIndex, value) {
    const lesson = this.lessonManager.getCurrentLesson();
    if (!lesson || !lesson.levels[level] || !lesson.levels[level].activities[activityIndex]) return;

    lesson.levels[level].activities[activityIndex].scaffolding[scaffoldIndex] = value;
    this.lessonManager.updateLesson(lesson);
  }

  removeScaffolding(level, activityIndex, scaffoldIndex) {
    const lesson = this.lessonManager.getCurrentLesson();
    if (!lesson || !lesson.levels[level] || !lesson.levels[level].activities[activityIndex]) return;

    lesson.levels[level].activities[activityIndex].scaffolding.splice(scaffoldIndex, 1);
    this.lessonManager.updateLesson(lesson);
    this.showLevel(level);
  }

  /**
   * Objective management
   */
  addObjective(level) {
    this.lessonManager.addObjective(level, 'New learning objective');
    this.showLevel(level);
  }

  updateObjective(level, index, value) {
    const lesson = this.lessonManager.getCurrentLesson();
    if (!lesson || !lesson.levels[level]) return;

    lesson.levels[level].learningObjectives[index] = value;
    this.lessonManager.updateLesson(lesson);
  }

  removeObjective(level, index) {
    const lesson = this.lessonManager.getCurrentLesson();
    if (!lesson || !lesson.levels[level]) return;

    lesson.levels[level].learningObjectives.splice(index, 1);
    this.lessonManager.updateLesson(lesson);
    this.showLevel(level);
  }

  /**
   * Resource management
   */
  addResource(level, type) {
    this.lessonManager.addResource(level, 'New resource', type);
    this.showLevel(level);
  }

  updateResource(level, type, index, value) {
    const lesson = this.lessonManager.getCurrentLesson();
    if (!lesson || !lesson.levels[level]) return;

    lesson.levels[level].resources[type][index] = value;
    this.lessonManager.updateLesson(lesson);
  }

  removeResource(level, type, index) {
    const lesson = this.lessonManager.getCurrentLesson();
    if (!lesson || !lesson.levels[level]) return;

    lesson.levels[level].resources[type].splice(index, 1);
    this.lessonManager.updateLesson(lesson);
    this.showLevel(level);
  }

  /**
   * Success criteria management
   */
  addSuccessCriterion(level) {
    this.lessonManager.addSuccessCriterion(level, 'New success criterion');
    this.showLevel(level);
  }

  updateSuccessCriterion(level, index, value) {
    const lesson = this.lessonManager.getCurrentLesson();
    if (!lesson || !lesson.levels[level]) return;

    lesson.levels[level].successCriteria[index] = value;
    this.lessonManager.updateLesson(lesson);
  }

  removeSuccessCriterion(level, index) {
    const lesson = this.lessonManager.getCurrentLesson();
    if (!lesson || !lesson.levels[level]) return;

    lesson.levels[level].successCriteria.splice(index, 1);
    this.lessonManager.updateLesson(lesson);
    this.showLevel(level);
  }

  /**
   * Assessment management
   */
  updateAssessment(level, type, value) {
    const lesson = this.lessonManager.getCurrentLesson();
    if (!lesson || !lesson.levels[level]) return;

    if (!lesson.levels[level].assessment) {
      lesson.levels[level].assessment = {};
    }

    lesson.levels[level].assessment[type] = value;
    this.lessonManager.updateLesson(lesson);
  }

  /**
   * Save current lesson
   */
  saveCurrentLesson() {
    try {
      const success = this.lessonManager.saveToLocalStorage();
      if (success) {
        this.showSuccess('Saved', 'Lesson saved successfully');
      } else {
        this.showError('Save failed', 'Could not save lesson');
      }
    } catch (error) {
      this.showError('Save failed', error.message);
    }
  }

  /**
   * Export as JSON
   */
  exportJSON() {
    try {
      const json = this.lessonManager.exportAsJSON();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = `lesson-${this.lessonManager.getCurrentLesson().topic.replace(/\s+/g, '-')}.json`;
      a.click();

      URL.revokeObjectURL(url);
      this.showSuccess('Exported', 'Lesson exported as JSON');
    } catch (error) {
      this.showError('Export failed', error.message);
    }
  }

  /**
   * Export for printing
   */
  exportPrint() {
    window.print();
  }

  /**
   * Render saved lessons view
   */
  renderSavedLessonsView() {
    const content = document.getElementById('saved-content');
    if (!content) return;

    const savedLessons = this.lessonManager.getAllSavedLessons();

    if (savedLessons.length === 0) {
      content.innerHTML = `
        <div class="empty-state">
          <h2>No Saved Lessons</h2>
          <p>You haven't saved any lessons yet.</p>
          <button class="btn btn-primary" onclick="app.showView('create')">
            Create Your First Lesson
          </button>
        </div>
      `;
      return;
    }

    let html = `
      <div class="view-header">
        <h2>My Saved Lessons</h2>
        <p>Manage your saved differentiated lesson plans</p>
      </div>

      <div class="saved-lessons-grid">
    `;

    savedLessons.forEach(lesson => {
      const summary = this.lessonManager.getLessonSummary(lesson);
      html += `
        <div class="saved-lesson-card">
          <h3>${lesson.topic}</h3>
          <div class="lesson-meta">
            <span>📅 ${new Date(lesson.metadata?.modified || '').toLocaleDateString()}</span>
            <span>⏱ ${lesson.duration}</span>
            <span>📊 ${summary.levels} levels</span>
          </div>
          <div class="lesson-actions">
            <button class="btn btn-sm btn-primary" onclick="app.loadSavedLesson('${lesson.id}')">
              Open
            </button>
            <button class="btn btn-sm" onclick="app.duplicateLesson('${lesson.id}')">
              Duplicate
            </button>
            <button class="btn btn-sm btn-danger" onclick="app.deleteSavedLesson('${lesson.id}')">
              Delete
            </button>
          </div>
        </div>
      `;
    });

    html += `</div>`;
    content.innerHTML = html;
  }

  /**
   * Load a saved lesson
   */
  loadSavedLesson(lessonId) {
    try {
      this.lessonManager.loadFromLocalStorage(lessonId);
      this.showView('create');
      this.renderLessonEditor();
      this.showSuccess('Loaded', 'Lesson loaded successfully');
    } catch (error) {
      this.showError('Load failed', error.message);
    }
  }

  /**
   * Delete a saved lesson
   */
  deleteSavedLesson(lessonId) {
    if (confirm('Are you sure you want to delete this lesson?')) {
      this.lessonManager.deleteSavedLesson(lessonId);
      this.renderSavedLessonsView();
      this.showSuccess('Deleted', 'Lesson deleted');
    }
  }

  /**
   * Show notification
   */
  showNotification(type, title, message) {
    const notification = document.getElementById('notification');
    if (!notification) return;

    notification.className = `notification ${type}`;
    notification.innerHTML = `
      <strong>${title}</strong>
      <p>${message}</p>
    `;
    notification.classList.add('show');

    setTimeout(() => {
      notification.classList.remove('show');
    }, 3000);
  }

  showSuccess(title, message) {
    this.showNotification('success', title, message);
  }

  showError(title, message) {
    this.showNotification('error', title, message);
  }

  /**
   * Show create lesson dialog
   */
  showCreateLessonDialog() {
    const topic = prompt('Enter lesson topic:');
    if (topic) {
      this.lessonManager.createLesson(topic);
      this.renderLessonEditor();
    }
  }
}

// Initialize app when DOM is ready
let app;
document.addEventListener('DOMContentLoaded', () => {
  app = new DifferentiationApp();
  app.init();
});
