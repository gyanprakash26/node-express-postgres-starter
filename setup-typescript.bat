@echo off
echo 🚀 Setting up TypeScript for Node.js Express Boilerplate...

REM Install dependencies
echo 📦 Installing TypeScript dependencies...
call yarn install

REM Build the project
echo 🔨 Building TypeScript project...
call yarn build

REM Run linting
echo 🔍 Running ESLint...
call yarn lint:fix

echo ✅ TypeScript setup complete!
echo.
echo 📋 Next steps:
echo 1. Review and update remaining .ts files for proper TypeScript syntax
echo 2. Add type annotations where needed
echo 3. Test your application with 'yarn dev'
echo 4. Check the TYPESCRIPT_MIGRATION.md file for detailed migration guide

pause