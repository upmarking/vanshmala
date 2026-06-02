## 2024-05-16 - [React.memo in Recursive Tree Components]
**Learning:** Highly recursive components like `TreeNode` in family tree visualizations suffer from catastrophic cascading re-renders if parent state changes (e.g., opening a dialog).
**Action:** Always wrap recursive visual components in `React.memo()` and ensure handlers passed down to them are wrapped in `useCallback` to prevent deep reconciliation cycles.
## 2024-05-17 - [N+1 Query in JSONB Arrays]
**Learning:** In 'src/components/feed/FeedList.tsx', profile information for commenters (stored in JSONB arrays) was fetched by executing an independent query inside a '.map()' loop for every post, creating a severe N+1 bottleneck.
**Action:** Extract all unique foreign keys across the entire dataset, execute a single batched '.in()' query outside the loop, and use a lookup dictionary to map results synchronously client-side.
