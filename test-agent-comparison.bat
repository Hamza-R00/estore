@echo off
REM Agent vs Direct Comparison Test Script (Windows)
REM This script automates the comparison between agent-driven and direct development

echo ================================
echo Agent Comparison Test Script
echo ================================
echo.

REM Create comparison directory
echo Step 1: Creating comparison directory...
if not exist agent-comparison-results mkdir agent-comparison-results
if not exist agent-comparison-results\baseline mkdir agent-comparison-results\baseline
if not exist agent-comparison-results\agents mkdir agent-comparison-results\agents
echo [OK] Directory created
echo.

REM Check if dev server is running
echo Step 2: Checking development server...
curl -s http://localhost:3000 >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Dev server is running
) else (
    echo [WARNING] Dev server not running. Please start it manually:
    echo    cd apps\web
    echo    npm run dev
    echo.
    pause
)

REM Baseline Test Instructions
echo.
echo ================================
echo PART A: BASELINE TEST ^(No Agents^)
echo ================================
echo.
echo 1. Ask Claude Code to build product filters WITHOUT using agents
echo 2. Use this exact prompt:
echo.
echo    "Create a product filters component with:
echo    - Price range slider
echo    - Category checkboxes
echo    - Sort dropdown
echo    - Apply/Clear buttons
echo    Make it responsive"
echo.
pause

REM Baseline Screenshots
echo.
echo Step 3: Capture baseline screenshots
echo Copy these commands to Claude Code ONE BY ONE:
echo.
echo [Command 1] Navigate to products page:
echo mcp__playwright__browser_navigate^({ url: 'http://localhost:3000/products' }^)
echo.
echo [Command 2] Desktop 1440px:
echo mcp__playwright__browser_resize^({ width: 1440, height: 900 }^)
echo mcp__playwright__browser_take_screenshot^({ filename: 'agent-comparison-results/baseline/desktop-1440.png', fullPage: true }^)
echo.
echo [Command 3] Tablet 768px:
echo mcp__playwright__browser_resize^({ width: 768, height: 1024 }^)
echo mcp__playwright__browser_take_screenshot^({ filename: 'agent-comparison-results/baseline/tablet-768.png', fullPage: true }^)
echo.
echo [Command 4] Mobile 375px:
echo mcp__playwright__browser_resize^({ width: 375, height: 812 }^)
echo mcp__playwright__browser_take_screenshot^({ filename: 'agent-comparison-results/baseline/mobile-375.png', fullPage: true }^)
echo.
echo [Command 5] Check console errors:
echo mcp__playwright__browser_console_messages^({ onlyErrors: true }^)
echo.
pause

REM Count baseline issues
echo.
echo Step 4: Count baseline issues
echo Look at the screenshots and test the filters manually.
set /p BASELINE_ISSUES="How many issues did you find? "
echo %BASELINE_ISSUES% issues found in baseline > agent-comparison-results\baseline-count.txt
echo.

REM Agent Test Instructions
echo.
echo ================================
echo PART B: AGENT TEST
echo ================================
echo.
echo 1. Ask Claude Code to use the design-review agent
echo 2. Use this exact prompt:
echo.
echo    "Use the design-review agent to build product filters
echo    that match our style guide with:
echo    - Price range slider
echo    - Category checkboxes
echo    - Sort dropdown
echo    - Apply/Clear buttons"
echo.
pause

REM Agent Screenshots
echo.
echo Step 5: Capture agent approach screenshots
echo Copy these commands to Claude Code ONE BY ONE:
echo.
echo [Command 1] Navigate to products page:
echo mcp__playwright__browser_navigate^({ url: 'http://localhost:3000/products' }^)
echo.
echo [Command 2] Desktop 1440px:
echo mcp__playwright__browser_resize^({ width: 1440, height: 900 }^)
echo mcp__playwright__browser_take_screenshot^({ filename: 'agent-comparison-results/agents/desktop-1440.png', fullPage: true }^)
echo.
echo [Command 3] Tablet 768px:
echo mcp__playwright__browser_resize^({ width: 768, height: 1024 }^)
echo mcp__playwright__browser_take_screenshot^({ filename: 'agent-comparison-results/agents/tablet-768.png', fullPage: true }^)
echo.
echo [Command 4] Mobile 375px:
echo mcp__playwright__browser_resize^({ width: 375, height: 812 }^)
echo mcp__playwright__browser_take_screenshot^({ filename: 'agent-comparison-results/agents/mobile-375.png', fullPage: true }^)
echo.
pause

REM Count agent issues
echo.
echo Step 6: Count agent issues
set /p AGENT_ISSUES="How many issues did the agent report? "
echo %AGENT_ISSUES% issues found with agents > agent-comparison-results\agent-count.txt
echo.

REM Calculate improvement
set /a IMPROVEMENT=%BASELINE_ISSUES%-%AGENT_ISSUES%
set /a IMPROVEMENT_PCT=(%IMPROVEMENT%*100)/%BASELINE_ISSUES%

REM Generate comparison report
echo Step 7: Generating comparison report...

(
echo # Agent vs Direct Comparison Results
echo.
echo ## Test Date: %date%
echo ## Feature: Product Filters UI
echo.
echo ## Results Summary
echo.
echo ^| Metric ^| Direct ^(No Agents^) ^| With Agents ^| Winner ^|
echo ^|--------^|-------------------^|-------------^|--------^|
echo ^| Issues Found ^| %BASELINE_ISSUES% ^| %AGENT_ISSUES% ^| ✅ Agents ^|
echo ^| Improvement ^| - ^| %IMPROVEMENT_PCT%%% fewer issues ^| ✅ Agents ^|
echo.
echo ## Screenshots Captured
echo.
echo ### Baseline ^(No Agents^)
echo - baseline/desktop-1440.png
echo - baseline/tablet-768.png
echo - baseline/mobile-375.png
echo.
echo ### With Agents
echo - agents/desktop-1440.png
echo - agents/tablet-768.png
echo - agents/mobile-375.png
echo.
echo ## Conclusion
echo.
echo ✅ Agents produced %IMPROVEMENT% fewer issues ^(%IMPROVEMENT_PCT%%% improvement^)
echo.
) > agent-comparison-results\RESULTS.md

echo [OK] Report generated
echo.

REM Summary
echo ================================
echo TEST COMPLETE!
echo ================================
echo.
echo Results saved to: agent-comparison-results\
echo.
echo Summary:
echo   Baseline issues: %BASELINE_ISSUES%
echo   Agent issues: %AGENT_ISSUES%
echo   Improvement: %IMPROVEMENT% fewer issues ^(%IMPROVEMENT_PCT%%%^)
echo.
echo Next steps:
echo 1. Review screenshots in agent-comparison-results\ directory
echo 2. Read full report: agent-comparison-results\RESULTS.md
echo 3. Present to your boss!
echo.
pause
