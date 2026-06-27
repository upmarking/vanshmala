## 2024-05-16 - [React.memo in Recursive Tree Components]
**Learning:** Highly recursive components like `TreeNode` in family tree visualizations suffer from catastrophic cascading re-renders if parent state changes (e.g., opening a dialog).
**Action:** Always wrap recursive visual components in `React.memo()` and ensure handlers passed down to them are wrapped in `useCallback` to prevent deep reconciliation cycles.
## 2024-05-17 - [Context Memoization for Recursive Components]
**Learning:** In a heavily recursive visualization application, functions provided through React Contexts (like the `t` translation function) will cause cascading O(N) re-renders across the entire tree if they are re-created on every render.
**Action:** Always wrap context provider values in `useMemo` and export functions like `t` and `setLanguage` using `useCallback`, particularly when they are consumed by deeply nested, memoized child components like `TreeNode`.
