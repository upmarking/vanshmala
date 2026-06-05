## 2024-05-16 - [React.memo in Recursive Tree Components]
**Learning:** Highly recursive components like `TreeNode` in family tree visualizations suffer from catastrophic cascading re-renders if parent state changes (e.g., opening a dialog).
**Action:** Always wrap recursive visual components in `React.memo()` and ensure handlers passed down to them are wrapped in `useCallback` to prevent deep reconciliation cycles.
## 2026-06-05 - [Batch API Calls to Prevent N+1 Problem]
**Learning:** Performing multiple Supabase queries inside a `.map()` or `Promise.all()` loop creates an N+1 performance bottleneck.
**Action:** Extract unique IDs from the dataset, execute a single batched `.in()` query outside the loop, and use a lookup dictionary to process the mapping synchronously.
