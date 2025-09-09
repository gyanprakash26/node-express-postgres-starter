# TypeScript Migration Guide

This project has been converted from JavaScript to TypeScript. Here's what you need to know:

## New Dependencies

The following TypeScript-related dependencies have been added:

### DevDependencies
- `typescript` - TypeScript compiler
- `ts-node` - TypeScript execution for Node.js
- `ts-jest` - Jest transformer for TypeScript
- `@types/*` - Type definitions for various packages
- `@typescript-eslint/eslint-plugin` - ESLint plugin for TypeScript
- `@typescript-eslint/parser` - ESLint parser for TypeScript

## Configuration Files

### New Files
- `tsconfig.json` - TypeScript compiler configuration
- `nodemon.json` - Nodemon configuration for TypeScript
- `src/types/index.ts` - Custom type definitions

### Updated Files
- `package.json` - Updated scripts and dependencies
- `.eslintrc.json` - Updated for TypeScript support
- `jest.config.js` - Updated for TypeScript testing
- `ecosystem.config.json` - Updated to use compiled output

## File Structure Changes

- Source files moved from `.js` to `.ts` extension
- Compiled output goes to `dist/` directory
- Type definitions in `src/types/`

## Scripts

### Development
```bash
yarn dev          # Run with ts-node and nodemon
yarn build        # Compile TypeScript to JavaScript
```

### Production
```bash
yarn build        # Compile first
yarn start        # Run compiled JavaScript
yarn start:prod   # Run with PM2
```

### Testing
```bash
yarn test         # Run tests with ts-jest
yarn coverage     # Run coverage with TypeScript support
```

## Migration Status

### Completed
- [x] Core configuration files (config, logger, roles)
- [x] Utility functions (ApiError, catchAsync, pick)
- [x] Main application files (index.ts, app.ts)
- [x] Middleware (error, auth)
- [x] Type definitions
- [x] Build configuration

### Remaining Files to Convert
The following files still need manual conversion:

#### Config Files
- `src/config/database.js`
- `src/config/morgan.js`
- `src/config/passport.js`
- `src/config/tokens.js`

#### Controllers
- `src/controllers/auth.controller.js`
- `src/controllers/user.controller.js`
- `src/controllers/index.js`

#### Models
- `src/models/index.js`
- `src/models/user.model.js`
- `src/models/token.model.js`
- `src/models/plugins/`

#### Services
- `src/services/auth.service.js`
- `src/services/email.service.js`
- `src/services/token.service.js`
- `src/services/user.service.js`
- `src/services/index.js`

#### Routes
- `src/routes/v1/index.js`
- `src/routes/v1/auth.route.js`
- `src/routes/v1/user.route.js`
- `src/routes/v1/docs.route.js`

#### Validations
- `src/validations/auth.validation.js`
- `src/validations/user.validation.js`
- `src/validations/custom.validation.js`
- `src/validations/index.js`

#### Middlewares
- `src/middlewares/validate.js`
- `src/middlewares/rateLimiter.js`

#### Docs
- `src/docs/swaggerDef.js`

#### Tests
- All test files in `tests/` directory

## Next Steps

1. Install the new dependencies:
   ```bash
   yarn install
   ```

2. Run the conversion script to rename remaining .js files:
   ```bash
   node scripts/convert-to-ts.js
   ```

3. Manually update the remaining files to use TypeScript syntax:
   - Add proper type annotations
   - Update import/export statements
   - Fix any TypeScript compilation errors

4. Test the application:
   ```bash
   yarn build
   yarn test
   yarn dev
   ```

## TypeScript Best Practices

- Use proper type annotations for function parameters and return types
- Define interfaces for complex objects
- Use `import/export` instead of `require/module.exports`
- Leverage TypeScript's strict mode for better type safety
- Use generic types where appropriate
- Define custom types in `src/types/index.ts`