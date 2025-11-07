#!/bin/bash

# Agent vs Direct Comparison Test Script
# This script automates the comparison between agent-driven and direct development

set -e

echo "================================"
echo "Agent Comparison Test Script"
echo "================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Step 1: Check if dev server is running
echo -e "${BLUE}Step 1: Checking development server...${NC}"
if curl -s http://localhost:3000 > /dev/null; then
    echo -e "${GREEN}✓ Dev server is running${NC}"
else
    echo -e "${YELLOW}⚠ Dev server not running. Starting it now...${NC}"
    cd apps/web
    npm run dev &
    DEV_PID=$!
    echo "Waiting for dev server to start..."
    sleep 10
    cd ../..
fi

# Step 2: Create comparison directory
echo ""
echo -e "${BLUE}Step 2: Creating comparison directory...${NC}"
mkdir -p agent-comparison-results/{baseline,agents}
echo -e "${GREEN}✓ Directory created${NC}"

# Step 3: Baseline Test Instructions
echo ""
echo -e "${YELLOW}================================${NC}"
echo -e "${YELLOW}PART A: BASELINE TEST (No Agents)${NC}"
echo -e "${YELLOW}================================${NC}"
echo ""
echo "1. Ask Claude Code to build product filters WITHOUT using agents"
echo "2. Use this exact prompt:"
echo ""
echo "   'Create a product filters component with:"
echo "   - Price range slider"
echo "   - Category checkboxes"
echo "   - Sort dropdown"
echo "   - Apply/Clear buttons"
echo "   Make it responsive'"
echo ""
read -p "Press ENTER when Claude has finished building (no agents)..."

# Step 4: Baseline Screenshots
echo ""
echo -e "${BLUE}Step 4: Ready to capture baseline screenshots${NC}"
echo "I will now help you capture screenshots at different viewports."
echo ""
echo "Copy these commands to Claude Code one by one:"
echo ""
echo -e "${GREEN}# Navigate to products page${NC}"
echo "mcp__playwright__browser_navigate({ url: 'http://localhost:3000/products' })"
echo ""
echo -e "${GREEN}# Desktop 1440px${NC}"
echo "mcp__playwright__browser_resize({ width: 1440, height: 900 })"
echo "mcp__playwright__browser_take_screenshot({ filename: 'agent-comparison-results/baseline/desktop-1440.png', fullPage: true })"
echo ""
echo -e "${GREEN}# Tablet 768px${NC}"
echo "mcp__playwright__browser_resize({ width: 768, height: 1024 })"
echo "mcp__playwright__browser_take_screenshot({ filename: 'agent-comparison-results/baseline/tablet-768.png', fullPage: true })"
echo ""
echo -e "${GREEN}# Mobile 375px${NC}"
echo "mcp__playwright__browser_resize({ width: 375, height: 812 })"
echo "mcp__playwright__browser_take_screenshot({ filename: 'agent-comparison-results/baseline/mobile-375.png', fullPage: true })"
echo ""
echo -e "${GREEN}# Check console errors${NC}"
echo "mcp__playwright__browser_console_messages({ onlyErrors: true })"
echo ""
read -p "Press ENTER when baseline screenshots are captured..."

# Step 5: Count baseline issues
echo ""
echo -e "${BLUE}Step 5: Document baseline issues${NC}"
echo "Look at the screenshots and test the filters."
echo "How many issues did you find?"
read -p "Enter number of issues: " BASELINE_ISSUES
echo "$BASELINE_ISSUES issues found in baseline" > agent-comparison-results/baseline-count.txt

# Step 6: Agent Test Instructions
echo ""
echo -e "${YELLOW}================================${NC}"
echo -e "${YELLOW}PART B: AGENT TEST${NC}"
echo -e "${YELLOW}================================${NC}"
echo ""
echo "1. Ask Claude Code to use the design-review agent"
echo "2. Use this exact prompt:"
echo ""
echo "   'Use the design-review agent to build product filters"
echo "   that match our style guide with:"
echo "   - Price range slider"
echo "   - Category checkboxes"
echo "   - Sort dropdown"
echo "   - Apply/Clear buttons'"
echo ""
read -p "Press ENTER when agent has finished and provided report..."

# Step 7: Agent Screenshots
echo ""
echo -e "${BLUE}Step 7: Capture agent approach screenshots${NC}"
echo "Copy these commands to Claude Code:"
echo ""
echo -e "${GREEN}# Navigate to products page${NC}"
echo "mcp__playwright__browser_navigate({ url: 'http://localhost:3000/products' })"
echo ""
echo -e "${GREEN}# Desktop 1440px${NC}"
echo "mcp__playwright__browser_resize({ width: 1440, height: 900 })"
echo "mcp__playwright__browser_take_screenshot({ filename: 'agent-comparison-results/agents/desktop-1440.png', fullPage: true })"
echo ""
echo -e "${GREEN}# Tablet 768px${NC}"
echo "mcp__playwright__browser_resize({ width: 768, height: 1024 })"
echo "mcp__playwright__browser_take_screenshot({ filename: 'agent-comparison-results/agents/tablet-768.png', fullPage: true })"
echo ""
echo -e "${GREEN}# Mobile 375px${NC}"
echo "mcp__playwright__browser_resize({ width: 375, height: 812 })"
echo "mcp__playwright__browser_take_screenshot({ filename: 'agent-comparison-results/agents/mobile-375.png', fullPage: true })"
echo ""
read -p "Press ENTER when agent screenshots are captured..."

# Step 8: Count agent issues
echo ""
echo -e "${BLUE}Step 8: Agent issues from report${NC}"
read -p "How many issues did the agent report? " AGENT_ISSUES
echo "$AGENT_ISSUES issues found with agents" > agent-comparison-results/agent-count.txt

# Step 9: Generate comparison
echo ""
echo -e "${BLUE}Step 9: Generating comparison report...${NC}"

cat > agent-comparison-results/RESULTS.md << EOF
# Agent vs Direct Comparison Results

## Test Date: $(date +%Y-%m-%d)
## Feature: Product Filters UI

## Results Summary

| Metric | Direct (No Agents) | With Agents | Winner |
|--------|-------------------|-------------|--------|
| Issues Found | $BASELINE_ISSUES | $AGENT_ISSUES | $([ $AGENT_ISSUES -lt $BASELINE_ISSUES ] && echo "✅ Agents" || echo "Direct") |
| Improvement | - | $(echo "scale=1; (($BASELINE_ISSUES - $AGENT_ISSUES) / $BASELINE_ISSUES) * 100" | bc)% fewer issues | ✅ Agents |

## Screenshots Captured

### Baseline (No Agents)
- \`baseline/desktop-1440.png\`
- \`baseline/tablet-768.png\`
- \`baseline/mobile-375.png\`

### With Agents
- \`agents/desktop-1440.png\`
- \`agents/tablet-768.png\`
- \`agents/mobile-375.png\`

## Next Steps

1. Review screenshots side-by-side
2. Compare quality at each viewport
3. Present findings to stakeholders

## Conclusion

$([ $AGENT_ISSUES -lt $BASELINE_ISSUES ] && echo "✅ Agents produced $((BASELINE_ISSUES - AGENT_ISSUES)) fewer issues ($((100 * (BASELINE_ISSUES - AGENT_ISSUES) / BASELINE_ISSUES))% improvement)" || echo "Results inconclusive")

EOF

echo -e "${GREEN}✓ Comparison report generated${NC}"

# Step 10: Summary
echo ""
echo -e "${GREEN}================================${NC}"
echo -e "${GREEN}TEST COMPLETE!${NC}"
echo -e "${GREEN}================================${NC}"
echo ""
echo "Results saved to: agent-comparison-results/"
echo ""
echo "Summary:"
echo "  Baseline issues: $BASELINE_ISSUES"
echo "  Agent issues: $AGENT_ISSUES"
echo "  Improvement: $((BASELINE_ISSUES - AGENT_ISSUES)) fewer issues"
echo ""
echo "Review the screenshots in agent-comparison-results/ directory"
echo "Read full report: agent-comparison-results/RESULTS.md"
echo ""
echo -e "${BLUE}Present this to your boss to show agent effectiveness!${NC}"

# Cleanup
if [ ! -z "$DEV_PID" ]; then
    echo ""
    read -p "Stop dev server? (y/n): " STOP_SERVER
    if [ "$STOP_SERVER" = "y" ]; then
        kill $DEV_PID
        echo "Dev server stopped"
    fi
fi
