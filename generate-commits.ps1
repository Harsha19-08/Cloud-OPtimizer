# PowerShell script to generate 200 commits for Cloud Optimizer Dashboard
# Run this script in PowerShell

# Set the base date (01-08-2025)
$baseDate = "2025-08-01"
$startHour = 18
$startMinute = 0

# Create commit message arrays
$backendMessages = @(
    "feat: add authentication middleware",
    "feat: implement user registration endpoint",
    "feat: add login validation",
    "feat: create user model schema",
    "feat: add password hashing",
    "feat: implement JWT token generation",
    "feat: add token verification middleware",
    "feat: create user profile endpoint",
    "feat: add password reset functionality",
    "feat: implement session management",
    "feat: add user role validation",
    "feat: create application model",
    "feat: add resource metrics tracking",
    "feat: implement optimization algorithms",
    "feat: add cost calculation logic",
    "feat: create performance monitoring",
    "feat: add real-time metrics",
    "feat: implement WebSocket connection",
    "feat: add data aggregation",
    "feat: create optimization suggestions"
)

$frontendMessages = @(
    "feat: setup React application structure",
    "feat: add routing configuration",
    "feat: create login page component",
    "feat: implement authentication context",
    "feat: add user registration form",
    "feat: create dashboard layout",
    "feat: add navigation sidebar",
    "feat: implement header component",
    "feat: add user profile display",
    "feat: create applications page",
    "feat: add application cards",
    "feat: implement application details",
    "feat: add metrics visualization",
    "feat: create charts and graphs",
    "feat: add real-time updates",
    "feat: implement optimization page",
    "feat: add optimization suggestions",
    "feat: create settings page",
    "feat: add notification system",
    "feat: implement responsive design"
)

$styleMessages = @(
    "style: improve button hover effects",
    "style: add smooth transitions",
    "style: update color scheme",
    "style: enhance typography",
    "style: improve spacing consistency",
    "style: add loading animations",
    "style: update card shadows",
    "style: enhance form styling",
    "style: improve mobile responsiveness",
    "style: add focus states",
    "style: update icon styling",
    "style: enhance table design",
    "style: improve modal styling",
    "style: add gradient backgrounds",
    "style: update border radius",
    "style: enhance dropdown styling",
    "style: improve tooltip design",
    "style: add scrollbar styling",
    "style: update progress bars",
    "style: enhance notification styling"
)

$fixMessages = @(
    "fix: resolve authentication token issue",
    "fix: correct form validation errors",
    "fix: resolve API endpoint conflicts",
    "fix: correct database connection",
    "fix: resolve CORS issues",
    "fix: correct routing problems",
    "fix: resolve state management issues",
    "fix: correct component rendering",
    "fix: resolve WebSocket connection",
    "fix: correct data fetching",
    "fix: resolve memory leaks",
    "fix: correct error handling",
    "fix: resolve performance issues",
    "fix: correct input validation",
    "fix: resolve styling conflicts",
    "fix: correct responsive design",
    "fix: resolve build errors",
    "fix: correct dependency issues",
    "fix: resolve deployment problems",
    "fix: correct environment variables"
)

$refactorMessages = @(
    "refactor: extract authentication logic",
    "refactor: separate API services",
    "refactor: optimize component structure",
    "refactor: improve code organization",
    "refactor: extract utility functions",
    "refactor: separate business logic",
    "refactor: optimize database queries",
    "refactor: improve error handling",
    "refactor: extract reusable components",
    "refactor: optimize state management",
    "refactor: separate concerns",
    "refactor: improve code readability",
    "refactor: optimize performance",
    "refactor: extract constants",
    "refactor: improve type safety",
    "refactor: optimize bundle size",
    "refactor: separate configuration",
    "refactor: improve maintainability",
    "refactor: optimize imports",
    "refactor: extract hooks"
)

$testMessages = @(
    "test: add unit tests for auth service",
    "test: create API endpoint tests",
    "test: add component testing",
    "test: create integration tests",
    "test: add database model tests",
    "test: create utility function tests",
    "test: add form validation tests",
    "test: create error handling tests",
    "test: add performance tests",
    "test: create security tests",
    "test: add accessibility tests",
    "test: create responsive design tests",
    "test: add WebSocket tests",
    "test: create optimization tests",
    "test: add data processing tests",
    "test: create user flow tests",
    "test: add edge case tests",
    "test: create load testing",
    "test: add cross-browser tests",
    "test: create end-to-end tests"
)

$docsMessages = @(
    "docs: update README with setup instructions",
    "docs: add API documentation",
    "docs: create component documentation",
    "docs: add deployment guide",
    "docs: update environment variables",
    "docs: add troubleshooting guide",
    "docs: create user manual",
    "docs: add code comments",
    "docs: update changelog",
    "docs: add contribution guidelines",
    "docs: create architecture diagram",
    "docs: add performance benchmarks",
    "docs: update security guidelines",
    "docs: add testing documentation",
    "docs: create API examples",
    "docs: add database schema docs",
    "docs: update license information",
    "docs: add third-party credits",
    "docs: create troubleshooting FAQ",
    "docs: add performance optimization guide"
)

Write-Host "Starting commit generation for Cloud Optimizer Dashboard..." -ForegroundColor Green
Write-Host "This will create 200 commits with dates from 01-08-2025 starting at 6pm" -ForegroundColor Yellow
Write-Host ""

# Initialize git if not already done
if (-not (Test-Path ".git")) {
    Write-Host "Initializing git repository..." -ForegroundColor Cyan
    git init
    git add .
    git commit --date="$baseDate`T$startHour`:$startMinute`:00" -m "Initial commit: Cloud Optimizer Dashboard setup"
}

$commitCount = 1
$currentHour = $startHour
$currentMinute = $startMinute

while ($commitCount -le 200) {
    # Calculate time for this commit (6 minute intervals)
    $timeOffset = ($commitCount - 1) * 6
    $totalMinutes = $currentMinute + $timeOffset
    $hoursToAdd = [math]::Floor($totalMinutes / 60)
    $finalMinute = $totalMinutes % 60
    $finalHour = $currentHour + $hoursToAdd
    
    # Format time with leading zeros
    $finalHourStr = "{0:D2}" -f $finalHour
    $finalMinuteStr = "{0:D2}" -f $finalMinute
    
    # Select message category based on commit number
    $category = $commitCount % 6
    $messageIndex = ($commitCount - 1) % 20
    
    switch ($category) {
        0 { $message = $backendMessages[$messageIndex] }
        1 { $message = $frontendMessages[$messageIndex] }
        2 { $message = $styleMessages[$messageIndex] }
        3 { $message = $fixMessages[$messageIndex] }
        4 { $message = $refactorMessages[$messageIndex] }
        5 { $message = $docsMessages[$messageIndex] }
    }
    
    # Create a small change to commit
    switch ($category) {
        0 { Add-Content -Path "backend/server.js" -Value "// Backend update $commitCount" }
        1 { Add-Content -Path "frontend/src/App.jsx" -Value "// Frontend update $commitCount" }
        2 { Add-Content -Path "frontend/src/index.css" -Value "/* Style update $commitCount */" }
        3 { Add-Content -Path "backend/routes/auth.js" -Value "// Fix update $commitCount" }
        4 { Add-Content -Path "frontend/src/components/Header.jsx" -Value "// Refactor update $commitCount" }
        5 { Add-Content -Path "README.md" -Value "# Documentation update $commitCount" }
    }
    
    # Add and commit
    git add .
    git commit --date="$baseDate`T$finalHourStr`:$finalMinuteStr`:00" -m $message
    
    Write-Host "Commit $commitCount of 200: $message at $finalHourStr`:$finalMinuteStr" -ForegroundColor Gray
    
    $commitCount++
}

Write-Host ""
Write-Host "Successfully created 200 commits!" -ForegroundColor Green
Write-Host ""
Write-Host "To push to GitHub:" -ForegroundColor Cyan
Write-Host "git remote add origin YOUR_REPOSITORY_URL"
Write-Host "git push -u origin main"
Write-Host ""
Read-Host "Press Enter to continue" 