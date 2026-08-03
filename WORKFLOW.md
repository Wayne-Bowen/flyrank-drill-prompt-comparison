Correctness

Round 1's vague prompt initially got pushback from the AI asking for more details before it would build anything — I gave it a minimal, still-vague answer to preserve the "one lazy prompt" spirit of the round. The resulting form technically validated (blocked empty submissions, checked for basic email format), but the error messages and field wording were generic, not the exact copy I'd have chosen ("Name is required" phrasing, error placement, etc. were the AI's own invention). Round 1 also produced no tests at all. Round 2, built from a precise prompt specifying exact error strings, field structure, and success/failure behavior, matched my intended spec exactly and included a working test suite covering empty-name, invalid-email, password-mismatch, and successful-submission cases.

Accessibility

Both versions used proper <label> elements tied to their inputs rather than relying on placeholder text alone — this held true even in round 1's unedited output.

Edge Cases

Neither prompt specified whether to remove the default Vite/React scaffold content (counter button, logos, docs links) already in App.jsx. Both rounds left it in place by default. In round 2 I caught this on review and issued a follow-up instruction to strip the boilerplate, leaving only the settings form — a good example of an unstated assumption I didn't catch until I actually looked at the rendered page, not the code.

Review Effort

Round 1 was fast to get code out of — one prompt, immediate output — but the vague error wording meant I'd have needed a second pass to get behavior matching my actual intent. Round 2 took noticeably longer upfront, since writing a precise prompt (exact field list, exact error copy, success/failure behavior, explicit test requirement) required real thought before typing anything. But once submitted, it needed no further fixing — the tests passed, the behavior matched spec on the first pass.

AI Mistake Caught

In round 1, the agent refused to build anything from the vague prompt alone and asked clarifying questions first — a reasonable behavior in general, but it meant "round 1" wasn't a true single-shot baseline until I deliberately gave it another vague, unhelpful answer to keep the round honest. This showed me that "one vague prompt" isn't always a clean, repeatable experiment — the AI's own behavior (asking vs. guessing) is itself a variable worth accounting for.