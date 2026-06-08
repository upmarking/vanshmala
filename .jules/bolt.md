## 2024-05-16 - [React.memo in Recursive Tree Components]
**Learning:** Highly recursive components like `TreeNode` in family tree visualizations suffer from catastrophic cascading re-renders if parent state changes (e.g., opening a dialog).
**Action:** Always wrap recursive visual components in `React.memo()` and ensure handlers passed down to them are wrapped in `useCallback` to prevent deep reconciliation cycles.
## 2024-05-18 - [Resolve N+1 Queries in Feed Comments]
**Learning:** Performing database queries concurrently inside a `.map()` utilizing `Promise.all` over large arrays of posts leads to significant N+1 query bottlenecks on the frontend.
**Action:** Always batch related requests by extracting unique IDs (e.g., `profile_id`), querying the database once with an `.in()` filter, caching the results in a local lookup map, and assigning values synchronously during the map loop.
