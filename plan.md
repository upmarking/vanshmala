1. **Understand the problem**:
   - `TreeNode` in `src/components/family-tree/TreeNode.tsx` is a highly recursive component used to render the family tree.
   - It is wrapped in `React.memo` to prevent unnecessary cascading re-renders.
   - However, in `src/pages/PublicTree.tsx`, the `handleViewProfile` and `handleAddRelative` functions were previously passed inline or not memoized properly, which would cause the `TreeNode` component to re-render constantly.
   - I have already modified `src/pages/PublicTree.tsx` to wrap `handleViewProfile` and `handleAddRelative` with `useCallback` to ensure their references remain stable, thus preventing the cascading re-renders in `TreeNode`.
2. **Review Code**:
   - I have verified that `src/pages/PublicTree.tsx` now correctly uses `useCallback` for `handleViewProfile` and `handleAddRelative`.
3. **Complete pre-commit steps to ensure proper testing, verification, review, and reflection are done.**
4. **Submit the PR**:
   - Create a PR with title "⚡ Bolt: Add useCallback for public tree handlers to prevent recursive TreeNode re-renders" and description as per instructions.
