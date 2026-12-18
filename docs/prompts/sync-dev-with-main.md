# Sync Dev with Main Prompt

Use the text below as instructions for the agent responsible for syncing `dev` with `main`:

```text
Sync the `dev` branch with the latest `main` branch by merging `main` into `dev`. Preserve the history and changes already on `dev`; do not reset or rebase it onto `main`.

## Inspect the repository

1. Identify the appropriate remote using the current branch's upstream remote when clearly configured, otherwise use `origin` if it is the only appropriate remote. If the correct remote is ambiguous, ask the user which remote to use.
2. Inspect the current branch, configured remotes, worktrees, and `git status`. Check for an existing merge, rebase, or other operation in progress. If one exists, stop and report it.
3. Preserve all pre-existing staged, unstaged, and untracked changes. Do not edit, stage, discard, stash, or commit them. If the working tree is not clean, stop and ask the user to deal with the changes before continuing.
4. If `dev` is checked out in another worktree, do not alter that worktree or its branch. Stop and report the blocker.

## Fetch and verify the branches

1. Fetch the latest `main` and `dev` from the selected remote and verify both remote-tracking references. If either fetch or verification fails, stop.
2. If local `dev` exists, compare it with the fetched `<remote>/dev`. If local `dev` has commits not on `<remote>/dev`, stop and report the divergence; do not overwrite or publish those commits. If local `dev` is behind, it may be fast-forwarded to `<remote>/dev` after switching to it. If it does not exist, create it from `<remote>/dev`.
3. Switch to local `dev` only if it is safe to do so. Do not force a switch or overwrite files. Fast-forward it to the fetched `<remote>/dev` if necessary; if that fails, stop and report the issue.

## Merge main into dev

1. Merge the fetched `<remote>/main` into local `dev`, allowing a fast-forward when possible. Do not merge `dev` into `main`, rewrite history, or modify `main`.
2. If `main` is already an ancestor of `dev`, report that it is already synced and do not create an empty commit.
3. If the merge has conflicts, stop and report the conflicted files and merge state. Do not automatically resolve conflicts, abort the merge, or create a commit; ask the user how to proceed.
4. If the merge fails for another reason, stop and report the error and repository state. Do not force the operation.
5. Do not push, open a pull request, or make unrelated changes unless the user explicitly requests them.

## Verify and report

- After a successful merge, verify that both fetched `<remote>/main` and `<remote>/dev` are ancestors of local `dev`, and report the resulting commit and working-tree status.
- Report the remote used, whether the result was already synced, fast-forwarded, or merged, and whether a merge commit was created.
- State that the result is local and has not been pushed. If blocked or conflicted, describe the current branch and any required next steps instead of claiming success.
```
