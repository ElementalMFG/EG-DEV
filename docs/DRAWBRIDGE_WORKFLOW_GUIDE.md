# Drawbridge + Claude Code: Collaborative UI/UX Workflow Guide

Welcome to the Drawbridge workflow! This guide will explain how our team uses the Drawbridge Chrome Extension in combination with Claude Code (our local AI generative coding tool) to rapidly prototype, iterate, and deploy UI/UX changes directly from visual feedback.

This document is intended for both **Designers/Product Leads** (who create the feedback) and **Developers** (who execute the feedback via Claude Code).

---

## 🌉 What is Drawbridge?

Drawbridge is a visual annotation tool (via a Chrome Extension) that bridges the gap between what you see in the browser and the underlying codebase.

Instead of writing out a Jira ticket that says *"move this button 10px to the left and make it blue,"* you simply draw a box around the button in your browser, leave a comment, and Drawbridge generates a highly structured JSON and Markdown task list (`.moat/`) that contains the exact CSS selectors, screenshots, and context an AI coding agent needs to execute the change flawlessly.

---

## 🎨 For Designers & Product Leads: Creating Tasks

As a designer, your goal is to visually indicate what needs to change on the live, local development server.

### Step 1: Initial Setup
1. **Install the Extension:** Install the [Drawbridge Chrome Extension](https://chromewebstore.google.com/detail/drawbridge/...) (Link assuming standard distribution; ask lead for specific internal link if applicable).
2. **Start the Local Server:** Ensure the Next.js development server is running locally (usually `http://localhost:3000`).
3. **Connect Drawbridge to the Repo:** Open the Drawbridge extension and point it to the root directory of this repository (where the `.moat` folder will be created). 

### Step 2: Annotating the UI
1. Navigate to the page you want to review (e.g., `http://localhost:3000/equipment`).
2. Open the Drawbridge extension.
3. Click the **"Draw"** or **"Annotate"** button.
4. Click and drag a bounding box around the specific UI element you want to change (e.g., a product card, a nav link, a button).
5. A text box will appear. Type your exact instructions. Be clear and specific.
    * *Good:* "Change this button background to `#00ffcc` and make the text black. Add a subtle pulse animation on hover."
    * *Bad:* "Make this pop more."

### Step 3: Generating & Committing Tasks
1. Once you've added all your annotations for a specific feature or page, click **"Generate Tasks"** in the extension.
2. Drawbridge will write your requests to two local files:
    * `.moat/moat-tasks.md` (Human-readable task list)
    * `.moat/moat-tasks-detail.json` (Machine-readable details for Claude, including CSS selectors and Base64 screenshots).
3. **Commit the Changes:** Open your terminal (or GitHub Desktop) and commit these files to your feature branch.
   ```bash
   git add .moat/moat-tasks.md .moat/moat-tasks-detail.json
   git commit -m "chore: add Drawbridge UI feedback for equipment catalog"
   git push origin your-feature-branch
   ```
   *(Note: The `.gitignore` is already configured to ignore your personal `settings.json`, so you won't overwrite anyone else's local config).*

---

## 💻 For Developers: Executing Tasks with Claude Code

As a developer, your job is to pull down the visual tasks and let Claude Code implement them.

### Step 1: Pull the Latest Feedback
Before starting, ensure you have the latest tasks from the designer.
```bash
git checkout your-feature-branch
git pull origin your-feature-branch
```

### Step 2: Review the Tasks (Optional but Recommended)
Open `.moat/moat-tasks.md` in your IDE to see what the designer has requested. You'll see a list of items marked as `[ ] to do`.

### Step 3: Execute the Bridge Protocol
We have configured a custom slash command in Claude Code to handle this entire workflow autonomously.

1. Open your terminal at the root of the repository.
2. Start Claude Code:
   ```bash
   claude
   ```
3. Execute the Bridge command:
   ```bash
   /bridge
   ```

### Step 4: Mode Selection & Implementation
Claude will read the `.moat` files, analyze the CSS selectors and screenshots, and ask you how you want to proceed.

1. **Claude:** *"I found 3 pending UI tasks. How would you like to proceed? (Step / Batch / YOLO)"*
2. **Choose your mode:**
    * **Step:** Claude will show you the exact code it plans to change for the *first* task and ask for your approval. (Recommended for complex changes).
    * **Batch:** Claude will group related changes together (e.g., all color changes) and ask for approval on the batch.
    * **YOLO:** Claude will autonomously implement all tasks without asking for individual approvals. (Only use if the tasks are trivial text/color swaps).
3. **Validation:** After Claude implements the code, go to your browser (`http://localhost:3000`) and verify the change looks correct. 
4. **Completion:** Claude will automatically update the `.moat/moat-tasks.md` file, changing `[ ] to do` to `[x] done`.

### Step 5: Commit and Push Code
Once Claude finishes processing all tasks and you are satisfied with the UI:
```bash
git add .
git commit -m "feat: implemented Drawbridge UI feedback via Claude Code"
git push origin your-feature-branch
```

---

## 🚨 Troubleshooting & Best Practices

*   **Conflict Resolution:** If two designers annotate the same UI simultaneously on different branches, Git will flag a conflict in `moat-tasks.md`. Simply tell Claude: *"Fix the merge conflict in the moat tasks file"* and it will resolve it logically by combining the tasks.
*   **Failed Tasks:** If Claude cannot find the CSS selector (e.g., because the code changed significantly since the designer annotated it), Claude will mark the task as `failed` in the markdown file with a brief reason. You can either manually fix it or ask the designer to re-annotate the new UI.
*   **Keep it Granular:** Drawbridge works best with specific, isolated UI elements. Don't draw a box around the entire page and say "Redesign this." Draw boxes around specific components.
*   **The AI Knows Context:** Because we added the Drawbridge protocol to `CLAUDE.md`, Claude inherently understands that `.moat/screenshots/` contains visual reference material. If a task is visually complex, Claude will "look" at those screenshots to understand the designer's intent.