## 2024-05-16 - [React.memo in Recursive Tree Components]
**Learning:** Highly recursive components like `TreeNode` in family tree visualizations suffer from catastrophic cascading re-renders if parent state changes (e.g., opening a dialog).
**Action:** Always wrap recursive visual components in `React.memo()` and ensure handlers passed down to them are wrapped in `useCallback` to prevent deep reconciliation cycles.## 2024-05-17 - [Batching N+1 Queries in Feed Map loops]
**Learning:** Mapping over datasets and executing individual database queries for related JSONB entities (like extracting profiles for commenters) creates massive N+1 query bottlenecks on the client.
**Action:** Extract unique keys using a `Set`, execute a single batched `.in()` query, and build a lookup map before processing the final synchronous `.map()` loop.
