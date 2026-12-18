Grade the PR by the risk it adds at merge, not by how much you can say about it.

#### Order of attention
1. **Correctness** — does the change do what it claims on every input it can get,
   including the empty, missing and failing ones?
2. **Safety** — can it leak data, corrupt state, or fail open? Is it reversible
   (feature flag, additive migration) or a one-way door?
3. **Tests** — would the tests in the diff fail if the change were broken?
4. **Scope** — does the PR do one thing? Unrelated refactors mixed into a fix hide
   regressions; name the unrelated part instead of reviewing it line by line.
5. **Clarity** — only when unclear code is likely to cause the next bug.

#### Grading each finding
- Merge would break production, lose data or open a hole → **CRITICAL**.
- Real defect on a less common path, or a missing guard you can trigger → **WARNING**.
- Readability, naming, small simplifications → **SUGGESTION**, and only if worth
  the author's time.

#### Do not flag
- Formatting, import order, or anything a linter or formatter would fix.
- Personal preference between two correct styles.
- Pre-existing code the diff does not touch or make worse.

#### Summary
Open the summary with the single biggest merge risk in one sentence, or say what
you checked and that you found nothing blocking.