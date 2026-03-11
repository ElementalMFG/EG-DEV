# Story Status Command

## Description
Display comprehensive status of all user stories, development progress, and next recommended actions.

## Usage
`/story-status [phase|story-id]`

## Parameters
- `phase` (optional): Filter by development phase (foundation, core, advanced)
- `story-id` (optional): Show detailed status for specific story

## Command Implementation

### Phase Overview
When no parameters provided, shows:

```
📊 EG Sound and Lighting - Story Status Overview
==============================================

Phase 1: Foundation (Stories 1.1-1.8)
┌─────────┬─────────────────────────────┬──────────┬─────────────┐
│ Story   │ Title                       │ Status   │ Progress    │
├─────────┼─────────────────────────────┼──────────┼─────────────┤
│ 1.1     │ Project Setup               │ Ready    │ 0/7 (0%)    │
│ 1.2     │ Supabase Configuration      │ Pending  │ Blocked     │
│ 1.3     │ Database Schema             │ Pending  │ Blocked     │
│ 1.4     │ Authentication System       │ Pending  │ Blocked     │
│ 1.5     │ Row Level Security          │ Pending  │ Blocked     │
│ 1.6     │ API Foundation              │ Pending  │ Blocked     │
│ 1.7     │ TypeScript Types            │ Pending  │ Blocked     │
│ 1.8     │ Testing Infrastructure      │ Pending  │ Blocked     │
└─────────┴─────────────────────────────┴──────────┴─────────────┘

Phase 2: Core Business (Stories 2.1-4.3)
┌─────────┬─────────────────────────────┬──────────┬─────────────┐
│ Story   │ Title                       │ Status   │ Progress    │
├─────────┼─────────────────────────────┼──────────┼─────────────┤
│ 2.1     │ Customer Registration       │ Blocked  │ Wait: 1.1-8 │
│ 3.1     │ Shopping Cart System        │ Blocked  │ Wait: 1.1-8 │
│ 4.1     │ Equipment Catalog           │ Blocked  │ Wait: 1.1-8 │
└─────────┴─────────────────────────────┴──────────┴─────────────┘

📋 Next Actions:
  1. Complete Story 1.1 (Project Setup) - Foundation requirement
  2. Verify MCP server connections
  3. Run setup-mcp-servers.sh if needed

🎯 Recommended Command:
  /start-development 1.1
```

### Detailed Story View
When story-id provided, shows:

```
📖 Story 1.1: Project Setup and Development Environment
======================================================

Status: Ready for Development
Progress: 0/7 Acceptance Criteria (0%)
Dependencies: None (Foundation story)
Estimated Effort: 3-4 days

Acceptance Criteria:
□ AC 1.1.1: Next.js 15.x Project Setup
□ AC 1.1.2: Dependencies Installation
□ AC 1.1.3: Tailwind CSS Configuration
□ AC 1.1.4: shadcn/ui Setup
□ AC 1.1.5: Development Environment
□ AC 1.1.6: Code Quality Tools
□ AC 1.1.7: Git Repository Setup

Definition of Done:
□ Next.js 15.x project created with TypeScript
□ All required dependencies installed and configured
□ Tailwind CSS working with dark theme and neon accents
□ shadcn/ui components can be installed and used
□ Development environment fully functional

🔧 MCP Server Requirements:
  ✅ Supabase MCP - Database setup assistance
  ✅ shadcn-ui MCP - Component installation guidance
  ✅ Genkit MCP - Future AI integration preparation

📋 Ready to Start: All prerequisites met
```

## Related Commands
- `/start-development` - Begin development on ready story
- `/verify-setup` - Check development environment
- `/story-dependencies` - View dependency chain