---
title: "The App That Won't Tell You the Answer"
date: "2027-01-04"
tags: ["Operations", "Padel", "AI"]
excerpt: "We built a stock counting app for our padel clubs. The most useful thing it does is keep quiet about what it already knows."
published: true
---

Here's a small experiment. Ask someone to count the cans in a fridge. Then ask someone else to count the same fridge, but first tell them, "There should be 24."

The second person will be faster. They'll also be less useful to you.

Once you've heard 24, you aren't really counting anymore. You're checking. If you land on 23, you assume you missed one, so you look again until you find it, or you write 24 and move on. Nobody is being dishonest. That's just what a number does once it gets into your head.

I've been thinking about this because of a stock counting app we built for PROSMASH, our padel clubs in Makati and Alabang.

## What the screen leaves out

A padel club is also a small shop. There are rackets, balls, grips, shirts, drinks, and snacks. All of it has to be counted, and the count has to be compared with what the point of sale system thinks is there.

The easy version of this app is obvious. Load the expected number for every item, show it next to an empty box, and let staff confirm it. It would look great in a demo. Tap, tap, tap, done.

We left the expected number off.

If you're counting, you see the item and a place to type what's on the shelf. That's it. The app won't tell you what it was hoping for. The comparison only shows up later, on a separate review screen, where a manager sees what was counted next to what was expected.

So the software has the answer, and it makes a point of not saying it to the one person who's about to answer.

## A count is only worth something if it can disagree

Why bother counting at all, if the system already has a number?

Because the system's number is a story. It says we received this many, sold that many, so this many should be left. It's usually a good story. But it can't know about the can that got dropped, the box that went to the other branch, or the shirt that was scanned as the wrong size.

The person standing at the shelf is the only part of the whole setup that touches the real world. Their number matters because it comes from somewhere else. If we show them our guess first, we've taken the one independent source we have and turned it into an echo.

Then every report matches, everyone feels good, and nobody has learned anything.

## Making the honest answer the easy one

Hiding a number is simple. The harder part is that counting is boring, and bored people take shortcuts. You can't fix that with a policy. You have to make the real count less painful than the fake one.

Most of the work went there. The first version went up, and that same day we changed how it was organized. We split the count into smaller sections. Food and drinks went together. Everything else got grouped by brand, because that's a simple way to find things in a pro shop. Fast-moving items can be marked so they come up first. Long lists are broken into pages of 20, so there's always an end in sight.

There's one more detail I like. An item that was skipped says "Skipped." It doesn't quietly turn into a zero. Zero means "I looked, and there are none." Skipped means "I didn't look." Those are very different facts, and a lot of spreadsheets treat them as the same thing.

When a count doesn't match, the app doesn't accuse anyone. It puts the item on a list of exceptions for someone to look into. Writing stock off takes a reason and a second person's approval.

## This is really about AI

There's no AI in that counting screen. But it's the best way I know to explain something that worries me about how AI is getting added to everyday work.

The usual pattern is that the machine fills in the answer and a person approves it. We call that "human in the loop," and it sounds responsible. But look at what the person is actually doing. They've been handed a 24 and asked if it's 24.

Do that two hundred times a day and you don't have a human in the loop. You have a human next to the loop, pressing a button.

I'm not against the machine going first. For plenty of work it's the right call, and it saves people real hours. But it's worth asking one question before you design it that way: do I need this person's approval, or do I need what they know?

If it's approval, go ahead and fill in the answer. If you need what they know, ask them first and show them the machine's guess after. When the two disagree, pay attention. That's the moment the whole setup pays for itself.

## Try it this week

You don't need software for this. Pick one thing in your business that someone confirms every day. A cash drawer, a delivery, a booking list. For one week, don't give them the expected number. Ask them to write down what they see, then compare.

Maybe everything matches, and now you have a good reason to trust it. Maybe something doesn't, and you've found a problem that had been getting a check mark every day.

Either way, you asked a person to look, and you meant it.
