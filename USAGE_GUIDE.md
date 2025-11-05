# A-Level Music Technology Differentiation Framework - Usage Guide

## Table of Contents
1. [Getting Started](#getting-started)
2. [Understanding Differentiation Levels](#understanding-differentiation-levels)
3. [Creating Your First Lesson Plan](#creating-your-first-lesson-plan)
4. [Using Pre-Built Templates](#using-pre-built-templates)
5. [Customizing Lesson Plans](#customizing-lesson-plans)
6. [Best Practices](#best-practices)
7. [Advanced Features](#advanced-features)
8. [Troubleshooting](#troubleshooting)

---

## Getting Started

### Installation & Setup

1. **Clone or download** this repository to your computer
2. **Open the application** in one of two ways:

   **Option A: Direct File Access** (Simplest)
   - Simply double-click `index.html` to open in your browser
   - Works immediately with no setup required

   **Option B: Local Server** (Recommended for full functionality)
   ```bash
   # Using Python (if installed)
   python3 -m http.server 8000
   # Then navigate to: http://localhost:8000

   # OR using Node.js (if installed)
   npx http-server -p 8000
   # Then navigate to: http://localhost:8000
   ```

3. **Browser Requirements**: Modern browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)

### First Launch

When you first open the application, you'll see:
- **Home Dashboard**: Overview of the framework
- **Statistics**: Number of topics, templates, and your saved lessons
- **Quick Actions**: Buttons to create new lessons or browse templates

---

## Understanding Differentiation Levels

The framework uses a **four-tier differentiation system** based on educational research and Bloom's Taxonomy:

### 🟢 Foundation Level
**For students who need maximum support and scaffolding**

- **Characteristics:**
  - Step-by-step guidance with clear instructions
  - Visual aids and demonstrations
  - Simplified terminology
  - Structured worksheets and checklists
  - Partner/group work encouraged
  - Heavy scaffolding throughout

- **Learning Focus:** Remember & Understand (Bloom's Taxonomy)

- **Example Activities:**
  - Following guided demonstrations
  - Completing worksheets with visual aids
  - Using preset settings with teacher guidance
  - Observing and identifying concepts

### 🔵 Developing Level
**For students building confidence and beginning to work more independently**

- **Characteristics:**
  - Structured tasks with moderate guidance
  - Parameter exploration with support
  - Problem-solving with reference materials
  - Developing technical vocabulary
  - Beginning independent decision-making

- **Learning Focus:** Understand & Apply (Bloom's Taxonomy)

- **Example Activities:**
  - Systematic exploration with guided questions
  - Applying techniques to different scenarios
  - Using troubleshooting guides
  - Starting to make informed choices

### 🟠 Secure Level
**For students working independently and confidently**

- **Characteristics:**
  - Self-directed tasks with clear goals
  - Independent problem-solving
  - Creative application of knowledge
  - Technical justification required
  - Integration of multiple concepts

- **Learning Focus:** Apply & Analyze (Bloom's Taxonomy)

- **Example Activities:**
  - Independent project completion
  - Creative application of techniques
  - Critical evaluation of own work
  - Solving complex problems independently

### 🟣 Advanced Level
**For students ready for extension and mastery-level work**

- **Characteristics:**
  - Advanced techniques and concepts
  - Analysis and replication of professional work
  - Research and investigation
  - Professional-standard outputs
  - Critical evaluation and reflection

- **Learning Focus:** Analyze, Evaluate & Create (Bloom's Taxonomy)

- **Example Activities:**
  - Analyzing professional productions
  - Implementing advanced techniques
  - Creating production-ready work
  - Research-based projects

---

## Creating Your First Lesson Plan

### Step 1: Start a New Lesson

1. Click **"Create New Lesson"** from the home page or navigation
2. You'll be prompted to enter a topic name
3. Choose duration (default: 90 minutes for typical A-level lesson)

### Step 2: Add Learning Objectives

For each differentiation level:

1. Click on the level tab (Foundation, Developing, Secure, Advanced)
2. In the "Learning Objectives" section, click **"+ Add Objective"**
3. Write clear, measurable objectives using action verbs:

**Examples:**
- **Foundation:** "Identify the main controls on a compressor plugin"
- **Developing:** "Explain how threshold and ratio affect compression"
- **Secure:** "Independently apply compression to achieve specific sonic goals"
- **Advanced:** "Analyze and replicate compression techniques from professional recordings"

### Step 3: Create Activities

1. In the "Activities" section, click **"+ Add Activity"**
2. Fill in:
   - **Activity Name:** Clear, descriptive title
   - **Duration:** Time allocated (e.g., "25 mins")
   - **Description:** What students will do

3. Add level-appropriate support:
   - **Foundation/Developing:** Add scaffolding items (worksheets, guides, demonstrations)
   - **Secure:** Add independence notes (how students work autonomously)
   - **Advanced:** Add extension opportunities

### Step 4: Specify Resources

Add two types of resources:

**Required Resources:**
- Equipment needed (microphones, audio interfaces, DAW)
- Software plugins
- Audio files or tracks

**Support Materials:**
- Worksheets and handouts
- Reference guides
- Tutorial videos
- Troubleshooting flowcharts

### Step 5: Define Success Criteria

Add measurable success criteria for each level:

**Examples:**
- "Can explain what compression does in simple terms"
- "Successfully applies compression with appropriate settings"
- "Creates professional-quality compressed tracks with technical justification"

### Step 6: Add Assessment

For each level, define:

**Formative Assessment:** How you'll check understanding during the lesson
- Examples: Observation, questioning, peer feedback, exit tickets

**Summative Assessment:** How you'll assess final understanding
- Examples: Practical task, written explanation, portfolio submission

### Step 7: Save Your Lesson

Click **"💾 Save"** to store your lesson plan locally. It will appear in "Saved Lessons."

---

## Using Pre-Built Templates

The framework includes **comprehensive, professionally-designed templates** for major A-level topics.

### Browsing Templates

1. Click **"Templates"** in the navigation
2. Browse by category: Recording, Mixing, Production, Theory, Technology
3. Use the search box to find specific topics
4. Filter by category using the tabs

### Loading a Template

1. Find a topic with a template (indicated by blue "Use Template" button)
2. Click **"Use Template"**
3. The template loads into the editor, fully populated with:
   - Differentiated learning objectives
   - Detailed activities for all four levels
   - Scaffolding for Foundation/Developing
   - Extension activities for Advanced
   - Resources lists
   - Success criteria
   - Assessment strategies
   - Common misconceptions

### Customizing Templates

Templates are starting points—customize them for your class:

1. Edit learning objectives to match your students
2. Adjust activity durations to fit your lesson time
3. Add or remove scaffolding based on your students' needs
4. Modify resources to match your available equipment
5. Adapt activities to your teaching style

### Available Template Topics

Currently included:
- **Compression & Dynamics Processing** (Comprehensive, all levels)
- **EQ & Frequency Management** (Comprehensive, all levels)
- **Recording Techniques & Microphone Placement** (Comprehensive, all levels)

More templates can be added to `src/data/templates.json`

---

## Customizing Lesson Plans

### Editing Existing Content

All fields are editable:
- Click into text fields and type
- Use the × button to remove items
- Use + buttons to add new items

### Moving Between Levels

Use the level tabs to switch between Foundation, Developing, Secure, and Advanced views.

### Duplicating Content

To save time:
1. Create detailed content for one level
2. Save the lesson
3. Copy and adapt for other levels
4. Adjust scaffolding/independence/extension appropriately

### Validation Warnings

The framework checks your lesson plan and provides:
- **Errors:** Critical issues that must be fixed
- **Warnings:** Suggestions for improvement

Look for the validation badge in the lesson header.

---

## Best Practices

### Planning for Differentiation

1. **Know Your Students:**
   - Assess current skill levels
   - Don't assume all students stay at one level
   - Students can be at different levels for different topics

2. **Flexible Grouping:**
   - Students aren't permanently assigned to a level
   - A student might be "Secure" in mixing but "Developing" in synthesis
   - Use formative assessment to guide level placement

3. **Respectful Tasks:**
   - All levels should be intellectually engaging
   - Foundation is not "easy work"—it's appropriately scaffolded
   - Advanced is not just "more work"—it's deeper and more complex

4. **Clear Success Criteria:**
   - Students should know what success looks like at their level
   - Make criteria visible and accessible
   - Use examples and models

### Activity Design

1. **Foundation Activities:**
   - Break complex tasks into small steps
   - Provide models and examples
   - Use visual aids extensively
   - Check understanding frequently
   - Allow more time

2. **Developing Activities:**
   - Provide structure but encourage decision-making
   - Offer reference materials for independent use
   - Build technical vocabulary
   - Guided exploration and discovery

3. **Secure Activities:**
   - Set clear goals but allow flexible approaches
   - Require technical justification
   - Integrate multiple skills
   - Encourage creative solutions

4. **Advanced Activities:**
   - Open-ended challenges
   - Professional standards expected
   - Research and analysis components
   - Extension beyond curriculum

### Resource Management

1. **Required vs. Support:**
   - Required: Essential for activity completion
   - Support: Helpful scaffolding and reference materials

2. **Differentiated Resources:**
   - Foundation: Highly structured worksheets, step-by-step guides
   - Developing: Reference materials, troubleshooting guides
   - Secure: Less structured support, professional examples
   - Advanced: Industry resources, research materials

### Time Management

1. **Realistic Timing:**
   - Foundation activities may take longer (scaffolding time)
   - Build in flexibility
   - Plan transitions between activities

2. **Activity Balance:**
   - Mix individual, pair, and group work
   - Balance teacher-led and independent activities
   - Include formative assessment opportunities

---

## Advanced Features

### Exporting Lesson Plans

**As JSON:**
1. Click **"📄 Export JSON"**
2. Saves a .json file you can:
   - Back up
   - Share with colleagues
   - Import later

**For Printing:**
1. Click **"🖨 Print"**
2. Uses browser print dialog
3. Formatted for clear, readable printouts

### Importing Lesson Plans

1. Click **"Import"** (in saved lessons view)
2. Select a .json file
3. Lesson loads into editor

### Auto-Save

The framework automatically saves your work:
- Saves every 30 seconds while editing
- Stores in browser's localStorage
- Works offline

### Keyboard Shortcuts

- **Tab:** Move between fields
- **Enter:** Add new item in lists
- **Cmd/Ctrl + S:** Save lesson

### Browser Storage

Lessons are stored in your browser's localStorage:
- **Capacity:** ~5-10MB (hundreds of lessons)
- **Persistence:** Remains until you clear browser data
- **Privacy:** Stored only on your computer

---

## Troubleshooting

### Common Issues

**"Template not loading"**
- Ensure you're running via a local server (not just file://)
- Check browser console for errors (F12)
- Verify `src/data/templates.json` exists

**"Can't save lessons"**
- Check that JavaScript is enabled
- Ensure localStorage is not disabled
- Try clearing old data if you have many saved lessons

**"Styles not applying"**
- Verify `src/css/styles.css` is accessible
- Check for browser console errors
- Try a hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

**"Lost my lessons"**
- Lessons are stored per-browser
- Clearing browser data removes lessons
- **Prevention:** Regularly export lessons as JSON backups

### Browser Compatibility

**Recommended:** Chrome, Firefox, Safari, Edge (latest versions)

**Not supported:** Internet Explorer

### Getting Help

1. Check this guide first
2. Review the README.md file
3. Check browser console for errors (F12)
4. For technical issues, check the codebase or contact support

---

## Tips for Success

### For New Users

1. **Start with a template** to see how lessons are structured
2. **Customize gradually** rather than starting from scratch
3. **Save frequently** (though auto-save has you covered)
4. **Focus on one level at a time** when creating lessons

### For Experienced Users

1. **Create lesson banks** by exporting frequently used plans
2. **Build custom templates** for your specific needs
3. **Share with colleagues** via JSON export
4. **Adapt templates** to match your school's schemes of work

### Pedagogical Tips

1. **Pre-assess students** before assigning levels
2. **Be flexible** with level assignments
3. **Use levels as scaffolds** to progression
4. **Celebrate success** at all levels
5. **Review and refine** lessons based on student outcomes

---

## Next Steps

Now that you understand the framework:

1. **Create your first lesson plan** or load a template
2. **Experiment** with different features
3. **Adapt** to your teaching style and students
4. **Share** successful approaches with colleagues

Remember: This framework is a **tool to support your teaching**, not a replacement for professional judgment. Adapt, modify, and use it in ways that work best for you and your students.

---

**Happy Teaching! 🎵**
