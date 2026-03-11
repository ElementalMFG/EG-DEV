#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${BLUE}📊 Post-Development Update${NC}"
echo "========================="

PROJECT_ROOT="/home/dylan/projects/EG Sound and Lighting"

# Check if this was a development-related tool call
if [[ "$TOOL_NAME" == "Write" ]] || [[ "$TOOL_NAME" == "Edit" ]] || [[ "$TOOL_NAME" == "MultiEdit" ]]; then
    echo -e "${BLUE}✨ Code Modification Completed${NC}"

    # Run basic validation if package.json exists
    if [ -f "$PROJECT_ROOT/package.json" ]; then
        echo -e "${BLUE}🔍 Running Basic Validation${NC}"

        cd "$PROJECT_ROOT"

        # Check TypeScript compilation if tsconfig exists
        if [ -f "tsconfig.json" ]; then
            echo -n "TypeScript check: "
            if npm run type-check &>/dev/null; then
                echo -e "${GREEN}✅ Passed${NC}"
            else
                echo -e "${YELLOW}⚠️  Issues detected${NC}"
            fi
        fi

        # Check linting if available
        if [ -f ".eslintrc.json" ] || [ -f ".eslintrc.js" ]; then
            echo -n "Linting check: "
            if npm run lint &>/dev/null; then
                echo -e "${GREEN}✅ Passed${NC}"
            else
                echo -e "${YELLOW}⚠️  Issues detected${NC}"
            fi
        fi
    fi

    # Update development log
    echo "$(date): Code modification completed - $TOOL_NAME" >> .ai/development.log

    echo -e "${GREEN}✅ Post-development update complete${NC}"
fi

exit 0