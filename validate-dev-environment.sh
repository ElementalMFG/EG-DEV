#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${BLUE}🔍 Development Environment Validation${NC}"
echo "====================================="

PROJECT_ROOT="/home/dylan/projects/EG Sound and Lighting"
cd "$PROJECT_ROOT"

# Function to check file exists and is readable
check_file() {
    local file=$1
    local description=$2

    if [ -f "$file" ]; then
        echo -e "  ${GREEN}✅ $description${NC}"
        return 0
    else
        echo -e "  ${RED}❌ $description - MISSING${NC}"
        return 1
    fi
}

echo ""
echo -e "${BLUE}📋 Core Configuration Files${NC}"
echo "-------------------------"
check_file "CLAUDE.md" "Project context document"
check_file ".mcp.json" "MCP server configuration"
check_file ".bmad-core/core-config.yaml" "BMAD configuration"
check_file ".claude/current-story.md" "Current story tracker"

echo ""
echo -e "${BLUE}📖 Story Files Validation${NC}"
echo "------------------------"
STORY_DIR="docs/stories"
if [ -d "$STORY_DIR" ]; then
    STORY_COUNT=$(find "$STORY_DIR" -name "*.md" -type f | wc -l)
    echo -e "  ${GREEN}✅ Story directory exists with $STORY_COUNT stories${NC}"

    # Check if Story 1.1 exists (starting point)
    STORY_1_1=$(find "$STORY_DIR" -name "1.1-*.md" | head -1)
    if [ -n "$STORY_1_1" ]; then
        echo -e "  ${GREEN}✅ Story 1.1 found: $(basename "$STORY_1_1")${NC}"

        # Validate story structure
        if grep -q "## Acceptance Criteria" "$STORY_1_1" && \
           grep -q "## Definition of Done" "$STORY_1_1"; then
            echo -e "  ${GREEN}✅ Story 1.1 has required sections${NC}"
        else
            echo -e "  ${YELLOW}⚠️  Story 1.1 may be missing required sections${NC}"
        fi
    else
        echo -e "  ${RED}❌ Story 1.1 not found${NC}"
    fi
else
    echo -e "  ${RED}❌ Story directory missing${NC}"
fi

echo ""
echo -e "${BLUE}🏗️ Architecture Documentation${NC}"
echo "----------------------------"
ARCH_DIR="docs/architecture"
check_file "$ARCH_DIR/coding-standards.md" "Coding standards"
check_file "$ARCH_DIR/tech-stack.md" "Technology stack"
check_file "$ARCH_DIR/source-tree.md" "Source tree structure"

echo ""
echo -e "${BLUE}🔌 MCP Server Configuration${NC}"
echo "----------------------------"
if [ -f ".mcp.json" ]; then
    # Check for each configured server
    if grep -q "supabase" ".mcp.json"; then
        echo -e "  ${GREEN}✅ Supabase MCP configured${NC}"
    else
        echo -e "  ${RED}❌ Supabase MCP missing${NC}"
    fi

    if grep -q "shadcn-ui" ".mcp.json"; then
        echo -e "  ${GREEN}✅ shadcn-ui MCP configured${NC}"
    else
        echo -e "  ${RED}❌ shadcn-ui MCP missing${NC}"
    fi

    if grep -q "genkit" ".mcp.json"; then
        echo -e "  ${GREEN}✅ Genkit MCP configured${NC}"
    else
        echo -e "  ${RED}❌ Genkit MCP missing${NC}"
    fi
else
    echo -e "  ${RED}❌ .mcp.json file missing${NC}"
fi

echo ""
echo -e "${BLUE}🎭 BMAD Framework${NC}"
echo "----------------"
if [ -d ".bmad-core" ]; then
    echo -e "  ${GREEN}✅ BMAD core directory exists${NC}"

    if [ -f ".bmad-core/core-config.yaml" ]; then
        echo -e "  ${GREEN}✅ BMAD configuration file exists${NC}"

        # Check if devLoadAlwaysFiles are properly configured
        if grep -q "devLoadAlwaysFiles" ".bmad-core/core-config.yaml"; then
            echo -e "  ${GREEN}✅ devLoadAlwaysFiles configured${NC}"
        else
            echo -e "  ${YELLOW}⚠️  devLoadAlwaysFiles may need configuration${NC}"
        fi
    else
        echo -e "  ${RED}❌ BMAD configuration missing${NC}"
    fi

    if [ -d ".bmad-core/agents" ]; then
        DEV_AGENT=".bmad-core/agents/dev.md"
        if [ -f "$DEV_AGENT" ]; then
            echo -e "  ${GREEN}✅ Dev agent (James) configuration found${NC}"
        else
            echo -e "  ${RED}❌ Dev agent configuration missing${NC}"
        fi
    fi
else
    echo -e "  ${RED}❌ BMAD core directory missing${NC}"
fi

echo ""
echo -e "${BLUE}📊 Overall Assessment${NC}"
echo "--------------------"

# Count successful checks
TOTAL_CHECKS=11
SUCCESS_COUNT=0

# Re-run checks silently to count successes
[ -f "CLAUDE.md" ] && ((SUCCESS_COUNT++))
[ -f ".mcp.json" ] && ((SUCCESS_COUNT++))
[ -f ".bmad-core/core-config.yaml" ] && ((SUCCESS_COUNT++))
[ -f ".claude/current-story.md" ] && ((SUCCESS_COUNT++))
[ -d "docs/stories" ] && ((SUCCESS_COUNT++))
[ -f "docs/architecture/coding-standards.md" ] && ((SUCCESS_COUNT++))
[ -f "docs/architecture/tech-stack.md" ] && ((SUCCESS_COUNT++))
[ -f "docs/architecture/source-tree.md" ] && ((SUCCESS_COUNT++))
[ -f ".bmad-core/agents/dev.md" ] && ((SUCCESS_COUNT++))
grep -q "supabase" ".mcp.json" 2>/dev/null && ((SUCCESS_COUNT++))
grep -q "genkit" ".mcp.json" 2>/dev/null && ((SUCCESS_COUNT++))

PERCENTAGE=$((SUCCESS_COUNT * 100 / TOTAL_CHECKS))

if [ $PERCENTAGE -ge 90 ]; then
    echo -e "${GREEN}✅ Environment Status: EXCELLENT ($SUCCESS_COUNT/$TOTAL_CHECKS - $PERCENTAGE%)${NC}"
    echo -e "${GREEN}🚀 Ready for autonomous development!${NC}"
    echo ""
    echo -e "${BLUE}Next Steps:${NC}"
    echo "1. Activate BMAD dev agent: /BMad dev"
    echo "2. Begin development: *develop-story"
    echo "3. Current story: 1.1 (Project Setup)"
elif [ $PERCENTAGE -ge 70 ]; then
    echo -e "${YELLOW}⚠️  Environment Status: GOOD ($SUCCESS_COUNT/$TOTAL_CHECKS - $PERCENTAGE%)${NC}"
    echo -e "${YELLOW}Minor issues detected but development can proceed${NC}"
else
    echo -e "${RED}❌ Environment Status: NEEDS ATTENTION ($SUCCESS_COUNT/$TOTAL_CHECKS - $PERCENTAGE%)${NC}"
    echo -e "${RED}Please address missing components before development${NC}"
fi

echo ""
echo -e "${BLUE}🎯 Current Development Focus${NC}"
echo "----------------------------"
echo "Story: 1.1 - Project Setup and Development Environment"
echo "Source: docs/stories/1.1-project-setup.md"
echo "Phase: Foundation (Critical)"
echo "MCP Support: Supabase + shadcn-ui + Genkit"
echo ""