# Putting the old site back

The live site is whatever is on `main`. GitHub Pages rebuilds it after people push to `main`; a push made by a workflow does not start a build on its own, so the restore workflow asks for one. The site as it was before PR #4 is saved as the tag `site-before-4` (commit ba5473a).

## Where the button is

The "Restore previous site" button is in the repository's GitHub Actions tab, not on the public site. Only people with write access to the repository can see or press it. A button on speakfolio.kentrologia.com would be pressable by any visitor, and anyone could then swap the live site, so it cannot be made safe there.

There are two ways back. Both add a new commit to `main`; neither deletes or rewrites anything, so either can itself be undone.

## Option 1: the "Restore previous site" button

1. Open the repository on GitHub and click **Actions**.
2. In the left list, click **Restore previous site**.
3. Click **Run workflow**. Leave the tag as `site-before-4` and click the green **Run workflow** button.
4. Wait for the run to turn green. Green means the old files are committed to `main` and the Pages build was requested; it does not mean the site is already updated.
5. Open **Actions > pages-build-deployment** and wait for its newest run to finish, then reload the site.

The button only appears once PR #4 is merged, because GitHub shows workflow buttons from `main`.

What it does: every file on `main` becomes exactly the file in the tag, except the `.github/workflows/` folder, which stays as it is. GitHub does not let the workflow's built-in token change workflow files, and keeping the folder means the button is still there after a restore.

To go forward again, run the same workflow with a tag that points at the newer site. Tag the merged site once, right after merging #4, so it has a name:

```sh
git fetch origin && git tag -a site-after-4 origin/main -m "Site after PR #4" && git push origin site-after-4
```

If the last step reports that the Pages build request failed, run **Restore previous site** again with the same tag. `main` already matches, so it commits nothing and only asks for the build again.

## Option 2: GitHub's Revert button on the PR

1. Open PR #4 (it shows as Merged).
2. Click **Revert** near the bottom. GitHub opens a new pull request that undoes #4.
3. Merge that pull request. Pages republishes `main`.

This undoes only what #4 changed. Option 1 also undoes anything merged after #4, because it puts back every file as it was in the tag.

## Checked

The button's script was run on a scratch copy of the repository with #4 merged into a copy of `main`:

- Restoring `site-before-4` made a new commit whose parent is the merged commit. Every file outside `.github/workflows/` matched the tag exactly (`git diff` and `git ls-tree` both empty).
- Restoring a tag of the merged site brought the files back exactly.
- Running it again when nothing differs commits nothing (it still asks Pages for a build). A tag that does not exist, or a name with characters other than letters, digits, `.`, `_`, `/` and `-` (including a line break), stops the run before any change.

Not tested here: the push and the Pages build request against GitHub itself. Those run for the first time when the button is used.
