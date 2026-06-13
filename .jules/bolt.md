## 2024-05-16 - [React.memo in Recursive Tree Components]
**Learning:** Highly recursive components like `TreeNode` in family tree visualizations suffer from catastrophic cascading re-renders if parent state changes (e.g., opening a dialog).
**Action:** Always wrap recursive visual components in `React.memo()` and ensure handlers passed down to them are wrapped in `useCallback` to prevent deep reconciliation cycles.
## 2024-05-16 - [N+1 Query in JSONB Field Resolution]
**Learning:** Resolving relational IDs stored within JSONB fields (like comments embedded on a post) using `Promise.all(posts.map(async post => supabase.from(...)))` leads to severe N+1 query bottlenecks in Supabase.
**Action:** Extract all unique IDs across the entire parent dataset before mapping, batch fetch the relations using a single `.in()` query, build a lookup dictionary, and perform the mapping synchronously.