## 2024-05-16 - [React.memo in Recursive Tree Components]
**Learning:** Highly recursive components like `TreeNode` in family tree visualizations suffer from catastrophic cascading re-renders if parent state changes (e.g., opening a dialog).
**Action:** Always wrap recursive visual components in `React.memo()` and ensure handlers passed down to them are wrapped in `useCallback` to prevent deep reconciliation cycles.
## 2024-06-10 - [Batching Profile Queries in FeedList.tsx]
**Learning:** Extracting unique IDs across a paginated list and using a single `.in()` query avoids an N+1 fetching problem where queries are executed inside a `Promise.all(data.map(...))` loop.
**Action:** When a set of related data is needed for a list of entities (like profiles for comments across multiple posts), always batch fetch them before mapping over the list.
