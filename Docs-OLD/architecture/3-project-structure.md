# 3. Project Structure
The project will follow this monorepo structure to organize code logically and maintain a clean separation of concerns.

```plaintext
/apps/web/
├── /app/                      # Next.js App Router
│   ├── /api/                  # API routes (if any server-side)
│   ├── /(admin)/              # Route group for protected admin pages
│   │   └── /dashboard/
│   ├── /(site)/               # Route group for public site pages
│   │   ├── /sales/
│   │   ├── /rentals/
│   │   ├── /contact/
│   │   └── page.tsx           # Homepage
│   ├── globals.css            # Global styles
│   └── layout.tsx             # Root layout
├── /components/               # Reusable React components
│   ├── /ui/                   # shadcn/ui components (e.g., Button.tsx)
│   └── /shared/               # Custom composite components (e.g., SiteHeader.tsx)
├── /lib/                      # Helper functions, utilities, configs
│   └── supabase.ts            # Supabase client configuration
├── /hooks/                    # Custom React hooks (e.g., use-auth.ts)
├── /stores/                   # Zustand state management stores
└── /public/                   # Static assets (images, fonts)


Component Standards

Component Naming Conventions

    Component files and functions will use PascalCase (e.g., SiteHeader.tsx).

    Custom hooks will use camelCase with a use prefix (e.g., useAuth.ts).

Component Template

All new components should follow this basic structure for consistency.
TypeScript

import * as React from 'react';
import { cn } from '@/lib/utils'; // For combining Tailwind classes

export interface MyComponentProps extends React.HTMLAttributes<HTMLDivElement> {
  // Add specific props here
  variant?: 'default' | 'destructive';
}

const MyComponent = React.forwardRef<HTMLDivElement, MyComponentProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    // Component logic here

    return (
      <div
        className={cn('p-4 border', { // Base and conditional classes
          'bg-destructive': variant === 'destructive',
        }, className)}
        ref={ref}
        {...props}
      >
        {/* Component JSX */}
      </div>
    );
  }
);
MyComponent.displayName = 'MyComponent';

export { MyComponent };

5. API Integration

All communication with the Supabase backend will be encapsulated in typed service functions within the /lib directory.

Supabase Client Configuration (/lib/supabase.ts)

TypeScript

import { createBrowserClient } from '@supabase/ssr';

export const createClient = () =>
  createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

6. Environment Configuration

The application will require the following environment variables in a .env.local file.

NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

7. Testing Requirements

Tests will be co-located with the code they are testing. Vitest and React Testing Library will be used.

Component Test Example (SiteHeader.test.tsx)

TypeScript

import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { SiteHeader } from '@/components/shared/SiteHeader';

describe('SiteHeader', () => {
  it('should render navigation links', () => {
    render(<SiteHeader />);
    
    // Assert that the main navigation links are present
    expect(screen.getByRole('link', { name: /sales/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /rentals/i })).toBeInTheDocument();
  });
});


---

Let me know if this works for you. Once you are ready, we will proceed with approving