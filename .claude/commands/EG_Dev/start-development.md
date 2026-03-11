# Start Development Command

## Description
Launches the EG Sound and Lighting development process with full MCP server integration and story-based workflow.

## Usage
`/start-development [story-id]`

## Parameters
- `story-id` (optional): Specific story to begin (defaults to next pending story)

## Command Implementation

This command will:

1. **Verify Environment**
   - Check MCP server connections (Supabase, shadcn-ui, Genkit)
   - Validate project structure and dependencies
   - Confirm story files are accessible

2. **Initialize BMAD Dev Agent**
   - Load James (dev) agent configuration
   - Set up story-based development context
   - Enable autonomous development mode

3. **Story Analysis**
   - Read specified or next pending story
   - Parse acceptance criteria and technical requirements
   - Validate dependencies are completed

4. **MCP Server Integration**
   - Connect to Supabase MCP for database operations
   - Enable shadcn-ui MCP for component guidance
   - Activate Genkit MCP for AI workflow management

5. **Begin Development**
   - Execute story tasks sequentially
   - Update progress in real-time
   - Run quality checks and validations

## Example Output

```
🚀 EG Sound and Lighting - Development Started
============================================

✅ MCP Servers Connected:
   • Supabase (Database Operations)
   • shadcn-ui (Component Guidance)
   • Genkit (AI Workflows)

📖 Loading Story 1.1: Project Setup
   • 7 Acceptance Criteria identified
   • 0 dependencies pending
   • Ready for autonomous development

🤖 Activating BMAD Dev Agent (James)
   • Story context loaded
   • Quality standards configured
   • Development initiated

Starting autonomous development...
```

## Prerequisites
- MCP servers configured (.mcp.json)
- BMAD framework initialized
- Story files accessible in docs/stories/

## Related Commands
- `/verify-setup` - Check development environment
- `/story-status` - View current story progress
- `/mcp-status` - Check MCP server connections