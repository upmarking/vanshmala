## 2024-05-16 - [React.memo in Recursive Tree Components]
**Learning:** Highly recursive components like `TreeNode` in family tree visualizations suffer from catastrophic cascading re-renders if parent state changes (e.g., opening a dialog).
**Action:** Always wrap recursive visual components in `React.memo()` and ensure handlers passed down to them are wrapped in `useCallback` to prevent deep reconciliation cycles.## 2024-07-02 - [Context Value Memoization]
**Learning:** In React, if a Provider's value prop is re-created on every render, it forces a re-render of ALL consuming components, even if the actual data hasn't changed. This is especially problematic in contexts wrapped inside other volatile contexts (like useAuth).
**Action:** Always wrap context values in useMemo and any functions exposed through context in useCallback to prevent widespread cascading re-renders.
