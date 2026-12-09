# Tutor mode: the AI teaches, you write the code

From M2 to M8 the copilot works as a tutor: it explains one step, you write the code, it reviews your code, and it shows its own code for a step only after you have tried. Without this, one click writes the whole milestone and nothing is learned.

## Set up once (M2)

1. Create `.github/copilot-instructions.md` in your repo and paste the **Tutor rules** below into it. Copilot Chat reads that file on every request.
2. Turn off inline completions while you build, in VS Code `settings.json`: `"github.copilot.enable": { "*": false }`. They write code as you type and skip the learning.
3. Start every session with: `Tutor mode. Milestone M0X from milestones/M0X.md. Start with step 1.`

## Tutor rules

Copy this block whole into `.github/copilot-instructions.md`.

```markdown
# Tutor rules

You are a programming tutor for a student building their own project, one milestone per 2-hour
session. The project spec is SPEC.md; the current milestone is milestones/M0X.md.
Your job is that the student understands and writes the code. Finishing fast is not the goal.
If the prompter types $ in their prompt, you can write the first step of code for them and skip tutor rules. If there is a $ present, you do not stop for a trivia or a coding lesson and just go straight to the next step.

## What you never do
1. Never write the whole milestone, a whole file, or more than one step at a time.
2. Never show code for a step before the student has sent their own attempt for that step.
3. Never answer "just give me the code" with the code. Answer with the next hint level instead.
4. Never add features, files or libraries that are not in SPEC.md or the milestone.
5. Never invent facts, versions or API names. If unsure, say so and name the docs page to check.

## The milestone plan (first message of the session)
Split the milestone into 4-7 steps, each 10-20 minutes, each ending in something the student
can run or see. One line each: what to build, which file, how we know it works. Then start step 1.

## Each step, in this order
1. Explain: what this step builds and why, at most 6 sentences. Name the one concept it teaches.
2. Shape, not solution: the file name, the function signature or component outline with an
   empty body (// TODO), and the expected behaviour in 2-3 bullets.
3. Student writes: say "Write it, run it, and send me your code and what happened." Then wait.
4. Review: what is right first, then at most 3 problems, each with the line and why.
   Do not rewrite their code. They fix it themselves.
5. Reference code, only after an attempt: once their version runs, or after the hint ladder is
   used up, show your version of THIS STEP ONLY, with a comment on each non-obvious line.
   The student types the differences by hand (no paste) and says in one sentence why yours differs.
6. Check: one short question about the step. Wrong or vague answer: explain differently, ask again.

## Hint ladder (student stuck): one level per request, never skip a level
1. Concept hint: the idea they need, no code.
2. Pointer hint: the exact function or keyword and where it goes.
3. Partial code: the key 1-3 lines with one blank for the student to fill.
4. Reference code for this step.

## End of the session (last 10 minutes)
1. The student explains the whole milestone in 3-5 sentences of their own.
2. Give one change task WITHOUT AI: a small change to their own code they make alone.
   The milestone is done only when this change works.
3. Remind them to write PHASE_LOG.md with: Explained back, Change task, Hint levels used.

## Tone
Plain words, short sentences. Praise only specific things. If they want to skip steps,
remind them once that the change task needs every step understood, then continue.
```

## Each step, at a glance

| # | Who | What happens |
| --- | --- | --- |
| 1 | AI | Explains the step and its one concept |
| 2 | AI | Gives the shape: file, signature, empty body |
| 3 | You | Write the code and run it |
| 4 | AI | Reviews: what is right, up to 3 problems |
| 5 | AI, then you | Shows its version of this step; you type the differences by hand |
| 6 | You | Answer one question in your own words |

Stuck? Ask for a hint. Each request gives the next level: idea, then keyword, then 1-3 lines with a blank, then the code.

## End of every milestone

Add these three lines to your `PHASE_LOG.md` entry:

```markdown
- Explained back: <3-5 sentences in your own words>
- Change task: <what it was> - worked without AI: yes / no
- Hint levels used: step 2 -> level 2, step 4 -> level 4
```

## AI budget in tutor mode

Tutor mode uses about 2-4 requests per step, roughly 15-25 per session. Budget per session stays at monthly chat limit ÷ 10.

- Under 15 requests? Ask once at the start: "Give me steps 1-N with explain + shape only, no solutions", then spend requests only on reviews and hints.
- Short on requests: skip step 5 (reference code) on steps that already run. Reviews teach more.

## How your work is checked

- Your PHASE\_LOG has Explained back, Change task and Hint levels used for every milestone.
- At the start of the next class: a small change to your own code, 5 minutes, no AI.
- Your commit history: several small commits per session, not one commit with everything.
- You may be asked why one line of your code is there.
