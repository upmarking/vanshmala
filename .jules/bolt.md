## 2024-05-16 - [React.memo in Recursive Tree Components]
**Learning:** Highly recursive components like `TreeNode` in family tree visualizations suffer from catastrophic cascading re-renders if parent state changes (e.g., opening a dialog).
**Action:** Always wrap recursive visual components in `React.memo()` and ensure handlers passed down to them are wrapped in `useCallback` to prevent deep reconciliation cycles.

## 2024-05-17 - [Global Batching for Related Data in Maps]
**Learning:** Performing batched queries (like `.in()`) inside a `.map()` loop (e.g., using `Promise.all`) still results in N+1 queries relative to the parent collection size.
**Action:** Extract unique keys from the entire parent dataset first, perform a single global batched query before the loop, and use a lookup dictionary for synchronous mapping.
