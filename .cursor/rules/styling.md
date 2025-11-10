# Styling Rules

## CSS Framework
- **Tailwind CSS v4** is the primary styling solution
- Use utility classes for styling
- Avoid writing custom CSS unless absolutely necessary

## Tailwind Best Practices
- Use Tailwind's utility classes directly in JSX
- Prefer semantic color names from the theme
- Use Tailwind's spacing scale consistently
- Leverage responsive utilities for mobile-first design

## Color System
- Use CSS variables from shadcn theme:
  - `bg-background`, `bg-foreground`
  - `bg-primary`, `text-primary`, `border-primary`
  - `bg-secondary`, `text-secondary`
  - `bg-muted`, `text-muted-foreground`
  - `bg-accent`, `text-accent-foreground`
  - `bg-destructive`, `text-destructive-foreground`
- Don't use arbitrary colors like `bg-blue-500` - use theme colors

## Responsive Design
- **Mobile-first approach**
- Breakpoint order: base (mobile) → `sm:` → `md:` → `lg:` → `xl:` → `2xl:`
- Test all layouts on mobile first
- Use Tailwind's responsive utilities

## Layout Patterns
- Use Flexbox and Grid for layouts
- Prefer `flex` and `grid` over absolute positioning
- Use container utilities for consistent max-widths
- Maintain consistent spacing (4, 8, 12, 16, 24, 32, 48, 64)

## Component Styling
- Keep related styles together in the component
- Use `className` prop for customization
- Use `cn()` utility (from shadcn) to merge classes
- Group Tailwind classes logically: layout → spacing → typography → colors → effects

## Class Organization
Order classes in this sequence:
1. Layout (flex, grid, block)
2. Positioning (relative, absolute)
3. Sizing (w-, h-, min-, max-)
4. Spacing (p-, m-, gap-)
5. Typography (text-, font-, leading-)
6. Visual (bg-, border-, rounded-, shadow-)
7. Interactive (hover:, focus:, active:)
8. Responsive (sm:, md:, lg:)

## Example
```typescript
<div className="flex flex-col gap-4 p-6 rounded-lg bg-background border border-border shadow-sm hover:shadow-md transition-shadow">
  <h2 className="text-2xl font-bold text-foreground">Title</h2>
  <p className="text-muted-foreground">Description</p>
</div>
```

## Dark Mode
- Support dark mode using Tailwind's dark mode
- Use theme colors that adapt automatically
- Test both light and dark modes
- Use `dark:` prefix for dark mode specific styles

## Animation
- Use Tailwind's animation utilities
- Use CSS transitions for smooth interactions
- Keep animations subtle and purposeful
- Default transition: `transition-colors` or `transition-all`

## What to Avoid
- ❌ Inline styles unless absolutely necessary
- ❌ !important flags
- ❌ Arbitrary values without good reason
- ❌ Mixing custom CSS with Tailwind
- ❌ Hard-coded color values (use theme colors)

