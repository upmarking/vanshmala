## 2024-05-16 - [React.memo in Recursive Tree Components]
**Learning:** Highly recursive components like `TreeNode` in family tree visualizations suffer from catastrophic cascading re-renders if parent state changes (e.g., opening a dialog).
**Action:** Always wrap recursive visual components in `React.memo()` and ensure handlers passed down to them are wrapped in `useCallback` to prevent deep reconciliation cycles.
## 2024-06-03 - [Eliminating N+1 Queries on JSONB Elements]
**Learning:** When storing relational data as JSONB arrays (e.g., comments on a post) in Supabase, using `.map()` to individually fetch profiles for each comment's `profile_id` creates a severe N+1 query problem, especially inside a parent loop iterating over posts.
**Action:** Extract all unique foreign keys (e.g., `profile_id`) from all JSONB arrays across the entire parent dataset into a single Set. Execute a single batched `.in()` query, build a dictionary (map) client-side, and then synchronously attach the related data during the final `.map()` over the parent array.
