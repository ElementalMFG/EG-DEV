# Verify Setup Command

## Description
Comprehensive verification of the complete EG Sound and Lighting development environment including MCP servers, BMAD configuration, and story readiness.

## Usage
`/verify-setup`

## Command Implementation

This command performs a complete environment validation:

### 1. System Requirements Check
```
🔧 System Requirements
=====================
✅ Node.js 18+ (v20.10.0 detected)
✅ NPM/PNPM available
✅ Git repository initialized
✅ Claude Code CLI accessible
```

### 2. MCP Server Validation
```
🔌 MCP Server Status
==================
✅ Supabase MCP - Connected (45ms response)
   ├─ Project: camfzsdrrslkvsgcmyxm
   ├─ Mode: Read-only (Secure)
   └─ Database: 45 tables accessible

✅ shadcn-ui MCP - Connected (23ms response)
   ├─ Framework: React
   ├─ GitHub API: Authenticated
   └─ Components: 50+ available

✅ Genkit MCP - Connected (67ms response)
   ├─ AI Model: Gemini 2.5 Flash
   ├─ Project Path: /apps/web
   └─ Workflows: Ready
```

### 3. BMAD Framework Check
```
🎭 BMAD Framework Status
======================
✅ Core configuration loaded
✅ Dev agent (James) available
✅ Story files accessible (38 stories)
✅ Task execution framework ready
```

### 4. Project Structure Validation
```
📁 Project Structure
==================
✅ .mcp.json - MCP servers configured
✅ CLAUDE.md - Project context loaded
✅ docs/stories/ - 38 user stories
✅ docs/architecture/ - Technical documentation
✅ .bmad-core/ - BMAD framework
✅ .claude/ - Claude Code configuration
```

### 5. Story Readiness Assessment
```
📖 Story Development Status
==========================
✅ Story 1.1 - Ready for development
   ├─ All acceptance criteria defined
   ├─ Technical requirements complete
   ├─ Dependencies: None (foundation)
   └─ MCP support: Configured

⏳ Stories 1.2-1.8 - Pending (foundation)
⏳ Stories 2.1+ - Blocked (awaiting foundation)

📋 Next Action: Begin Story 1.1 development
```

### 6. Development Tools Check
```
🛠️ Development Tools
===================
✅ TypeScript support configured
✅ Testing framework ready
✅ Code quality tools available
✅ Git hooks configured
✅ Documentation accessible
```

### Success Output
```
🎉 Development Environment: FULLY READY
=====================================

✅ All MCP servers connected and functional
✅ BMAD framework configured for autonomous development
✅ Story 1.1 ready for immediate development
✅ All quality and testing tools configured
✅ Documentation and context optimized

🚀 Ready to begin autonomous development!

Recommended next steps:
1. /start-development 1.1
2. Monitor progress with /story-status
3. Use /mcp-status for server monitoring

Expected development time: 3-4 days for Story 1.1
```

### Error Conditions
If issues are detected:

```
❌ Development Environment Issues
===============================

MCP Servers:
❌ Supabase MCP - Connection failed
   Fix: Run ./setup-mcp-servers.sh

BMAD Framework:
⚠️ Dev agent not fully configured
   Fix: Check .bmad-core/core-config.yaml

Project Structure:
❌ Missing critical files
   Fix: Verify project initialization

🔧 Repair Commands:
  ./setup-mcp-servers.sh - Fix MCP issues
  ./verify-mcp-servers.sh - Test connections
  Check CLAUDE.md for complete setup guide
```

## Related Commands
- `/mcp-status` - Detailed MCP server information
- `/story-status` - View development progress
- `/start-development` - Begin autonomous development