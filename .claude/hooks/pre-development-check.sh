#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${BLUE}🔧 Pre-Development Check${NC}"
echo "======================="

PROJECT_ROOT="/home/dylan/projects/EG Sound and Lighting"

# Check if this is a development-related tool call
if [[ "$TOOL_NAME" == "Write" ]] || [[ "$TOOL_NAME" == "Edit" ]] || [[ "$TOOL_NAME" == "MultiEdit" ]]; then
    echo -e "${BLUE}📝 Code Modification Detected${NC}"

    # Check current working directory
    if [ "$(pwd)" != "$PROJECT_ROOT" ]; then
        echo -e "${YELLOW}⚠️  Not in project root. Current: $(pwd)${NC}"
        echo "Expected: $PROJECT_ROOT"
    fi

    # Verify MCP servers are available
    echo -e "${BLUE}🔌 MCP Server Check${NC}"

    # Check for required tools/packages
    echo -n "Node.js: "
    if command -v node &> /dev/null; then
        echo -e "${GREEN}✅ $(node -v)${NC}"
    else
        echo -e "${RED}❌ Not installed${NC}"
    fi

    echo -n "Genkit CLI: "
    if command -v genkit &> /dev/null; then
        echo -e "${GREEN}✅ Available${NC}"
    else
        echo -e "${YELLOW}⚠️  Not in PATH${NC}"
    fi

    # Check project structure
    echo -e "${BLUE}📁 Project Structure${NC}"

    if [ -f "$PROJECT_ROOT/package.json" ]; then
        echo -e "  ${GREEN}✅ package.json${NC}"
    else
        echo -e "  ${YELLOW}⚠️  No package.json (Story 1.1 needed)${NC}"
    fi

    if [ -d "$PROJECT_ROOT/apps/web" ]; then
        echo -e "  ${GREEN}✅ apps/web directory${NC}"
    else
        echo -e "  ${YELLOW}⚠️  No apps/web (will be created)${NC}"
    fi

    echo -e "${GREEN}✅ Pre-development check complete${NC}"
fi

exit 0