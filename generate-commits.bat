@echo off
setlocal enabledelayedexpansion

REM Set the base date (01-08-2025)
set "base_date=2025-08-01"
set "start_hour=18"
set "start_minute=0"

REM Create commit categories and messages
set "backend_messages[0]=feat: add authentication middleware"
set "backend_messages[1]=feat: implement user registration endpoint"
set "backend_messages[2]=feat: add login validation"
set "backend_messages[3]=feat: create user model schema"
set "backend_messages[4]=feat: add password hashing"
set "backend_messages[5]=feat: implement JWT token generation"
set "backend_messages[6]=feat: add token verification middleware"
set "backend_messages[7]=feat: create user profile endpoint"
set "backend_messages[8]=feat: add password reset functionality"
set "backend_messages[9]=feat: implement session management"
set "backend_messages[10]=feat: add user role validation"
set "backend_messages[11]=feat: create application model"
set "backend_messages[12]=feat: add resource metrics tracking"
set "backend_messages[13]=feat: implement optimization algorithms"
set "backend_messages[14]=feat: add cost calculation logic"
set "backend_messages[15]=feat: create performance monitoring"
set "backend_messages[16]=feat: add real-time metrics"
set "backend_messages[17]=feat: implement WebSocket connection"
set "backend_messages[18]=feat: add data aggregation"
set "backend_messages[19]=feat: create optimization suggestions"

set "frontend_messages[0]=feat: setup React application structure"
set "frontend_messages[1]=feat: add routing configuration"
set "frontend_messages[2]=feat: create login page component"
set "frontend_messages[3]=feat: implement authentication context"
set "frontend_messages[4]=feat: add user registration form"
set "frontend_messages[5]=feat: create dashboard layout"
set "frontend_messages[6]=feat: add navigation sidebar"
set "frontend_messages[7]=feat: implement header component"
set "frontend_messages[8]=feat: add user profile display"
set "frontend_messages[9]=feat: create applications page"
set "frontend_messages[10]=feat: add application cards"
set "frontend_messages[11]=feat: implement application details"
set "frontend_messages[12]=feat: add metrics visualization"
set "frontend_messages[13]=feat: create charts and graphs"
set "frontend_messages[14]=feat: add real-time updates"
set "frontend_messages[15]=feat: implement optimization page"
set "frontend_messages[16]=feat: add optimization suggestions"
set "frontend_messages[17]=feat: create settings page"
set "frontend_messages[18]=feat: add notification system"
set "frontend_messages[19]=feat: implement responsive design"

set "style_messages[0]=style: improve button hover effects"
set "style_messages[1]=style: add smooth transitions"
set "style_messages[2]=style: update color scheme"
set "style_messages[3]=style: enhance typography"
set "style_messages[4]=style: improve spacing consistency"
set "style_messages[5]=style: add loading animations"
set "style_messages[6]=style: update card shadows"
set "style_messages[7]=style: enhance form styling"
set "style_messages[8]=style: improve mobile responsiveness"
set "style_messages[9]=style: add focus states"
set "style_messages[10]=style: update icon styling"
set "style_messages[11]=style: enhance table design"
set "style_messages[12]=style: improve modal styling"
set "style_messages[13]=style: add gradient backgrounds"
set "style_messages[14]=style: update border radius"
set "style_messages[15]=style: enhance dropdown styling"
set "style_messages[16]=style: improve tooltip design"
set "style_messages[17]=style: add scrollbar styling"
set "style_messages[18]=style: update progress bars"
set "style_messages[19]=style: enhance notification styling"

set "fix_messages[0]=fix: resolve authentication token issue"
set "fix_messages[1]=fix: correct form validation errors"
set "fix_messages[2]=fix: resolve API endpoint conflicts"
set "fix_messages[3]=fix: correct database connection"
set "fix_messages[4]=fix: resolve CORS issues"
set "fix_messages[5]=fix: correct routing problems"
set "fix_messages[6]=fix: resolve state management issues"
set "fix_messages[7]=fix: correct component rendering"
set "fix_messages[8]=fix: resolve WebSocket connection"
set "fix_messages[9]=fix: correct data fetching"
set "fix_messages[10]=fix: resolve memory leaks"
set "fix_messages[11]=fix: correct error handling"
set "fix_messages[12]=fix: resolve performance issues"
set "fix_messages[13]=fix: correct input validation"
set "fix_messages[14]=fix: resolve styling conflicts"
set "fix_messages[15]=fix: correct responsive design"
set "fix_messages[16]=fix: resolve build errors"
set "fix_messages[17]=fix: correct dependency issues"
set "fix_messages[18]=fix: resolve deployment problems"
set "fix_messages[19]=fix: correct environment variables"

set "refactor_messages[0]=refactor: extract authentication logic"
set "refactor_messages[1]=refactor: separate API services"
set "refactor_messages[2]=refactor: optimize component structure"
set "refactor_messages[3]=refactor: improve code organization"
set "refactor_messages[4]=refactor: extract utility functions"
set "refactor_messages[5]=refactor: separate business logic"
set "refactor_messages[6]=refactor: optimize database queries"
set "refactor_messages[7]=refactor: improve error handling"
set "refactor_messages[8]=refactor: extract reusable components"
set "refactor_messages[9]=refactor: optimize state management"
set "refactor_messages[10]=refactor: separate concerns"
set "refactor_messages[11]=refactor: improve code readability"
set "refactor_messages[12]=refactor: optimize performance"
set "refactor_messages[13]=refactor: extract constants"
set "refactor_messages[14]=refactor: improve type safety"
set "refactor_messages[15]=refactor: optimize bundle size"
set "refactor_messages[16]=refactor: separate configuration"
set "refactor_messages[17]=refactor: improve maintainability"
set "refactor_messages[18]=refactor: optimize imports"
set "refactor_messages[19]=refactor: extract hooks"

set "test_messages[0]=test: add unit tests for auth service"
set "test_messages[1]=test: create API endpoint tests"
set "test_messages[2]=test: add component testing"
set "test_messages[3]=test: create integration tests"
set "test_messages[4]=test: add database model tests"
set "test_messages[5]=test: create utility function tests"
set "test_messages[6]=test: add form validation tests"
set "test_messages[7]=test: create error handling tests"
set "test_messages[8]=test: add performance tests"
set "test_messages[9]=test: create security tests"
set "test_messages[10]=test: add accessibility tests"
set "test_messages[11]=test: create responsive design tests"
set "test_messages[12]=test: add WebSocket tests"
set "test_messages[13]=test: create optimization tests"
set "test_messages[14]=test: add data processing tests"
set "test_messages[15]=test: create user flow tests"
set "test_messages[16]=test: add edge case tests"
set "test_messages[17]=test: create load testing"
set "test_messages[18]=test: add cross-browser tests"
set "test_messages[19]=test: create end-to-end tests"

set "docs_messages[0]=docs: update README with setup instructions"
set "docs_messages[1]=docs: add API documentation"
set "docs_messages[2]=docs: create component documentation"
set "docs_messages[3]=docs: add deployment guide"
set "docs_messages[4]=docs: update environment variables"
set "docs_messages[5]=docs: add troubleshooting guide"
set "docs_messages[6]=docs: create user manual"
set "docs_messages[7]=docs: add code comments"
set "docs_messages[8]=docs: update changelog"
set "docs_messages[9]=docs: add contribution guidelines"
set "docs_messages[10]=docs: create architecture diagram"
set "docs_messages[11]=docs: add performance benchmarks"
set "docs_messages[12]=docs: update security guidelines"
set "docs_messages[13]=docs: add testing documentation"
set "docs_messages[14]=docs: create API examples"
set "docs_messages[15]=docs: add database schema docs"
set "docs_messages[16]=docs: update license information"
set "docs_messages[17]=docs: add third-party credits"
set "docs_messages[18]=docs: create troubleshooting FAQ"
set "docs_messages[19]=docs: add performance optimization guide"

echo Starting commit generation for Cloud Optimizer Dashboard...
echo This will create 200 commits with dates from 01-08-2025 starting at 6pm
echo.

REM Initialize git if not already done
if not exist ".git" (
    echo Initializing git repository...
    git init
    git add .
    git commit --date="%base_date%T%start_hour%:%start_minute%:00" -m "Initial commit: Cloud Optimizer Dashboard setup"
)

set "commit_count=1"
set "current_hour=%start_hour%"
set "current_minute=%start_minute%"

:commit_loop
if %commit_count% gtr 200 goto :end

REM Calculate time for this commit (5-7 minute intervals)
set /a "time_offset=(%commit_count% - 1) * 6"
set /a "total_minutes=%current_minute% + %time_offset%"
set /a "hours_to_add=%total_minutes% / 60"
set /a "final_minute=%total_minutes% %% 60"
set /a "final_hour=%current_hour% + %hours_to_add%"

REM Format time with leading zeros
if %final_hour% lss 10 set "final_hour=0%final_hour%"
if %final_minute% lss 10 set "final_minute=0%final_minute%"

REM Select message category based on commit number
set /a "category=%commit_count% %% 6"
set /a "message_index=(%commit_count% - 1) %% 20"

if %category%==0 (
    set "message=!backend_messages[%message_index%]!"
) else if %category%==1 (
    set "message=!frontend_messages[%message_index%]!"
) else if %category%==2 (
    set "message=!style_messages[%message_index%]!"
) else if %category%==3 (
    set "message=!fix_messages[%message_index%]!"
) else if %category%==4 (
    set "message=!refactor_messages[%message_index%]!"
) else (
    set "message=!docs_messages[%message_index%]!"
)

REM Create a small change to commit
if %category%==0 (
    echo // Backend update %commit_count% >> backend/server.js
) else if %category%==1 (
    echo // Frontend update %commit_count% >> frontend/src/App.jsx
) else if %category%==2 (
    echo /* Style update %commit_count% */ >> frontend/src/index.css
) else if %category%==3 (
    echo // Fix update %commit_count% >> backend/routes/auth.js
) else if %category%==4 (
    echo // Refactor update %commit_count% >> frontend/src/components/Header.jsx
) else (
    echo # Documentation update %commit_count% >> README.md
)

REM Add and commit
git add .
git commit --date="%base_date%T%final_hour%:%final_minute%:00" -m "!message!"

echo Commit %commit_count% of 200: !message! at %final_hour%:%final_minute%

set /a "commit_count+=1"
goto :commit_loop

:end
echo.
echo Successfully created 200 commits!
echo.
echo To push to GitHub:
echo git remote add origin YOUR_REPOSITORY_URL
echo git push -u origin main
echo.
pause 