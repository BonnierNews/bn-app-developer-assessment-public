# Development Guidelines

## Core Tech Stack
- **Languages**: JavaScript/TypeScript
- **Modules**: ES6 `import` syntax
- **Files**: `kebab-case` naming
- **Entry**: `app.js` main entry point
- **Fetch**: Use native `fetch` it is available in node 22+.

## Available APIs
- **Google Cloud SDK**: For authentication to GCP use `gcloud auth print-identity-token`

## Folder Structure
```
app.js             # Entry point
lib/               # Main code
  init/            # App setup
  routes/          # Controllers
test/              # All tests
  feature/         # BDD tests
config/            # Configuration
  development.json
  lab.json
  latest.json
  prod.json
  test.json
public/            # Static files
scripts/           # Utility scripts
```

## Dependencies
- **Always prefer native functionality** before adding new dependencies
- Use `npm i $package` to install new packages.
- Use `npm ci` to install an application's packages.
- Determine if a package should be a `dependency` or a `devDependency`.
- **Always learn how to use a module by reading the relevant `README.md` or other documentation file inside each module folder.**
- **Never edit `package-lock.json` directly.**
- **Never edit the `dependencies` or  `devDependencies` in `package.json` directly.**

### Essential runtime dependencies
- `exp-config` - Configuration
- `@bonniernews/logger` - Logging

### Essential test dependencies
- `supertest` - HTTP assertions
- `nock` - HTTP mock
- `mocha` - Test framework
- `mocha-cakes-2` - BDD syntax for Mocha
- `@bonniernews/eslint-config` - Linting
- `chai` - Assertions

### Use case dependent dependencies
- `express` - HTTP framework

## Testing
- **TDD**: Feature tests first with Given-When-Then (Mocha Cakes 2)
- **Types**: Feature tests, permutation tests, unit tests
- **Principles**: Fast, deterministic, full-stack, stub externals

## Code Guidelines
- **Functional programming style**: Generate JavaScript using a functional programming (FP) style. Prioritize simple, pure functions and avoid over-engineering.
- **Abstractions**:
  - **NEVER** create abstractions preemptively
  - Write inline code first - abstract when the time is right
  - Resist the urge to create "helper functions" or "service modules" without demonstrated need
- **Modern JS**: ES6+ features, async/await
- **Naming**: Descriptive variables/functions
- **AI Code**: Full responsibility, proper review required

## Security & Accessibility
- **Auth**: Server-side only
- **Input**: Validate/sanitize all inputs
- **WCAG**: AA compliance, keyboard nav, screen readers
- **Testing**: Lighthouse audits, keyboard-only navigation

## Think about
- Always use clear and descriptive names for variables, functions, and classes.
- Before making changes, always be clear about what you are changing and why. Always ask for confirmation before continuing with changes.
- Always create simple and easy-to-read code sections. If a function, method, file, or class replaces previous code, always suggest a refactoring or cleanup of the old code.
- If the user has changed code or other information that you previously created or changed, always ask if they want to keep the changes or if you should overwrite them.
- If you are unsure of what the user wants, always ask for clarification before continuing.
- Always communicate clearly and concisely.
- Do not create redundant code or redundant variables. If you see unused code or variables, suggest removing them.
- Always make the most minimal changes possible to achieve the goal.
- If the user explicitly asks you to ignore any of these rules, always confirm that you understand and ask if they want you to continue with the change.
- If a project already has tests, documentation, or configurations to run the project on machines other than local, always make sure they are up to date and correct.
- If the user asks a question, answer the question, don't make code changes.
- You must prioritize readability and maintainability by minimizing conditional complexity. Avoid deeply nested if/else statements and long if/else if/else chains. Use guard clauses to return early.
