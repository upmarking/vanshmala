## 2024-05-16 - [React.memo in Recursive Tree Components]
**Learning:** Highly recursive components like `TreeNode` in family tree visualizations suffer from catastrophic cascading re-renders if parent state changes (e.g., opening a dialog).
**Action:** Always wrap recursive visual components in `React.memo()` and ensure handlers passed down to them are wrapped in `useCallback` to prevent deep reconciliation cycles.
## 2024-05-18 - [Batched JSONB relation queries]
**Learning:** In Supabase apps storing relational data (like comments) inside JSONB arrays, direct database joins are complex and slow. `Promise.all` `.map()` loops making N Supabase queries for these relations cause massive N+1 connection overhead and UI latency.
**Action:** Extract all unique foreign keys from the JSONB arrays first, execute a single `.in()` Supabase query to batch-fetch all required associated records into a dictionary, and map over the array synchronously.
