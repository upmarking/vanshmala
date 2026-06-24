## 2024-05-16 - [React.memo in Recursive Tree Components]
**Learning:** Highly recursive components like `TreeNode` in family tree visualizations suffer from catastrophic cascading re-renders if parent state changes (e.g., opening a dialog).
**Action:** Always wrap recursive visual components in `React.memo()` and ensure handlers passed down to them are wrapped in `useCallback` to prevent deep reconciliation cycles.

## 2025-02-12 - [useMemo in TreeNode and useCallback for Context Functions]
**Learning:** O(C) work per component inside a highly recursive component adds up and re-calculates unnecessarily on every render cycle. Additionally, failing to wrap Context values (like `t` translation functions) in `useCallback` triggers widespread re-renders of components relying on context.
**Action:** Always wrap heavy calculations or arrays generation like deduplicating children in recursive components inside `useMemo` with minimal specific dependencies. Always wrap functions passed to context providers in `useCallback` to preserve their referential identity.
