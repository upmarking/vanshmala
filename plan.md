## Issue Analysis
The application has highly recursive components in `src/components/family-tree/TreeNode.tsx` such as `TreeNode` which has been previously optimized using `React.memo()`. However, these optimizations break down if the callback functions passed as props (`onAddRelative`, `onViewProfile`) are not properly memoized with `useCallback` at the parent components where they are instantiated.

In `src/pages/PublicTree.tsx`, the `handleViewProfile` and `handleAddRelative` functions are passed to the `TreeNode` component, but they are NOT wrapped in `useCallback`. This causes a completely new instance of these functions to be created on every render of `PublicTree`, invalidating the `React.memo` inside `TreeNode` and forcing a catastrophic cascading re-render of the entire family tree!

This matches the exact critical learning found in `.jules/bolt.md`:
> **Learning:** Highly recursive components like `TreeNode` in family tree visualizations suffer from catastrophic cascading re-renders if parent state changes (e.g., opening a dialog).
> **Action:** Always wrap recursive visual components in `React.memo()` and ensure handlers passed down to them are wrapped in `useCallback` to prevent deep reconciliation cycles.

To fix this, I will implement `useCallback` for both `handleViewProfile` and `handleAddRelative` in `src/pages/PublicTree.tsx`. (Note that `FamilyTree.tsx` has already implemented `useCallback` for these handlers).

## Plan
1. Edit `src/pages/PublicTree.tsx` using a Node.js script via heredoc. I will wrap `handleViewProfile` and `handleAddRelative` in `useCallback()`, ensuring they have empty dependency arrays `[]` (or appropriate dependencies) as they don't depend on volatile reactive state within the component's main rendering scope, except for `toast` and `t`. I will also need to import `useCallback` from `react`. I will add an inline comment explaining that `useCallback` is required to prevent unmemoizing recursive `TreeNode` components.
2. Verify the changes using `sed` to check if `useCallback` was applied successfully in `src/pages/PublicTree.tsx`.
3. Run `npm run lint` and `npm run test` (if applicable) to ensure code correctness and avoid introducing regressions.
4. Complete pre-commit steps to ensure proper testing, verification, review, and reflection are done.
5. Submit the change as a Bolt PR with the specified format.
