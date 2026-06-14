## 2024-05-16 - [React.memo in Recursive Tree Components]
**Learning:** Highly recursive components like `TreeNode` in family tree visualizations suffer from catastrophic cascading re-renders if parent state changes (e.g., opening a dialog).
**Action:** Always wrap recursive visual components in `React.memo()` and ensure handlers passed down to them are wrapped in `useCallback` to prevent deep reconciliation cycles.
## 2024-05-24 - [N+1 Query in Client-Side Promise.all]
**Learning:** Performing Supabase API calls inside a `Promise.all` `.map()` loop creates a classic N+1 query problem, severely blocking rendering and introducing massive latency proportional to the list size.
**Action:** Always extract unique identifiers (e.g., `profile_id`) across the entire dataset into a `Set`, make a single batched `.in()` query *outside* the loop, build a hash map of the results, and synchronously map the data.
