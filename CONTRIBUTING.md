# Contributing to the A-Level Music Technology Differentiation Framework

Thank you for your interest in contributing! This framework is designed to be a community resource for music technology teachers. Your expertise and lesson plans can help educators worldwide.

## Ways to Contribute

1. **Add New Topic Templates**
2. **Improve Existing Templates**
3. **Report Bugs or Issues**
4. **Suggest New Features**
5. **Share Success Stories**

---

## Adding New Templates

### Template Structure

Templates are stored in `src/data/templates.json`. Each template follows this structure:

```json
{
  "id": "unique-template-id",
  "topicId": "corresponding-topic-id",
  "title": "Lesson Title",
  "duration": "90 minutes",
  "levels": {
    "foundation": { ... },
    "developing": { ... },
    "secure": { ... },
    "advanced": { ... }
  },
  "commonMisconceptions": [ ... ],
  "crossCurricularLinks": [ ... ]
}
```

### Each Level Should Include:

```json
{
  "learningObjectives": [
    "List of clear, measurable objectives",
    "Using appropriate action verbs for the level"
  ],
  "activities": [
    {
      "name": "Activity Name",
      "duration": "20 mins",
      "description": "Detailed description of the activity",
      "scaffolding": [ ... ],  // For foundation/developing
      "independence": "...",    // For secure
      "extension": "..."        // For advanced
    }
  ],
  "resources": {
    "required": [ "List of required equipment/software" ],
    "support": [ "List of support materials" ]
  },
  "successCriteria": [
    "Clear criteria for success at this level"
  ],
  "assessment": {
    "formative": "Description of formative assessment",
    "summative": "Description of summative assessment"
  }
}
```

### Guidelines for Quality Templates

#### Learning Objectives

**Foundation Level:**
- Use: Identify, Recognize, List, Describe, Follow
- Focus on core concepts with scaffolding

**Developing Level:**
- Use: Explain, Demonstrate, Apply, Compare
- Building understanding and beginning application

**Secure Level:**
- Use: Analyze, Design, Implement, Integrate
- Independent application and problem-solving

**Advanced Level:**
- Use: Evaluate, Create, Synthesize, Critique
- Mastery and professional-level work

#### Activities

**Should Be:**
- ✅ Clear and detailed
- ✅ Time-specified (realistic durations)
- ✅ Appropriately challenging for the level
- ✅ Practically feasible in a classroom
- ✅ Aligned with learning objectives

**Should Include:**
- ✅ Step-by-step guidance (Foundation)
- ✅ Support materials and scaffolding
- ✅ Differentiation opportunities
- ✅ Assessment touchpoints

#### Scaffolding (Foundation/Developing)

Examples of good scaffolding:
- Visual guides and diagrams
- Step-by-step worksheets
- Video demonstrations
- Sentence starters
- Reference materials
- Glossaries
- Checklists

#### Independence Notes (Secure)

Describe how students work autonomously:
- Goal-based descriptions
- Expected decision-making
- Problem-solving approaches
- Assessment criteria

#### Extension (Advanced)

Provide genuine extension, not just "more work":
- Advanced techniques
- Research components
- Analysis of professional work
- Creative applications
- Cross-topic integration

### Template Checklist

Before submitting a template, ensure:

- [ ] All four levels are complete
- [ ] Learning objectives use appropriate Bloom's verbs
- [ ] Activities have realistic time allocations
- [ ] Scaffolding is provided for Foundation/Developing
- [ ] Resources lists are comprehensive
- [ ] Success criteria are clear and measurable
- [ ] Assessment strategies are described
- [ ] Common misconceptions are listed
- [ ] Grammar and spelling are correct
- [ ] Formatting is consistent with existing templates

---

## Adding New Topics

Topics are defined in `src/data/topics.json`:

```json
{
  "id": "unique-topic-id",
  "name": "Topic Name",
  "category": "Recording|Mixing|Production|Theory|Technology|Mastering",
  "description": "Clear description of the topic",
  "keywords": ["keyword1", "keyword2", "keyword3"]
}
```

### Topic Guidelines

- **ID:** Use kebab-case (e.g., "midi-sequencing")
- **Name:** Clear, specific topic name
- **Category:** Choose from existing categories
- **Description:** 1-2 sentences explaining the topic
- **Keywords:** 3-7 relevant keywords for search

---

## Improving Existing Templates

Found an issue or have suggestions? You can:

1. **Directly edit** `src/data/templates.json`
2. **Explain your changes** in the pull request
3. **Provide rationale** for significant modifications

### Types of Improvements Welcome

- Correcting errors or typos
- Adding missing scaffolding
- Improving activity descriptions
- Updating for new software/techniques
- Adding resources
- Refining learning objectives
- Clarifying success criteria

---

## Code Contributions

### Frontend Development

The framework uses vanilla JavaScript (no frameworks):

- **DifferentiationEngine** (`src/js/differentiationEngine.js`): Core logic
- **LessonManager** (`src/js/lessonManager.js`): CRUD operations
- **TemplateLibrary** (`src/js/templateLibrary.js`): Template management
- **Core** (`src/js/core.js`): Main application controller

### Coding Standards

- Use clear, descriptive variable names
- Comment complex logic
- Follow existing code style
- Test thoroughly before submitting

### Testing Your Changes

1. Open `index.html` in a browser
2. Test all differentiation levels
3. Try creating, saving, and loading lessons
4. Check for console errors (F12)
5. Test on multiple browsers if possible

---

## Submission Process

### For Templates

1. **Edit** `src/data/templates.json` or `src/data/topics.json`
2. **Test** by loading the template in the application
3. **Submit** as a pull request or share the JSON

### For Code

1. **Fork** the repository
2. **Create a branch** for your feature
3. **Make changes** with clear commit messages
4. **Test thoroughly**
5. **Submit a pull request** with description

---

## Template Examples

### Example: Simple Topic Addition

```json
{
  "id": "sidechain-compression",
  "name": "Sidechain Compression Techniques",
  "category": "Mixing",
  "description": "Using external sidechain signals to create dynamic ducking and pumping effects",
  "keywords": ["sidechain", "ducking", "pumping", "compression", "EDM"]
}
```

### Example: Activity (Foundation Level)

```json
{
  "name": "Understanding Sidechain Basics",
  "duration": "20 mins",
  "description": "Listen to examples of sidechain compression in electronic music. Identify the 'pumping' effect and understand when it occurs. Use a pre-configured session to observe the gain reduction meter responding to kick drum.",
  "scaffolding": [
    "Audio examples clearly labeled: 'With Sidechain' and 'Without Sidechain'",
    "Visual diagram showing kick drum triggering bass reduction",
    "Pre-loaded DAW session with sidechain already configured",
    "Listening worksheet with guided questions"
  ]
}
```

---

## Recognition

Contributors will be:
- Listed in project acknowledgments
- Credited in template metadata (optional)
- Part of a community improving music tech education

---

## Questions?

- **Documentation:** See README.md and USAGE_GUIDE.md
- **Technical Issues:** Open an issue on GitHub
- **Template Questions:** Contact the maintainers

---

## Code of Conduct

### Our Commitment

We are committed to providing a welcoming, inclusive, and harassment-free experience for everyone.

### Expected Behavior

- Be respectful and professional
- Provide constructive feedback
- Focus on what's best for education
- Show empathy toward other contributors

### Unacceptable Behavior

- Harassment or discrimination
- Trolling or insulting comments
- Unprofessional conduct

---

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for helping make music technology education better for everyone! 🎵**
