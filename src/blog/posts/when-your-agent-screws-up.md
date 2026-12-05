---
title: When your AI agent screws up, the model is the last suspect
date: 2026-12-04
summary: Every big mistake my agents have made traced back to something underneath them. Usually my instructions. Sometimes the tools. Rarely the model.
---

Every big mistake my AI agents have made traces back to something I did.

I asked my scheduling agent to keep my week clear. "No meetings this week," I told it.

It took that literally. It found a meeting I already had on the calendar and moved it to next week.

Technically, it did exactly what I said.

My first reaction: this thing is dumb.

But it isn't thinking like me. It's following rules. And the rule I gave it was wrong.

## Check your instructions first

When an agent does something weird, I now ask one question before anything else: where was I ambiguous?

Almost every time, I can find it.

In my head, "no meetings" meant "don't book new ones." That part never made it out of my head.

Another one. I had AI help me revise a document, then asked it to draft a follow-up based on it. Same chat. It wrote the follow-up from the OLD version.

From its point of view, both versions were sitting right there in the conversation, and nobody said which one counted. I never told it the order of operations.

So now I'm literal to the point of feeling silly. What's done. What's current. What I mean by the words I take for granted.

## Then check the tool

But sometimes you fix the instructions and it still keeps happening.

I had an agent drafting emails for me. I'd ask for an edit, and the new draft would show up as a reply to the old one I'd just deleted.

So I did what you'd expect. I added a lesson. Then another. The lessons file for that agent started to read like a frustrated diary.

It kept happening.

Turns out? The agent wasn't the problem. The tool it used to save drafts was out of date, and it was rebuilding every edited draft the wrong way underneath. No instruction in the world was going to fix that.

The fix was in the plumbing. Have the tool read the draft before changing it, carry the original email details forward, and fail loudly if anything about the thread changed. Then upgrade the tool.

Problem gone. Not one new prompt rule.

I've seen smaller versions of this too. What looked like the AI ignoring my formatting was actually one line of code matching the wrong characters in the raw data.

## The order I check things now

1. My instructions. Where was I ambiguous?
2. The context. Did it have the right version and the right facts?
3. The tools. Is the thing underneath doing what I think it's doing?
4. Only then, the model.

The model is the last suspect, not the first.

The lesson: if an agent keeps making the same mistake after you've corrected it, stop correcting. Go look underneath.

Put another way, more prompt rules can't fix a broken pipe.

What's the strangest thing an AI has taken literally for you?
