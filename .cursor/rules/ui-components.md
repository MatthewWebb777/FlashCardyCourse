# UI Component Rules - shadcn/ui

## CRITICAL: UI Component Policy
**ONLY shadcn/ui components should be used for UI in this project.**

### Absolute Rules:
- ❌ **NO custom UI components** should be created in this project
- ❌ **NO custom buttons, inputs, cards, modals, or any UI elements**
- ❌ **NO third-party UI libraries** (Material-UI, Chakra, Ant Design, etc.)
- ✅ **ONLY use shadcn/ui components** from `@/components/ui/`
- ✅ **ALL UI must come from shadcn/ui** - if you need a component, install it with `npx shadcn@latest add <component>`

## Philosophy
shadcn/ui is the **ONLY** UI component library for this project. It provides beautiful, accessible, and customizable components built on Radix UI primitives.

## Initial Setup

### Check if shadcn/ui is Initialized
Before using shadcn/ui components, verify it's initialized by checking for:
- `components.json` file in project root
- `src/components/ui/` directory
- `src/lib/utils.ts` with the `cn()` utility

### If NOT Initialized
If shadcn/ui is not set up in the project, initialize it first:
```bash
npx shadcn@latest init
```

This command will:
- Create `components.json` configuration
- Set up the `src/components/ui/` directory
- Install necessary dependencies (@radix-ui, class-variance-authority, etc.)
- Configure Tailwind CSS with theme variables

**Note**: Only run this once per project. After initialization, you can add individual components.

## Adding Components

### Installation Process
If a particular component is not installed in the project, use the following command:

```bash
npx shadcn@latest add <component-name>
```

**Example**: To install the button component:
```bash
npx shadcn@latest add button
```

This will:
- Download the component file to `src/components/ui/button.tsx`
- Install any required peer dependencies
- Update your project automatically

### Component Installation Rules
- **DO**: Check if a component exists before trying to use it
- **DO**: Install components individually as you need them
- **DO**: Use the exact component name from the shadcn/ui documentation
- **DON'T**: Copy component code manually from the website
- **DON'T**: Install all components at once (install only what you need)

### Where Components Are Stored
- All shadcn components are installed to: `src/components/ui/`
- Configuration is in: `components.json`
- Never modify component files in `src/components/ui/` directly

## Component Priority
When building UI, follow this priority:

1. **shadcn/ui components** (PRIMARY)
   - Button, Input, Card, Dialog, Select, Dropdown, etc.
   - Check [https://ui.shadcn.com](https://ui.shadcn.com) for available components

2. **Radix UI primitives** (if shadcn doesn't have it)
   - These are the building blocks shadcn uses
   - Maintain the same patterns as shadcn components

3. **Custom components** (ONLY when necessary)
   - If creating custom UI, follow shadcn's patterns
   - Use the same styling approach (Tailwind + CSS variables)
   - Make it accessible (ARIA attributes, keyboard navigation)

## Available Components
Common shadcn components to use:
- `Button` - All button interactions
- `Input` - Text inputs
- `Card` - Content containers
- `Dialog` - Modals and dialogs
- `Select` - Dropdowns
- `Checkbox`, `RadioGroup` - Form inputs
- `Tabs` - Tab navigation
- `Toast` - Notifications
- `Form` - Form handling with react-hook-form
- `Table` - Data tables
- `Badge` - Status indicators
- `Avatar` - User avatars
- `Popover` - Floating content
- `Command` - Command palette

## Usage Guidelines
- **DO**: Use shadcn components as-is when possible
- **DO**: Extend components with additional Tailwind classes
- **DO**: Compose shadcn components to create complex UI
- **DON'T**: Modify files in `src/components/ui/` directly
- **DON'T**: Install alternative UI libraries (Material-UI, Chakra, etc.)
- **DON'T**: Recreate components that shadcn already provides
- **DON'T**: Create custom buttons, inputs, or any UI elements - use shadcn/ui

## Clerk Authentication Components
**CRITICAL**: All Clerk sign-in and sign-up buttons MUST use modal mode.

### Required Pattern:
```typescript
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

// ✅ CORRECT - Using modal mode with shadcn Button
<SignInButton mode="modal">
  <Button>Sign In</Button>
</SignInButton>

<SignUpButton mode="modal">
  <Button variant="outline">Sign Up</Button>
</SignUpButton>

// ❌ WRONG - Not using modal mode
<SignInButton>
  <Button>Sign In</Button>
</SignInButton>
```

### Rules:
- **ALWAYS** use `mode="modal"` for `SignInButton` and `SignUpButton`
- **ALWAYS** wrap Clerk buttons with shadcn/ui `Button` component
- **NEVER** create custom sign-in/sign-up forms
- **NEVER** use redirect mode or custom pages for authentication

## Theming
- Theme colors are defined in `src/app/globals.css`
- Use CSS variables for colors (e.g., `bg-primary`, `text-foreground`)
- Customize the theme through CSS variables, not component files
- Maintain consistent spacing using Tailwind's scale

## Accessibility
- shadcn components are accessible by default
- Don't remove accessibility features
- Add proper labels and ARIA attributes to custom components
- Test keyboard navigation

## Examples

### ✅ Good
```typescript
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function MyComponent() {
  return (
    <Card className="p-6">
      <Button variant="default">Click me</Button>
    </Card>
  )
}
```

### ❌ Bad
```typescript
// DON'T create custom buttons when shadcn has one
export function MyComponent() {
  return (
    <div className="rounded-md bg-blue-500 px-4 py-2">
      <button>Click me</button>
    </div>
  )
}

// DON'T create any custom UI components
export function CustomCard({ children }) {
  return (
    <div className="border rounded p-4">
      {children}
    </div>
  )
}

// DON'T use Clerk buttons without modal mode
<SignInButton>
  <button>Sign In</button>
</SignInButton>
```

## Enforcement
If you need a UI component:
1. **Check if shadcn/ui has it**: Visit https://ui.shadcn.com
2. **Install it**: Run `npx shadcn@latest add <component-name>`
3. **Use it**: Import from `@/components/ui/<component-name>`
4. **If shadcn doesn't have it**: Ask the user before creating custom UI

