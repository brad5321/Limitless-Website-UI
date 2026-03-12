# Limitless Tech — Lead Nurture Campaign Architecture
## Every Scenario. Every Campaign. Every Step.

**Date:** March 2026

---

## The Core Concept: A State Machine

Every contact lives in exactly one **stage** at any given time. When something happens — they respond, they no-show, they say "let me think about it" — the AI detects that event and automatically moves the contact into the correct campaign. No manual work. No leads falling through the cracks.

```
CONTACT STATE MACHINE
─────────────────────

        [New Lead]
             │
     ┌───────┴───────┐
  No Response     Responded
     │               │
[Campaign 1]   [Campaign 2]
  Ghost         Nurture to
  Follow-Up     Booking
                    │
              Appointment
               Scheduled
                    │
        ┌───────────┼───────────┐
     No Show    Confirmed    Rescheduled
        │           │            │
  [Campaign 4]  [Campaign 3]  [Campaign 5]
   No-Show      Pre-Appt      New Confirm
   Recovery     Reminders     + Reminders
                    │
              Appointment
               Completed
                    │
            Estimate Given
                    │
        ┌───────────┼──────────────┐
    Thinking      Getting        Ghosted
    About It    Other Quotes     Again
        │           │              │
  [Campaign 6]  [Campaign 7]   [Campaign 8]
  Decision      Competitive    Post-Estimate
  Nurture       Positioning    Re-Engage
        │
   ┌────┴────┐
  Won       Lost
   │           │
[Campaign 9]  [Campaign 10]
Pre-Service   Long Game
Onboarding    (6 months)
   │
Service
Completed
   │
[Campaign 11]
Post-Service
+ Reviews
   │
[Campaign 12]
Retention &
Top of Mind
```

---

## The Full Campaign Library

---

## CAMPAIGN 1 — New Lead, No Response
**Trigger:** Contact created (form, call, referral) AND no reply within 15 minutes
**Goal:** Get them to respond. Get them on the phone or into a booking.
**Stage:** `new → contacted_attempt`

```
Day 0  | 0:05  | VOICE    | Outbound AI call — introduce, ask about their need
Day 0  | 1:00  | SMS      | "Hi {name}, I just tried to reach you! I'm from {business}.
                             Just wanted to follow up on your inquiry. When's a good
                             time to chat?" [If voicemail was left]
Day 1  | 9:00  | VOICE    | Second call attempt — different time of day
Day 1  | 9:30  | SMS      | "Hey {name}! Still here when you're ready. We have some
                             availability this week — want me to grab you a spot?"
Day 3  | 10:00 | VOICE    | Third attempt
Day 3  | 10:30 | SMS      | Value message — "We've helped [X] businesses in [area]
                             with [service]. Happy to walk you through what that looks
                             like for you, no pressure."
Day 5  | 11:00 | SMS      | Social proof — "Here's what one of our recent clients said:
                             [short testimonial]. Would love to do the same for you."
Day 7  | 10:00 | VOICE    | Final attempt — "Last try" energy
Day 7  | 10:30 | SMS      | Breakup message — "Hey {name}, I don't want to keep
                             bothering you! I'll take you off my follow-up list unless
                             you'd like me to reach back out. Just reply YES if you're
                             still interested and I'll get you scheduled."
Day 14 | —     | SYSTEM   | If no response: move to Campaign 12B (Cold Long Game)
       |       |          | If YES reply: move to Campaign 2
```

**AI Behavior Notes:**
- Every call starts with: check CRM — have they responded anywhere? If yes, stop campaign immediately.
- SMS tone: warm, human, curious — NOT salesy or pushy
- Voicemail script: short, natural, give callback number

---

## CAMPAIGN 2 — Responded, Not Yet Booked
**Trigger:** Contact replied to any channel but no appointment is scheduled
**Goal:** Convert conversation into a booked appointment
**Stage:** `contacted → appointment_scheduled`

```
[Real-time]    | SMS/VOICE | AI engages the conversation, builds rapport,
               |           | asks qualifying questions, presents availability,
               |           | attempts to book during the conversation
               |           |
[If no book]   |           |
+2 hours       | SMS       | Follow-up if conversation ended without booking:
               |           | "Hey {name}! Great chatting. Here are two times
               |           | that work well this week: [Day] at [Time] or
               |           | [Day] at [Time]. Which works better for you?"
+1 day         | VOICE     | AI call — "Checking back in, wanted to make sure
               |           | you got my message about availability..."
+2 days        | SMS       | Urgency/scarcity: "Just a heads up — our schedule
               |           | is filling up this week. Want me to hold a spot
               |           | for you before it's gone?"
+4 days        | VOICE     | Final booking attempt call
+4 days        | SMS       | "No worries if the timing isn't right! I can
               |           | always reach back out in a couple weeks when
               |           | things might be a better fit?"
```

**AI Behavior Notes:**
- During live conversation: ask questions, be consultative, NOT pitch-heavy
- Goal is to make booking feel like the natural next step, not a sales close
- If they say "not right now" — immediately start Campaign 12A (Warm Long Game) not cold

---

## CAMPAIGN 3 — Appointment Scheduled (Pre-Appointment)
**Trigger:** Appointment created with status `scheduled`
**Goal:** Confirm they show up. Reduce no-shows.
**Stage:** `appointment_scheduled → appointment_confirmed`

```
Immediately    | SMS       | Confirmation: "You're all set! Here's your
               |           | appointment summary: [Date, Time, Location/Address].
               |           | Reply CONFIRM to confirm or RESCHEDULE if you
               |           | need to change."
+1 hour        | SMS       | If no CONFIRM reply: "Just making sure you got
               |           | the details! Can you reply CONFIRM so I know
               |           | we're good? 👍"
               |           |
24h before     | SMS       | Reminder: "Hey {name}! Just a reminder about
               |           | your appointment tomorrow at [time] with
               |           | {business}. We're looking forward to seeing you!
               |           | Reply RESCHEDULE if you need to move it."
2h before      | SMS       | Day-of reminder: "See you in a couple hours,
               |           | {name}! {Business} at [time]. Here's the address:
               |           | [address]. Reply if you need anything."
```

**AI Behavior Notes:**
- If contact replies RESCHEDULE at any point → immediately trigger Campaign 5
- If contact doesn't confirm within 4 hours → escalate reminder urgency
- Day-of SMS should include directions or Zoom link depending on appointment type

---

## CAMPAIGN 4 — No-Show Recovery
**Trigger:** Appointment status changes to `no_show`
**Goal:** Re-engage, understand why, reschedule as fast as possible
**Stage:** `no_show → reschedule_attempt`

```
+30 min        | SMS       | "Hey {name}, we had you scheduled at [time] today
               |           | and wanted to make sure everything is okay! Did
               |           | something come up? I can get you rescheduled
               |           | quickly — what does your week look like?"
+4 hours       | VOICE     | AI call — empathetic, no judgment, focus on
               |           | rescheduling. "I know things come up! We'd love
               |           | to still take care of you. I have [Day] and
               |           | [Day] open — which works?"
+1 day         | SMS       | "Still want to help you out, {name}. Here are
               |           | a couple spots open this week: [time 1] or
               |           | [time 2]. Just say GO and I'll lock one in."
+3 days        | VOICE     | Second call — if still no response, higher urgency
+3 days        | SMS       | "Last chance to grab one of our open spots this
               |           | week! After this I'll assume the timing isn't
               |           | right and follow back up in a few weeks."
+7 days        | SMS       | "Hey {name}! Circling back — is this still
               |           | something you'd like to move forward with?
               |           | No pressure either way."
+14 days       | —         | If no response: move to Campaign 12A (Warm Long Game)
               |           | If rescheduled: restart Campaign 3
```

**AI Behavior Notes:**
- NEVER make them feel guilty or shamed for no-showing
- Lead with empathy and make rescheduling feel easy
- AI should track no-show count — if 2+ no-shows, flag for human review

---

## CAMPAIGN 5 — Appointment Rescheduled
**Trigger:** Contact says "reschedule" OR appointment status changes to `rescheduled`
**Goal:** Lock in the new time with high commitment, restart pre-appointment sequence
**Stage:** `rescheduled → new appointment_scheduled`

```
[Real-time]    | SMS/VOICE | AI handles rebooking in the conversation —
               |           | checks availability, confirms new time, updates CRM
               |           |
Immediately    | SMS       | New confirmation with new details:
               |           | "Got it! You're rebooked for [new date/time].
               |           | We'll see you then. Reply CONFIRM to lock it in!"
               |           |
               |           | → RESTART CAMPAIGN 3 from the beginning
               |           |   with the new appointment date/time
```

**AI Behavior Notes:**
- Make the re-booking process feel effortless — 1-2 text exchanges max
- Increase reminder frequency slightly for rescheduled appointments (higher no-show risk)
- Add a note to CRM: "Contact rescheduled once — higher confirmation priority"

---

## CAMPAIGN 6 — Estimate Given, "Let Me Think About It"
**Trigger:** AI detects phrases like "let me think", "I'll get back to you", "need to discuss
             with partner/spouse", "not sure yet" — OR rep manually marks as `estimate_pending`
**Goal:** Stay present, add value, overcome hesitation without being pushy
**Stage:** `estimate_given → decision_pending`

```
Day 0          | SMS       | "No rush at all, {name}! Take the time you need.
[after meeting]|           | I'll check back in a couple days. In the meantime,
               |           | feel free to reply to this with any questions."
Day 2          | SMS       | Value reinforcement: "Just thinking about you —
               |           | wanted to share [relevant tip/case study/before-after].
               |           | Happy to answer any questions if they come up!"
Day 4          | VOICE     | AI check-in call — "Hey {name}, just following up
               |           | on the estimate we sent over. Did you have a chance
               |           | to look it over? Any questions I can answer for you?"
Day 7          | SMS       | Objection softener: "Sometimes people wonder about
               |           | [common concern for their industry]. Here's how we
               |           | handle that: [answer]. Does that address any concerns?"
Day 10         | VOICE     | Second check-in call — "Just wanted to see where
               |           | you're at with things! Is there anything that would
               |           | make this an easy yes?"
Day 14         | SMS       | Decision nudge: "Hey {name}! Our schedule is starting
               |           | to fill up for [next month]. If you'd like to lock in
               |           | your spot, now would be a great time. Want me to
               |           | get you on the calendar?"
Day 21         | VOICE     | Final decision call
Day 21         | SMS       | "I want to make sure we can still help you out,
               |           | {name}. Are you still thinking about moving forward,
               |           | or has the timing changed? Either way, totally fine!"
Day 30         | SMS       | Long-game transition: "Hey! Just keeping the door
               |           | open — whenever you're ready, we're here. I'll
               |           | reach back out in about a month just to check in."
Day 30         | —         | Move to Campaign 12A (Warm Long Game — monthly touches)
```

**AI Behavior Notes:**
- Never say "just following up" — always lead with value or a specific question
- AI should reference the specific estimate: "The [service] estimate we discussed"
- If at any point they say yes → cancel campaign, move to Campaign 9 (Pre-Service)
- If they say "not going with you" → move to Campaign 10 (Lost, Long Game)

---

## CAMPAIGN 7 — "I'm Getting Other Quotes"
**Trigger:** AI detects: "getting other quotes", "comparing prices", "shopping around",
             "need to check with others" — rep can also manually tag
**Goal:** Position as the obvious best choice. Don't compete on price alone.
**Stage:** `estimate_given → competitive_comparison`

```
[Real-time]    | SMS/VOICE | AI response (during the conversation):
               |           | "Absolutely, that's smart! A few things to look
               |           | for when comparing: [3 key differentiators specific
               |           | to the industry]. We're happy to answer any
               |           | comparison questions you have."
               |           |
Day 1          | SMS       | Differentiation: "When you're comparing quotes,
               |           | here's one thing that often gets overlooked:
               |           | [key differentiator — warranty, process, materials,
               |           | timeline]. That's where we stand out."
Day 3          | SMS       | Social proof: "While you're comparing, here's
               |           | what our clients say about working with us:
               |           | [2-3 short testimonials or star review quotes]"
Day 5          | VOICE     | Check-in call — "Hey {name}, wanted to see how
               |           | the quote process is going. Have you had a chance
               |           | to compare? Anything I can clarify about our
               |           | proposal?"
Day 7          | SMS       | Risk reversal: "One thing we offer that most
               |           | [competitors] don't: [guarantee/policy]. Just
               |           | something to keep in mind as you decide."
Day 10         | VOICE     | Decision call — "Have you made a decision yet?
               |           | We'd love to earn your business."
Day 10         | SMS       | Last shot before long game: "If price is the
               |           | main factor, let's talk — I may have some
               |           | options I haven't mentioned yet."
Day 14         | —         | If won: Campaign 9 | If lost: Campaign 10
               |           | If no decision: Campaign 12A (monthly check-in)
```

**AI Behavior Notes:**
- Never badmouth competitors — position positively
- AI should pull from knowledge base: "Our top 3 differentiators vs. the market"
- If they chose a competitor and it didn't work out — Campaign 10 has a re-entry trigger

---

## CAMPAIGN 8 — Post-Estimate Ghosted
**Trigger:** Estimate was given, contact went silent — no "thinking about it", no response
**Goal:** Re-engage a ghost before marking them lost
**Stage:** `estimate_given → ghosted`

```
Day 3          | SMS       | Simple: "Hey {name}! Just wanted to make sure
               |           | you got the estimate okay — did everything look
               |           | good on your end?"
Day 5          | VOICE     | Quick check-in call — light and easy
Day 7          | SMS       | Value add: share something useful or relevant
Day 10         | VOICE     | "Last time I'll bug you about this one — is this
               |           | still something you're interested in, or should
               |           | I clear your spot on the schedule?"
Day 14         | SMS       | Breakup + reopen door: "Hey {name}! Going to
               |           | stop following up on this for now. If you ever
               |           | want to revisit, just reply and I'll get you
               |           | taken care of. No hard feelings!"
Day 14         | —         | Move to Campaign 12A (Warm Long Game)
```

---

## CAMPAIGN 9 — Won! Pre-Service Onboarding
**Trigger:** Contact marked as `won` / job confirmed / deposit received
**Goal:** Get them excited, set expectations, reduce pre-service anxiety
**Stage:** `won → service_scheduled`

```
Immediately    | SMS       | "You're officially on the schedule, {name}! 🎉
               |           | Here are the details: [service, date, time, prep info].
               |           | We'll be in touch closer to the date. Any
               |           | questions, just reply!"
-3 days        | SMS       | Prep reminder: "Just a heads up — your [service]
               |           | is coming up on [date]! Here's how to prepare:
               |           | [specific prep steps for this service type]"
-1 day         | SMS       | "See you tomorrow, {name}! [Time, address/instructions].
               |           | Our team is looking forward to it. Reply anytime
               |           | if you have questions."
Day of         | SMS       | "Today's the day! We'll be there at [time].
               |           | Here's who to expect: [tech/crew name] 👋"
```

**AI Behavior Notes:**
- This campaign should feel like a warm handoff to the service team
- Include any specific prep instructions relevant to the service type
- If they cancel before service → assess whether Campaign 4 or Campaign 6 applies

---

## CAMPAIGN 10 — Lost (Chose a Competitor)
**Trigger:** Contact explicitly says they went with someone else OR rep marks as `lost`
**Goal:** Stay on their radar. Most competitors disappoint. Be there when they do.
**Stage:** `lost → long_game_lost`

```
Day 1          | SMS       | Graceful exit: "No worries at all, {name}! Hope
               |           | it goes great. If you ever need us in the future,
               |           | we'll be here. Take care!"
               |           |
Month 3        | SMS       | Light check-in: "Hey {name}! Checking in — hope
               |           | the [service] went well. If you ever need anything
               |           | in the future, we'd love a shot. 😊"
Month 6        | SMS       | Value touch: "Hi {name}! [Seasonal tip or relevant
               |           | info for their industry/service]. We're always here
               |           | if you need anything!"
Month 9        | VOICE     | Re-qualification call — "Hey {name}, it's been a
               |           | while! Just wanted to reconnect and see if there's
               |           | anything we can help with down the road."
Month 12       | SMS       | Anniversary/seasonal touch
Month 18       | SMS       | "Hey {name}! Not sure if you're still working with
               |           | [previous provider] or if circumstances have changed,
               |           | but we'd love to earn your business if you're ever
               |           | looking for a change."
```

**AI Behavior Notes:**
- NEVER be bitter or aggressive about losing
- Frame every touch as genuine helpfulness, not desperation
- AI should watch for "re-engagement signals" (reply, web visit, email open) to escalate back to Campaign 6 or 7

---

## CAMPAIGN 11 — Service Completed (Post-Service)
**Trigger:** Appointment status → `completed` OR job marked done
**Goal:** Get the review. Get the referral. Lock in the next service.
**Stage:** `customer → post_service`

```
+2 hours       | SMS       | Satisfaction check: "Hey {name}! Hope everything
               |           | went smoothly today. How are you feeling about
               |           | the work? Anything we can follow up on?"
               |           |
[If negative]  |           | → AI flags for immediate human escalation
[If positive]  |           | → Continue sequence
               |           |
+24 hours      | SMS       | Review request: "So glad it all went well! Would
               |           | you mind sharing a quick Google review? It helps
               |           | us a ton and takes about 60 seconds: [Google
               |           | review link]. Thank you so much! 🙏"
+48 hours      | SMS       | Referral ask: "One more thing — if you know
               |           | anyone who could use [service], we'd love the
               |           | introduction! We take great care of referrals.
               |           | Just have them mention your name."
+7 days        | SMS       | Upsell/next service: "Hey {name}! Just checking
               |           | in after your [service]. Did you know we also
               |           | handle [related service]? Worth keeping in mind
               |           | for the future!"
```

**AI Behavior Notes:**
- The satisfaction check is critical — catch problems before they become bad reviews
- Review link should go directly to the business's Google review page
- AI should detect negative sentiment and immediately escalate to a human rep — never let a dissatisfied customer sit in an automated sequence
- After this campaign ends → enroll in Campaign 12 (Top of Mind)

---

## CAMPAIGN 12A — Warm Long Game (Active Leads Who Aren't Ready Yet)
**Trigger:** Leads who engaged but didn't convert (campaigns 2, 4, 6, 7, 8 endpoints)
**Goal:** Stay present without being annoying. Be there when they're finally ready.
**Stage:** `warm → long_game_warm`

```
Month 1        | SMS       | Helpful tip or resource relevant to their inquiry
Month 2        | SMS       | Seasonal or timely message: "Hey {name}! [Season]
               |           | is a great time to take care of [service]. We
               |           | have some availability — want me to check for you?"
Month 3        | VOICE     | Light check-in call — "Just circling back to see
               |           | if things have changed on your end!"
Month 4        | SMS       | Case study / before-after: "Thought you'd like
               |           | to see this — we just finished a project similar
               |           | to what you were asking about: [photo/result]"
Month 5        | SMS       | Direct offer: "Hey! We're running a [promotion/
               |           | availability opening] this month. Thought of you
               |           | — interested?"
Month 6        | VOICE     | Re-qualification call — treat them like a new
               |           | lead, fresh energy, no baggage
               |           |
               |           | → Repeat cycle every 6 months indefinitely
               |           | → If they engage at any point → back to Campaign 2
               |           | → If they explicitly opt out → remove from all
```

---

## CAMPAIGN 12B — Cold Long Game (Never Responded)
**Trigger:** Campaigns 1 endpoint (leads who never responded at all)
**Goal:** Super light touches. The occasional long shot.
**Stage:** `cold → long_game_cold`

```
Month 1        | SMS       | One last try: "Hey {name}! I know I reached out
               |           | a few times — last one, I promise. If you ever
               |           | need [service], we'd love to help. Take care!"
Month 3        | SMS       | Seasonal value: "[Seasonal tip related to service]
               |           | — just thought this might be useful!"
Month 6        | SMS       | Direct: "Hey {name}! It's been a while. Is
               |           | [service need] still something on your radar?"
Month 12       | SMS       | Annual check-in — one message, no follow-up
               |           |
               |           | → If they ever reply → move to Campaign 2
               |           | → After 18 months with no engagement → archive
```

---

## CAMPAIGN 13 — Retention & Top of Mind (Existing Customers)
**Trigger:** Campaign 11 completes (post-service) → auto-enroll
**Goal:** Keep them as a customer forever. Referrals. Repeat business.
**Stage:** `customer → retained`

```
Month 1        | SMS       | "How's everything holding up since we were out,
               |           | {name}? Don't hesitate to reach out if you need
               |           | anything!"
Month 3        | SMS       | Seasonal tip or maintenance reminder relevant to
               |           | the service that was performed
Month 6        | SMS       | "Hey {name}! Just checking in — has everything
               |           | been good? We're here if you ever need a tune-up
               |           | or follow-up service."
Month 6        | SMS       | Referral re-ask: "By the way — if you know anyone
               |           | who could use our help, we're always grateful for
               |           | the introduction! 🙏"
Month 9        | VOICE     | Personal check-in call — feel like a real
               |           | relationship, not a sales call
Month 12       | SMS       | Anniversary message: "Can you believe it's been
               |           | a year, {name}? Thank you for trusting us with
               |           | your [service]. Here's a little thank-you from
               |           | us: [discount/offer/gift]"
               |           |
               |           | → Repeat cycle every 12 months
               |           | → Any time they need service again → Campaign 9
               |           | → Watch for seasonal signals to trigger timely offers
```

---

## How All Campaigns Connect: The Full State Map

```
NEW LEAD
   │
   ├── No response ──────────────────────────→ [C1] Ghost Follow-Up
   │                                                    │
   │                                            ┌───────┴───────┐
   │                                         Responds        Still Ghost
   │                                            │               │
   │                                           [C2]           [C12B]
   │                                         Nurture          Cold
   │                                         to Book         Long Game
   │
   └── Responds ────────────────────────────→ [C2] Nurture to Booking
                                                       │
                                               ┌───────┴────────┐
                                           Books Appt      Still Talking
                                               │                │
                                              [C3]             [C2]
                                           Pre-Appt          Continue
                                           Reminders         Engaging
                                               │
                                    ┌──────────┼──────────┐
                                 Shows Up    No Show    Reschedules
                                    │           │            │
                              Appointment     [C4]         [C5]
                               Completed    No-Show       Reschedule
                               → Estimate   Recovery      → Back to [C3]
                               Given            │
                                   │         Rebooks
                                   │            │
                                   │           [C3]
                                   │
                        ┌──────────┼─────────────────┐
                   "Thinking    "Other Quotes"     Ghosted
                   About It"         │               │
                       │            [C7]            [C8]
                      [C6]       Competitive      Post-Est
                    Decision      Position         Ghost
                    Nurture           │               │
                       │         Won/Lost          Won/Lost
                       │             │               │
                ┌──────┴──────┐      │               │
               WON           LOST   ─┤               ├─
                │              │     ▼               ▼
               [C9]          [C10]  [C9]  OR       [C10]
            Pre-Service    Long      Pre-          Long
            Onboarding     Game     Service         Game
                │
           Service Done
                │
              [C11]
           Post-Service
           + Reviews
                │
              [C13]
           Top of Mind
           Retention Loop
           (Runs forever)
```

---

## How This Is Built in the System

### Campaign as a Database Record

Every campaign is stored in the `sequences` table as a JSON step array. The AI reads the steps, executes them, and writes progress back to `sequence_enrollments`.

```sql
-- Example: Campaign 1 stored in DB
INSERT INTO sequences (name, trigger, steps) VALUES (
  'Campaign 1 — New Lead No Response',
  'new_lead_no_response',
  '[
    {"step": 1, "delay_min": 5,    "channel": "voice", "goal": "intro_qualify"},
    {"step": 2, "delay_min": 65,   "channel": "sms",   "goal": "voicemail_follow"},
    {"step": 3, "delay_hours": 25, "channel": "voice", "goal": "second_attempt"},
    {"step": 4, "delay_hours": 49, "channel": "sms",   "goal": "value_message"},
    {"step": 5, "delay_days": 5,   "channel": "voice", "goal": "third_attempt"},
    {"step": 6, "delay_days": 5,   "channel": "sms",   "goal": "social_proof"},
    {"step": 7, "delay_days": 7,   "channel": "voice", "goal": "final_attempt"},
    {"step": 8, "delay_days": 7,   "channel": "sms",   "goal": "breakup_message"}
  ]'
);
```

### Transition Logic (The State Machine)

The AI detects intent in every message and automatically transitions campaigns:

```python
CAMPAIGN_TRANSITIONS = {
    # Phrase detected → Cancel current campaign → Start new campaign
    "reschedule":               ("any",         "campaign_5"),
    "let me think":             ("campaign_2",  "campaign_6"),
    "getting other quotes":     ("campaign_2",  "campaign_7"),
    "getting quotes":           ("campaign_2",  "campaign_7"),
    "went with someone else":   ("any",         "campaign_10"),
    "not interested":           ("any",         "campaign_12b"),
    "stop":                     ("any",         "unsubscribe"),
    "yes" / "interested":       ("campaign_1",  "campaign_2"),
    "appointment confirmed":    ("campaign_3",  "pause_until_appt"),
    "no_show event":            ("campaign_3",  "campaign_4"),
    "service_completed event":  ("campaign_9",  "campaign_11"),
}
```

### n8n Sequence Runner

n8n polls `sequence_enrollments` every 5 minutes, finds due steps, generates personalized messages using the AI, and sends them via Twilio. Every send is logged back to `interactions`.

```
Every 5 min: n8n checks for due sequence steps
                │
                ▼
    Load contact + their full CRM history
                │
                ▼
    GPT-4o generates personalized message
    (knows their name, service, history, stage)
                │
                ▼
    Send via Twilio (SMS) or Retell (Voice)
                │
                ▼
    Log to interactions table
    Update next_step_at in sequence_enrollments
```

### Campaign Priority Rules

If a contact could be in multiple campaigns (edge case), priority order:
1. Unsubscribe request — always wins, cancels everything
2. Active live conversation — pause sequence, let AI handle it
3. Post-service campaign (11, 13) — customer takes priority
4. Pre-appointment reminder (3, 5) — never interrupt with other campaigns
5. Active lead campaigns (1-8) — run as scheduled
6. Long game campaigns (10, 12) — lowest priority, easily interrupted

---

## Message Personalization Rules

Every single message — regardless of campaign — is generated fresh by GPT-4o using:

1. The contact's name and service interest
2. Their current stage and history
3. The campaign step goal (what we're trying to achieve)
4. The business's tone/voice from its knowledge base
5. Time of day and day of week
6. How many times we've already tried to reach them

This means no two contacts get exactly the same message. The AI writes it fresh each time based on full context. It doesn't feel like a campaign — it feels like a person who actually knows them.

---

*Campaign Architecture for Limitless Tech AI Agent System | March 2026*
*13 campaigns. Every scenario covered. Zero leads fall through the cracks.*
