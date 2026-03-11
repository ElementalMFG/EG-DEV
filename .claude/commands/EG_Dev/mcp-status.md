# MCP Status Command

## Description
Check the connection status and capabilities of all configured MCP servers for the EG Sound and Lighting project.

## Usage
`/mcp-status [server-name]`

## Parameters
- `server-name` (optional): Check specific server (supabase, shadcn-ui, genkit)

## Command Implementation

### Full Status Check
When no parameters provided:

```
🔌 MCP Server Status - EG Sound and Lighting
===========================================

Supabase MCP Server
├─ Status: ✅ Connected
├─ Project: camfzsdrrslkvsgcmyxm (EG Sound and Lighting)
├─ Mode: Read-only (Secure)
├─ Capabilities: Database operations, schema management, type generation
└─ Last Response: 45ms

shadcn-ui MCP Server
├─ Status: ✅ Connected
├─ Framework: React (Default)
├─ GitHub API: ✅ Authenticated (5000 req/hr)
├─ Capabilities: Component docs, installation, TypeScript props
└─ Last Response: 23ms

Genkit MCP Server
├─ Status: ✅ Connected
├─ Project Path: /home/dylan/projects/EG Sound and Lighting/apps/web
├─ AI Model: Gemini 2.5 Flash
├─ Capabilities: AI workflows, flow execution, performance monitoring
└─ Last Response: 67ms

📊 Overall Status: All Systems Operational
🚀 Ready for autonomous development with full MCP support
```

### Individual Server Status
When server-name provided (e.g., `/mcp-status supabase`):

```
🗄️ Supabase MCP Server - Detailed Status
========================================

Connection Details:
├─ Server: ✅ Connected and responding
├─ Package: @supabase/mcp-server-supabase@latest
├─ Transport: stdio
└─ Response Time: 45ms (Excellent)

Project Configuration:
├─ Project ID: camfzsdrrslkvsgcmyxm
├─ Project URL: https://camfzsdrrslkvsgcmyxm.supabase.co
├─ Access Mode: Read-only (Security enabled)
└─ Authentication: ✅ Valid personal access token

Available Capabilities:
├─ 📊 Database Schema Management
├─ 🔍 SQL Query Execution
├─ 📝 TypeScript Type Generation
├─ 🔧 Project Configuration Access
├─ 📋 Migration Management
└─ 🔍 Debugging and Logs

Test Commands:
├─ /mcp supabase - Basic connection test
├─ Use Supabase MCP for database operations during development
└─ Automatically leveraged by dev agent for schema creation

Security Status:
├─ ✅ Read-only mode prevents data modification
├─ ✅ Project-scoped to EG Sound and Lighting only
├─ ✅ Personal access token properly configured
└─ ✅ Safe for autonomous development use
```

### Error Conditions
If servers are disconnected:

```
❌ MCP Server Issues Detected
============================

Supabase MCP Server
├─ Status: ❌ Connection Failed
├─ Error: Invalid access token or project reference
├─ Fix: Check SUPABASE_ACCESS_TOKEN in .mcp.json
└─ Command: ./setup-mcp-servers.sh

shadcn-ui MCP Server
├─ Status: ⚠️ Rate Limited
├─ Error: GitHub API rate limit exceeded
├─ Fix: Verify GitHub token or wait for reset
└─ Requests remaining: 0/5000

🔧 Troubleshooting:
  1. Run: ./verify-mcp-servers.sh
  2. Restart Claude Code
  3. Check .mcp.json configuration
  4. Verify network connectivity
```

## Testing Capabilities

The command includes interactive testing:

```
🧪 MCP Server Capability Test
============================

Testing Supabase MCP...
├─ Project access: ✅ Success
├─ Schema read: ✅ 45 tables detected
├─ Type generation: ✅ Ready
└─ Overall: ✅ Fully functional

Testing shadcn-ui MCP...
├─ Component list: ✅ 50+ components available
├─ Documentation: ✅ React docs accessible
├─ Installation: ✅ Ready for component guidance
└─ Overall: ✅ Fully functional

Testing Genkit MCP...
├─ Flow discovery: ✅ Ready for AI workflows
├─ Gemini access: ✅ Model available
├─ Performance monitoring: ✅ Enabled
└─ Overall: ✅ Fully functional

🎯 Result: All MCP servers ready for autonomous development
```

## Related Commands
- `/verify-setup` - Full development environment check
- `/start-development` - Begin development with MCP support
- `./setup-mcp-servers.sh` - Reconfigure MCP servers