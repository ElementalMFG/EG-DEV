# Coding Standards

## Code Quality & Structure

### TypeScript Standards
- Use strict TypeScript configuration
- Prefer interfaces over types for object definitions
- Use proper generics and avoid `any` type
- Implement comprehensive type safety

### File & Directory Naming
- Use kebab-case for file names: `user-profile.tsx`
- Use PascalCase for React components: `UserProfile`
- Use camelCase for functions and variables: `getUserData`
- Use UPPER_SNAKE_CASE for constants: `MAX_RETRY_COUNT`

### Component Structure
```typescript
// Example component structure
interface UserProfileProps {
  userId: string
  className?: string
}

export const UserProfile = ({ userId, className }: UserProfileProps) => {
  // Component implementation
}
```

### API Standards
- Use RESTful conventions for API endpoints
- Implement proper error handling and status codes
- Use Zod for request/response validation
- Follow consistent naming for database operations

### State Management
- Use TanStack Query for server state
- Use Zustand for client state
- Implement proper caching strategies
- Avoid prop drilling with context when appropriate

### Performance Standards
- Implement lazy loading for images and components
- Use React.memo() for expensive components
- Optimize database queries with proper indexing
- Implement proper loading states and error boundaries

### Security Standards
- Never expose API keys or secrets in client code
- Implement proper authentication and authorization
- Use Row Level Security (RLS) for database access
- Validate all user inputs server-side

### Testing Standards
- Write unit tests for utility functions
- Implement integration tests for API routes
- Use React Testing Library for component tests
- Maintain >80% code coverage for critical paths