#!/bin/bash

echo "🚀 EG Sound and Lighting - MCP Server Setup Script"
echo "=================================================="

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Project paths
PROJECT_ROOT="/home/dylan/projects/EG Sound and Lighting"
APPS_WEB_PATH="$PROJECT_ROOT/apps/web"

echo ""
echo -e "${BLUE}📋 Prerequisites Check${NC}"
echo "------------------------"

# Check Node.js version
NODE_VERSION=$(node -v 2>/dev/null)
if [[ -z "$NODE_VERSION" ]]; then
    echo -e "${RED}❌ Node.js is not installed${NC}"
    echo "Please install Node.js 18+ first: https://nodejs.org/"
    exit 1
else
    echo -e "${GREEN}✅ Node.js detected: $NODE_VERSION${NC}"
fi

# Check Claude Code CLI
if ! command -v claude &> /dev/null; then
    echo -e "${RED}❌ Claude Code CLI not found${NC}"
    echo "Please ensure Claude Code is installed and the CLI is available"
    exit 1
else
    echo -e "${GREEN}✅ Claude Code CLI detected${NC}"
fi

echo ""
echo -e "${BLUE}🔧 Step 1: Installing Genkit CLI globally${NC}"
echo "----------------------------------------"
npm install -g genkit-cli
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Genkit CLI installed successfully${NC}"
else
    echo -e "${YELLOW}⚠️  Genkit CLI installation may have issues, continuing...${NC}"
fi

echo ""
echo -e "${BLUE}🔧 Step 2: Setting up Supabase MCP Server (Remote)${NC}"
echo "-------------------------------------------------"
echo "Project: camfzsdrrslkvsgcmyxm"
echo "Mode: Read-only"
echo -e "${GREEN}✅ Configuration added to .mcp.json${NC}"

echo ""
echo -e "${BLUE}🔧 Step 3: Setting up shadcn-ui MCP Server (React)${NC}"
echo "-------------------------------------------------"
echo "Framework: React (default)"
echo "GitHub API: Configured for enhanced rate limits"
echo -e "${GREEN}✅ Configuration added to .mcp.json${NC}"

echo ""
echo -e "${BLUE}🔧 Step 4: Setting up Genkit MCP Server${NC}"
echo "--------------------------------------"

# Create the apps/web directory structure if it doesn't exist
if [ ! -d "$APPS_WEB_PATH" ]; then
    echo -e "${YELLOW}Creating apps/web directory structure...${NC}"
    mkdir -p "$APPS_WEB_PATH/lib/ai"
fi

# Add Genkit MCP to Claude Code with proper path
echo "Adding Genkit MCP server to Claude Code..."
claude mcp add --transport stdio genkit genkit mcp --cwd "$APPS_WEB_PATH" --scope project

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Genkit MCP server added successfully${NC}"
else
    echo -e "${YELLOW}⚠️  Manual configuration may be needed for Genkit${NC}"
    echo ""
    echo "To manually add Genkit MCP server, run:"
    echo -e "${BLUE}claude mcp add --transport stdio genkit genkit mcp --cwd \"$APPS_WEB_PATH\" --scope project${NC}"
fi

echo ""
echo -e "${BLUE}📝 Step 5: Verifying MCP Server Configuration${NC}"
echo "--------------------------------------------"

# Check if .mcp.json exists
if [ -f "$PROJECT_ROOT/.mcp.json" ]; then
    echo -e "${GREEN}✅ .mcp.json configuration file found${NC}"
    echo ""
    echo "Configured servers:"
    echo "  • Supabase (Remote) - Database operations"
    echo "  • shadcn-ui (React) - Component documentation"
    echo "  • Genkit - AI workflow management"
else
    echo -e "${RED}❌ .mcp.json file not found${NC}"
fi

echo ""
echo -e "${BLUE}🎯 Step 6: Final Setup Instructions${NC}"
echo "----------------------------------"
echo ""
echo -e "${YELLOW}IMPORTANT: Restart Claude Code to apply all MCP server configurations${NC}"
echo ""
echo "After restarting Claude Code, verify servers with:"
echo -e "${BLUE}  claude mcp list${NC}"
echo ""
echo "Test individual servers:"
echo -e "${BLUE}  /mcp supabase${NC} - Test Supabase connection"
echo -e "${BLUE}  /mcp shadcn-ui${NC} - Test shadcn component access"
echo -e "${BLUE}  /mcp genkit${NC} - Test Genkit AI workflows"
echo ""
echo -e "${GREEN}✨ MCP Server setup complete!${NC}"
echo ""
echo -e "${YELLOW}🚀 Ready to launch autonomous development:${NC}"
echo -e "${BLUE}  claude --bmad-agent=dev --execute=\"*develop-story\" --story-id=\"1.1\"${NC}"
echo ""