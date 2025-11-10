# General Development Rules

## Language & Type Safety
- **TypeScript strict mode** is required
- Always provide explicit types for function parameters and return values
- Avoid `any` type - use `unknown` if type is truly unknown
- Use interfaces for object shapes, types for unions/primitives

## Code Quality
- Write self-documenting code with clear variable and function names
- Keep functions small and focused (single responsibility principle)
- Prefer pure functions when possible
- Avoid deep nesting (max 3 levels)
- Use early returns to reduce complexity

## Comments & Documentation
- Write comments to explain *why*, not *what*
- Document complex business logic
- Add JSDoc comments for public APIs and utility functions
- Keep comments up-to-date when code changes

## Error Handling
- Always handle errors gracefully
- Provide meaningful error messages to users
- Log errors appropriately for debugging
- Use try-catch for async operations

## Testing Mindset
- Write testable code (even if tests aren't written yet)
- Avoid side effects in pure logic
- Keep business logic separate from UI

## Git Practices
- Write clear, descriptive commit messages
- Keep commits atomic and focused
- Don't commit commented-out code
- Don't commit console.logs in production code

