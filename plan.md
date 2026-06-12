1. **Optimize FeedList Comment Profile Fetching**:
   - Use a Node.js script via heredoc to rewrite `src/components/feed/FeedList.tsx`.
   - The current implementation iterates through posts and fetches profile data for comments sequentially inside a `.map()` block wrapped in `Promise.all()`, leading to N+1 database queries.
   - We will extract unique `profile_id`s from all comments across all posts, batch fetch them with a single Supabase `.in()` query, and create a `globalProfileMap`.
   - This eliminates the need for async mapping over posts, allowing synchronous resolution of `formattedPosts` and significantly reducing database calls.

2. **Verify Code Modification**:
   - Run `sed -n '50,110p' src/components/feed/FeedList.tsx` to verify the `FeedList.tsx` was correctly updated and the inner `Promise.all` was replaced by the batched profile querying and synchronous map.

3. **Run Tests**:
   - Run `npm run lint` and `npm run test` (or fallback to `bun test` if needed) to verify the changes and ensure no regressions were introduced.

4. **Complete pre-commit steps to ensure proper testing, verification, review, and reflection are done.**

5. **Submit the Pull Request**:
   - Create a PR with title "⚡ Bolt: [performance improvement]".
   - The body will explain 💡 What (batch profile querying), 🎯 Why (N+1 queries), 📊 Impact (reduces DB requests to 1), and 🔬 Measurement (monitor network requests).
