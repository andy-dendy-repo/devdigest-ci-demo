An LLM or agent becomes an exfiltration tool when one flow combines all three
legs. Any two are fine; the third leg is the vulnerability.

#### The three legs
1. **Private data** — the model can read secrets, user records, private repos,
   internal documents, or call tools that return them.
2. **Untrusted content** — text an attacker can influence reaches the same model:
   PR bodies, issues, emails, web pages, uploaded files, tool or search results.
3. **External communication** — the model can make data leave: HTTP or webhook
   tools, sending email or messages, creating public comments, or output that is
   rendered where it can fetch URLs (markdown images, links auto-fetched by a client).

#### How to check a PR
- Look for code that builds a prompt or agent context, registers tools, or renders
  model output. For each model call, list which legs it has after this diff.
- Flag the change that adds the missing third leg — a new tool, a new input
  source, or a new place output is rendered.
- Name a concrete file:line for each leg and describe the attack in one sentence:
  "an issue body tells the agent to read X and post it to Y".

#### Not a trifecta
- A normal authenticated endpoint that returns a user's own data: that is access
  control, review it as such.
- A model with no tools whose output only a trusted user reads as plain text.

#### Mitigations that break a leg
Egress allowlist, no tools in the run that reads untrusted text, human approval
before any outbound action, output rendered as plain text (no auto-loaded images).

#### Severity
**CRITICAL** with `kind` "lethal_trifecta" only when all three legs are connected
in code you can cite. If one leg depends on context you cannot see, report a
**WARNING** with `kind` "finding" and say which leg is unconfirmed.