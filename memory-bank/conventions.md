# Coding Conventions — Client & Project Management Portal

## 1. File & Folder Naming
| Element | Convention | Example |
|---------|-----------|---------|
| Folders | kebab-case | `project-management/`, `user-profile/` |
| Components (React) | PascalCase | `ProjectCard.tsx`, `ClientForm.tsx` |
| Pages (Next.js) | kebab-case (folder) | `app/projects/[id]/page.tsx` |
| Custom hooks | camelCase + `use` prefix | `useProjects.ts`, `useAuth.ts` |
| Services / API | camelCase | `projectService.ts`, `authService.ts` |
| Constants | SCREAMING_SNAKE_CASE | `ANIMATION_DURATION`, `TOAST_POSITION` |
| Types / Interfaces | PascalCase | `Project`, `Client`, `ApiResponse<T>` |
| Animation variants | camelCase | `pageVariants`, `listItemVariants` |
| Toast options | camelCase | `toastSuccessOptions`, `toastErrorConfig` |

## 2. Framer Motion Conventions
- All animation variants exported from `src/constants/animations.ts`.
- Use `motion.div`, `motion.li`, `motion.section`, etc.
- Use `AnimatePresence` for components that unmount (modals, toast-like banners, list items).
- Prefer `layout` prop for shared-element animations over manual position logic.
- Avoid `useMotionValue` inside render bodies; define outside or use `useTransform`.
- Gesture props: `whileHover`, `whileTap`, `whileDrag` — keep values subtle (scale 1.02–1.05).

## 3. React Toastify Conventions
- Import `toast` and `ToastContainer` from `react-toastify`.
- `<ToastContainer />` placed once — never duplicated per page.
- Use `toast.promise()` for async operations with pending/success/error messages.
- Always pass `autoClose={3000}` unless user action requires persistence.
- Use `position="top-right"` unless a page-specific override is justified.
- Custom styling via `className` or inline `style` on `ToastContainer`.

## 4. TypeScript
- Strict mode enabled (`tsconfig.json`).
- No `any` — use `unknown` with type guards.
- Derive types from Zod schemas where validation exists.
- Interface names in PascalCase; exported from `src/types/`.

## 5. Component Structure
```
ComponentName/
├── ComponentName.tsx        # Main component
├── ComponentName.styles.ts  # Tailwind variants / styled components (if any)
├── ComponentName.test.tsx   # Unit tests
└── index.ts                 # Re-export
```

## 6. Imports
- Relative imports for sibling files: `./components/Button`.
- Absolute imports (path alias `@/`): `@/lib/api`, `@/constants/animations`.
- External libraries last (React, Framer Motion, React Toastify).

## 7. Commits
Use conventional commits:
- `feat:` new feature
- `fix:` bug fix
- `docs:` documentation
- `style:` formatting, missing semicolons, etc.
- `refactor:` code change without behavior change
- `test:` adding tests
- `chore:` build/maintenance tasks

Example: `feat(frontend): add project list with framer motion animations`

## 8. Animations — Do's and Don'ts
✅ Do:
- Keep durations between 0.2s–0.4s for UI transitions.
- Use `easeInOut` or `easeOut` for natural motion.
- Respect `prefers-reduced-motion` via `useReducedMotion`.

❌ Don't:
- Animate `width`/`height` directly (use `layout` or `scale`).
- Run layout-thrashing animations in `useEffect`.
- Over-animate every element — reserve motion for meaningful state changes.

## 9. Toasts — Do's and Don'ts
✅ Do:
- Toast after successful create/update/delete.
- Use error toasts for failed API calls with readable messages.
- Dismiss toasts automatically after 3s.

❌ Don't:
- Toast on every minor state change.
- Stack more than 4–5 visible toasts at once.
- Use toasts for critical errors requiring user action (use modals/inline errors instead).