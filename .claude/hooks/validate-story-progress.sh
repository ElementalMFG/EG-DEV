#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${BLUE}🔍 Story Progress Validation${NC}"
echo "=========================="

PROJECT_ROOT="/home/dylan/projects/EG Sound and Lighting"

# Check if we're working on a story
if [[ "$1" == *"story"* ]] || [[ "$1" == *"Story"* ]] || [[ "$1" == *"develop"* ]]; then
    echo -e "${BLUE}📋 Development Task Detected${NC}"

    # Check MCP server status
    echo -n "Checking MCP servers... "
    if [ -f "$PROJECT_ROOT/.mcp.json" ]; then
        echo -e "${GREEN}✅ Configured${NC}"
    else
        echo -e "${RED}❌ Missing .mcp.json${NC}"
        echo "Run setup-mcp-servers.sh first"
        exit 1
    fi

    # Check if current story is ready and remind about required files
    echo -e "${BLUE}📖 Story Status Check${NC}"

    # Find the current or next story to work on
    CURRENT_STORY=$(find "$PROJECT_ROOT/docs/stories" -name "1.1-*.md" | head -1)
    if [ -n "$CURRENT_STORY" ]; then
        echo "Active Story: $(basename "$CURRENT_STORY")"

        # Check if story has all required sections
        if grep -q "## Acceptance Criteria" "$CURRENT_STORY" && \
           grep -q "## Definition of Done" "$CURRENT_STORY"; then
            echo -e "${GREEN}✅ Story is ready for development${NC}"

            # Remind about required architecture files
            echo -e "${BLUE}📋 Required Context Files:${NC}"
            echo "  • Current story file (source of truth)"
            echo "  • docs/architecture/coding-standards.md"
            echo "  • docs/architecture/tech-stack.md"
            echo "  • docs/architecture/source-tree.md"
        else
            echo -e "${YELLOW}⚠️  Story may be incomplete${NC}"
        fi
    else
        echo -e "${RED}❌ No stories found${NC}"
        exit 1
    fi

    echo -e "${GREEN}✅ Ready for development${NC}"
fi

exit 0