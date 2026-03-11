#!/bin/bash

echo "🔍 MCP Server Verification Script"
echo "================================="

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

PROJECT_ROOT="/home/dylan/projects/EG Sound and Lighting"

echo ""
echo -e "${BLUE}Checking MCP Server Status...${NC}"
echo "-----------------------------"

# Function to test MCP server
test_mcp_server() {
    local server_name=$1
    local display_name=$2

    echo -n "  Testing $display_name... "

    # This would actually need to be tested within Claude Code
    # For now we're just checking configuration

    if grep -q "\"$server_name\"" "$PROJECT_ROOT/.mcp.json" 2>/dev/null; then
        echo -e "${GREEN}✅ Configured${NC}"
        return 0
    else
        echo -e "${RED}❌ Not configured${NC}"
        return 1
    fi
}

# Check .mcp.json exists
if [ ! -f "$PROJECT_ROOT/.mcp.json" ]; then
    echo -e "${RED}❌ .mcp.json file not found!${NC}"
    echo "Run setup-mcp-servers.sh first"
    exit 1
fi

echo ""
echo -e "${BLUE}Configuration File Status:${NC}"
test_mcp_server "supabase" "Supabase MCP"
test_mcp_server "shadcn-ui" "shadcn-ui MCP"

echo ""
echo -e "${BLUE}Checking Genkit Installation:${NC}"
if command -v genkit &> /dev/null; then
    echo -e "  ${GREEN}✅ Genkit CLI installed${NC}"
    genkit --version 2>/dev/null || echo "  Version: (version check failed)"
else
    echo -e "  ${RED}❌ Genkit CLI not installed${NC}"
    echo "  Run: npm install -g genkit-cli"
fi

echo ""
echo -e "${BLUE}Supabase Configuration:${NC}"
echo "  Project ID: camfzsdrrslkvsgcmyxm"
echo "  URL: https://camfzsdrrslkvsgcmyxm.supabase.co"
echo "  Mode: Read-only"
echo "  Token: sbp_30cc...a0e (masked)"

echo ""
echo -e "${BLUE}GitHub API Configuration:${NC}"
echo "  Token: github_pat_11B...kA (masked)"
echo "  Rate Limit: 5000 requests/hour"

echo ""
echo -e "${BLUE}.mcp.json Content Summary:${NC}"
echo "------------------------------"
if [ -f "$PROJECT_ROOT/.mcp.json" ]; then
    echo -e "${GREEN}File exists with $(wc -l < "$PROJECT_ROOT/.mcp.json") lines${NC}"

    # Check for required servers
    echo ""
    echo "Configured Servers:"

    if grep -q "supabase" "$PROJECT_ROOT/.mcp.json"; then
        echo -e "  ${GREEN}✅ Supabase${NC} - Database operations"
    else
        echo -e "  ${RED}❌ Supabase${NC} - Missing"
    fi

    if grep -q "shadcn-ui" "$PROJECT_ROOT/.mcp.json"; then
        echo -e "  ${GREEN}✅ shadcn-ui${NC} - React components"
    else
        echo -e "  ${RED}❌ shadcn-ui${NC} - Missing"
    fi
fi

echo ""
echo -e "${BLUE}Next Steps:${NC}"
echo "-----------"
echo "1. Restart Claude Code to load MCP servers"
echo "2. In Claude Code, run: claude mcp list"
echo "3. Test each server:"
echo "   - /mcp supabase"
echo "   - /mcp shadcn-ui"
echo "   - /mcp genkit"
echo ""
echo "If all servers show 'Connected', you're ready for autonomous development!"
echo ""