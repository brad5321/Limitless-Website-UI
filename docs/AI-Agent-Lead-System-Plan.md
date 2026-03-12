# Limitless Tech — AI Lead Follow-Up, Nurturing & Customer Support Agent
## Comprehensive Build Plan

**Date:** March 2026
**Status:** Research & Planning Phase

---

## 1. Two Service Offerings, One AI Engine

The AI system is built once and sold two ways:

### Option A — "AI Brain as a Service" (Standalone)
For clients who already have a CRM (GHL, HubSpot, Salesforce, or any custom system). The AI agent connects to their existing CRM via API and webhooks — reads contact history, writes call transcripts, books appointments, updates lead stages — all through their CRM's API layer. Works with whatever they have. No rebuild required.

### Option B — "CRM + AI Bundle" (Native)
For clients who engage Limitless Tech to build a custom CRM. The AI agent is built directly into the CRM from day one — same database, same tables, zero API overhead. The AI doesn't "integrate" with the CRM, it **is** part of it.

---

### Why Both Options Use the Same Codebase

The AI brain itself — the LangGraph agent, voice pipeline, SMS handler, memory layer, nurture sequences — is identical in both options. The only difference is the **data adapter layer**:

```
┌─────────────────────────────────────────────────────┐
│              AI AGENT CORE (shared)                 │
│  LangGraph + LLM + Memory + Voice + SMS + n8n      │
└──────────────────────┬──────────────────────────────┘
                       │
          ┌────────────┴────────────┐
          ▼                         ▼
┌──────────────────┐     ┌──────────────────────────┐
│  OPTION A        │     │  OPTION B                │
│  CRM Adapter     │     │  Native DB Access        │
│                  │     │                          │
│  • GHL REST API  │     │  • Direct SQL queries    │
│  • HubSpot API   │     │  • Same Postgres DB      │
│  • Salesforce    │     │  • Zero sync lag         │
│  • Any REST CRM  │     │  • Zero API rate limits  │
│  • Webhooks in   │     │  • Full schema control   │
└──────────────────┘     └──────────────────────────┘
```

Build the adapter layer as a clean interface — swap it per client. Same AI brain, different data connector.

---

## 2. Core Philosophy

### Option A — "Works With What You Have"
The AI reads and writes through the client's existing CRM APIs. When it books an appointment, it calls the CRM's booking API. When a call ends, the transcript is posted via API. It feels deeply integrated because the data ends up in the right place — the client just doesn't have to rebuild anything.

### Option B — "The AI Is Native, Not Bolted On"
The custom CRM and the AI share one database, one contact record, one interaction timeline. There is no syncing. When the AI books an appointment, it does a direct `INSERT INTO appointments`. When a rep opens the CRM, the AI's call transcript is already there — no delay, no API failure, no sync job. The AI feels **omniscient** because it literally has zero-latency access to everything in the system.

---

## 2. What the Agent Does

### 2.1 Inbound Voice (AI Receptionist)
- Answers every inbound call to the client's business number
- Greets caller by name if they're a known contact (instant DB lookup by phone number)
- References their full history: "I see you had an appointment with us back in January..."
- Handles FAQs from the client's knowledge base
- Books appointments in real-time during the call
- Collects lead info (name, email, service interest) and writes directly to CRM contacts
- Transfers to human agent on request or when confidence is low
- Sends SMS confirmation after call ends
- Full transcript stored in CRM interaction timeline

### 2.2 Outbound Voice (AI Lead Follow-Up)
- Auto-calls new leads within minutes of form/web submission
- Re-engages cold leads on configurable cadence (3, 7, 14, 30 days)
- Conducts discovery questions, scores the lead based on responses
- Books appointments during the call
- Leaves natural voicemail if unanswered, auto-sends SMS
- Updates lead stage and score in CRM immediately

### 2.3 Inbound SMS (24/7 Text Support)
- Responds to all inbound texts instantly, around the clock
- Knows the full customer history across every previous channel
- Books, reschedules, and cancels appointments via SMS
- Handles objections, pricing questions, and FAQs
- Escalates to a human rep with full context (rep sees the whole thread)

### 2.4 Outbound SMS Nurture Sequences
- Post-lead follow-up sequences (no-response, no-show, cold)
- Post-appointment follow-up and review requests
- Appointment reminders (24h and 2h before)
- All sequences configurable per client in their CRM dashboard

### 2.5 Appointment Booking (Any Channel)
- Checks real-time availability from the CRM's calendar system
- Books during voice call OR SMS thread
- Writes appointment directly to CRM — no sync needed
- Confirmation SMS + email auto-sent
- Reminder sequences triggered automatically

### 2.6 The "All-Knowing" Factor
Every time the AI engages a contact, before it says a single word or sends a single character, it runs a **Customer Briefing Query** against the CRM database:

```
Who is this person?
When did they last contact us, and how?
What did they say? What did we promise them?
Have they booked before? Did they show up?
What's their lead score? What stage are they at?
What objections have they raised?
```

This briefing is injected into the AI's system prompt so it always knows everything. The customer never has to repeat themselves. The AI picks up exactly where the last conversation left off.

---

## 3. System Architecture

```
╔═══════════════════════════════════════════════════════════╗
║              LIMITLESS TECH CUSTOM CRM                   ║
║  (Built per client — the AI lives INSIDE this system)    ║
╚═══════════════════════════════════════════════════════════╝

INBOUND CHANNELS
─────────────────────────────────────────────────────────────
[Phone Call]    [SMS/Text]    [Web Form]    [Live Chat Widget]
     │               │              │               │
     ▼               ▼              ▼               ▼
[Twilio Voice]  [Twilio SMS]  [CRM Form API]  [WebSocket Chat]
     │               │              │               │
     └───────────────┴──────────────┴───────────────┘
                             │
                   ┌─────────▼──────────┐
                   │   AI AGENT GATEWAY  │
                   │   (FastAPI Backend) │
                   │                     │
                   │  • Identify caller  │
                   │  • Route by channel │
                   │  • Load context     │
                   └─────────┬──────────┘
                             │
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
       ┌──────────┐   ┌───────────┐  ┌──────────────┐
       │  VOICE   │   │    SMS    │  │   LEAD       │
       │  AGENT   │   │  AGENT   │  │  QUALIFIER   │
       │(Pipecat/ │   │(LangGraph)│  │  AGENT       │
       │ Retell)  │   │           │  │              │
       └────┬─────┘   └─────┬─────┘  └──────┬───────┘
            │               │                │
            └───────────────┼────────────────┘
                            │
         ╔══════════════════▼════════════════════╗
         ║          CUSTOM CRM DATABASE          ║
         ║         (Shared — No Syncing)         ║
         ║                                       ║
         ║  contacts       interactions          ║
         ║  appointments   conversations         ║
         ║  notes          lead_scores           ║
         ║  sequences      users (reps)          ║
         ║  knowledge_base call_transcripts      ║
         ║  embeddings (pgvector)                ║
         ╚══════════════════╤════════════════════╝
                            │
              ┌─────────────┼─────────────┐
              ▼             ▼             ▼
       ┌──────────┐  ┌───────────┐  ┌──────────┐
       │ Calendar │  │  Mem0     │  │  n8n     │
       │ (built-  │  │  Memory   │  │ Sequence │
       │  in CRM) │  │  Layer    │  │ Triggers │
       └──────────┘  └───────────┘  └──────────┘
```

---

## 4. Custom CRM Database Schema

This schema powers both the CRM UI that human reps use AND the AI agent's memory and context. One source of truth for everything.

### Core Tables

```sql
-- ─────────────────────────────────────────────
-- CONTACTS — The central customer record
-- ─────────────────────────────────────────────
CREATE TABLE contacts (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    -- Identity
    phone         VARCHAR(20) UNIQUE,    -- E.164: +15555551234 (primary lookup key)
    email         VARCHAR(255) UNIQUE,
    first_name    VARCHAR(100),
    last_name     VARCHAR(100),
    company       VARCHAR(255),

    -- Lead Intelligence (AI-maintained)
    lead_score    INTEGER DEFAULT 0,     -- 0-100, updated by AI after each interaction
    lead_stage    VARCHAR(50) DEFAULT 'new',  -- new/warm/hot/customer/cold/lost
    ai_summary    TEXT,                  -- AI-generated profile, updated after each contact
    key_objections TEXT[],               -- extracted by AI: ["price", "timing", "competitor"]

    -- Tracking
    tags          TEXT[],
    source        VARCHAR(100),          -- web_form, phone, referral, social
    assigned_to   UUID REFERENCES users(id),

    -- Preferences (AI learns these)
    preferred_channel VARCHAR(20),       -- voice, sms, email
    preferred_time    VARCHAR(50),       -- "mornings", "afternoons"

    custom_fields JSONB,
    created_at    TIMESTAMPTZ DEFAULT NOW(),
    updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────
-- INTERACTIONS — Every touchpoint, every channel
-- ─────────────────────────────────────────────
CREATE TABLE interactions (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    contact_id      UUID NOT NULL REFERENCES contacts(id),

    channel         VARCHAR(20) NOT NULL,   -- voice, sms, email, chat, note
    direction       VARCHAR(10),            -- inbound, outbound

    -- Content
    body            TEXT,                   -- message text or call transcript
    summary         TEXT,                   -- AI-generated 1-2 sentence summary

    -- AI Analysis (computed on write)
    sentiment       FLOAT,                  -- -1.0 (angry) to 1.0 (positive)
    intent          VARCHAR(100),           -- booking, inquiry, complaint, price_check, etc.
    entities        JSONB,                  -- {"dates": [...], "amounts": [...], "services": [...]}

    -- Call-specific
    duration_sec    INTEGER,
    recording_url   TEXT,

    -- Metadata
    handled_by      VARCHAR(20),            -- 'ai' or user ID of human rep
    external_id     VARCHAR(255),           -- Twilio SID, etc.

    -- Vector embedding for semantic search (pgvector)
    embedding       vector(1536),

    occurred_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Fast lookup indexes
CREATE INDEX ON interactions(contact_id);
CREATE INDEX ON interactions(occurred_at DESC);
CREATE INDEX ON interactions USING hnsw(embedding vector_cosine_ops);

-- ─────────────────────────────────────────────
-- APPOINTMENTS
-- ─────────────────────────────────────────────
CREATE TABLE appointments (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    contact_id      UUID NOT NULL REFERENCES contacts(id),
    assigned_to     UUID REFERENCES users(id),

    title           VARCHAR(255),
    service_type    VARCHAR(100),
    status          VARCHAR(30) DEFAULT 'scheduled',
    -- scheduled / confirmed / completed / cancelled / no_show / rescheduled

    scheduled_at    TIMESTAMPTZ NOT NULL,
    duration_min    INTEGER DEFAULT 60,
    location        TEXT,                   -- address or video link
    notes           TEXT,

    booked_by_ai    BOOLEAN DEFAULT FALSE,
    booked_channel  VARCHAR(20),            -- voice, sms, chat (how it was booked)

    -- Reminders sent
    reminder_24h_sent BOOLEAN DEFAULT FALSE,
    reminder_2h_sent  BOOLEAN DEFAULT FALSE,

    created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────
-- CONVERSATIONS — Thread grouping for SMS/chat
-- ─────────────────────────────────────────────
CREATE TABLE conversations (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    contact_id      UUID NOT NULL REFERENCES contacts(id),
    channel         VARCHAR(20) NOT NULL,
    status          VARCHAR(20) DEFAULT 'open',  -- open / resolved / ai_handled
    ai_thread_id    VARCHAR(255),                -- LangGraph thread ID

    -- LangGraph persisted state (for resuming conversations)
    agent_state     JSONB,

    last_message_at TIMESTAMPTZ,
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────
-- KNOWLEDGE BASE — What the AI knows about the business
-- ─────────────────────────────────────────────
CREATE TABLE knowledge_base (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category    VARCHAR(100),    -- faq, service, pricing, policy, team
    title       VARCHAR(255),
    content     TEXT NOT NULL,
    embedding   vector(1536),    -- for semantic search during calls
    active      BOOLEAN DEFAULT TRUE,
    created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX ON knowledge_base USING hnsw(embedding vector_cosine_ops);

-- ─────────────────────────────────────────────
-- NURTURE SEQUENCES — Automated follow-up logic
-- ─────────────────────────────────────────────
CREATE TABLE sequences (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name        VARCHAR(255),
    trigger     VARCHAR(100),  -- new_lead / no_show / cold_30d / post_appt
    active      BOOLEAN DEFAULT TRUE,
    steps       JSONB          -- [{delay_hours: 0, channel: "voice", message: "..."}]
);

CREATE TABLE sequence_enrollments (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    contact_id      UUID NOT NULL REFERENCES contacts(id),
    sequence_id     UUID NOT NULL REFERENCES sequences(id),
    current_step    INTEGER DEFAULT 0,
    status          VARCHAR(20) DEFAULT 'active',  -- active / paused / completed / cancelled
    enrolled_at     TIMESTAMPTZ DEFAULT NOW(),
    next_step_at    TIMESTAMPTZ
);

-- ─────────────────────────────────────────────
-- USERS — Human reps who use the CRM
-- ─────────────────────────────────────────────
CREATE TABLE users (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name        VARCHAR(255),
    email       VARCHAR(255) UNIQUE,
    role        VARCHAR(50),    -- admin / sales_rep / support
    phone       VARCHAR(20),    -- for call transfers TO this rep
    calendar_config JSONB,      -- their availability settings
    created_at  TIMESTAMPTZ DEFAULT NOW()
);
```

---

## 5. Voice AI: Two Paths

### Path 1: Retell AI — Fastest to Ship

Retell handles the entire telephony stack. You point it at your custom LLM endpoint and it does the rest.

```
Inbound Call
     │
     ▼
Twilio Phone Number (configured to Retell webhook)
     │
     ▼
Retell AI (handles STT + audio pipeline)
     │  HTTP calls YOUR FastAPI
     ▼
Your FastAPI /llm-endpoint
  • Queries CRM DB for contact by phone number
  • Builds customer briefing from interaction history
  • Runs GPT-4o with briefing + tools
  • Tools: book_appointment(), check_availability(),
           update_lead_score(), send_sms_followup(),
           transfer_to_human()
     │
     ▼
Retell streams response audio back to caller
     │
Post-call webhook → store transcript in interactions table
                  → update lead score
                  → trigger nurture sequence if no booking
```

**Cost:** ~$0.07-0.10/min. At 200 calls/month (avg 3 min) = ~$60/month voice cost.

---

### Path 2: ElevenLabs + Pipecat — Custom Branded Voice

Full pipeline you own and host. Clone the client's preferred voice.

```python
# Your Pipecat voice agent (runs on Fly.io or Railway)
from pipecat.pipeline.pipeline import Pipeline
from pipecat.services.deepgram import DeepgramSTTService
from pipecat.services.openai import OpenAILLMService
from pipecat.services.elevenlabs import ElevenLabsTTSService
from pipecat.transports.network.websocket_server import WebsocketServerTransport
from pipecat.serializers.twilio import TwilioFrameSerializer

async def build_agent(client_config: dict) -> Pipeline:
    transport = WebsocketServerTransport(
        serializer=TwilioFrameSerializer()
    )

    stt = DeepgramSTTService(
        api_key=DEEPGRAM_KEY,
        model="nova-2-phonecall"   # optimized for phone audio quality
    )

    llm = OpenAILLMService(
        api_key=OPENAI_KEY,
        model="gpt-4o",
        system_prompt=build_agent_prompt(client_config)
    )

    tts = ElevenLabsTTSService(
        api_key=ELEVENLABS_KEY,
        voice_id=client_config["voice_id"],       # their cloned/chosen voice
        model="eleven_turbo_v2_5",                 # lowest latency
        output_format="ulaw_8000"                  # Twilio-compatible
    )

    # Register CRM-native tool calls
    llm.register_function("book_appointment",     book_appointment)
    llm.register_function("check_availability",   check_availability)
    llm.register_function("get_contact_history",  get_contact_history)
    llm.register_function("update_lead_stage",    update_lead_stage)
    llm.register_function("send_sms",             send_sms_after_call)
    llm.register_function("transfer_to_human",    transfer_to_human)

    return Pipeline([transport.input(), stt, llm, tts, transport.output()])
```

**Tool functions write directly to the CRM database — no API calls, no webhooks, just SQL.**

```python
async def book_appointment(contact_id: str, slot: str, service: str) -> str:
    """Called mid-call. Writes directly to CRM appointments table."""
    async with db.acquire() as conn:
        appt = await conn.fetchrow("""
            INSERT INTO appointments
                (contact_id, title, service_type, scheduled_at, booked_by_ai, booked_channel)
            VALUES ($1, $2, $3, $4, TRUE, 'voice')
            RETURNING id, scheduled_at
        """, contact_id, f"{service} Appointment", service, parse_slot(slot))

        # Update contact stage immediately
        await conn.execute("""
            UPDATE contacts SET lead_stage = 'hot', updated_at = NOW()
            WHERE id = $1
        """, contact_id)

    return f"Perfect, I've booked you in for {format_dt(appt['scheduled_at'])}. You'll get a confirmation text shortly."
```

---

## 6. SMS Agent (LangGraph)

The SMS agent is a stateful LangGraph graph. The **thread_id = contact.id**, so every text from the same person continues the same conversation thread — even days or weeks later.

```python
from langgraph.graph import StateGraph, MessagesState
from langgraph.checkpoint.postgres.aio import AsyncPostgresSaver
from langchain_core.tools import tool
from typing import TypedDict, Annotated
from langchain_core.messages import BaseMessage
import operator

class AgentState(TypedDict):
    messages: Annotated[list[BaseMessage], operator.add]
    contact_id: str
    customer_briefing: str     # injected at conversation start
    pending_action: dict       # e.g. {"type": "booking", "step": "confirm_time"}

# Build the graph
builder = StateGraph(AgentState)
builder.add_node("load_context", load_customer_context)
builder.add_node("agent", run_llm_agent)
builder.add_node("tools", run_tools)
builder.add_node("save_interaction", save_to_crm)

builder.set_entry_point("load_context")
builder.add_edge("load_context", "agent")
builder.add_conditional_edges("agent", route_after_agent)
builder.add_edge("tools", "agent")
builder.add_edge("save_interaction", END)

# Postgres checkpointer = conversation state persists in the CRM DB
checkpointer = AsyncPostgresSaver.from_conn_string(DATABASE_URL)
sms_agent = builder.compile(checkpointer=checkpointer)

async def handle_inbound_sms(from_phone: str, message_body: str):
    # Identify or create contact
    contact = await get_or_create_contact(phone=from_phone)

    # Thread ID = contact ID → resumes same conversation across days
    config = {"configurable": {"thread_id": str(contact["id"])}}

    result = await sms_agent.ainvoke(
        {
            "messages": [{"role": "user", "content": message_body}],
            "contact_id": str(contact["id"]),
        },
        config=config
    )

    response = result["messages"][-1].content

    # Reply via Twilio
    await twilio_client.messages.create(
        body=response,
        from_=BUSINESS_TWILIO_NUMBER,
        to=from_phone
    )
```

---

## 7. Customer Briefing System (The "All-Knowing" Layer)

Before every AI response — voice or SMS — this runs. It queries the CRM directly and builds a rich context block injected into the LLM system prompt.

```python
async def build_customer_briefing(contact_id: str, current_message: str) -> str:
    async with db.acquire() as conn:
        # 1. Contact profile
        contact = await conn.fetchrow(
            "SELECT * FROM contacts WHERE id = $1", contact_id
        )

        # 2. Last 15 interactions (any channel)
        history = await conn.fetch("""
            SELECT channel, direction, summary, sentiment, occurred_at, handled_by
            FROM interactions
            WHERE contact_id = $1
            ORDER BY occurred_at DESC
            LIMIT 15
        """, contact_id)

        # 3. Appointments
        appointments = await conn.fetch("""
            SELECT title, status, scheduled_at, service_type
            FROM appointments
            WHERE contact_id = $1
            ORDER BY scheduled_at DESC
            LIMIT 5
        """, contact_id)

        # 4. Semantic search — find interactions most relevant to current message
        query_embedding = await embed(current_message)
        relevant = await conn.fetch("""
            SELECT body, summary, channel, occurred_at
            FROM interactions
            WHERE contact_id = $1
            ORDER BY embedding <=> $2
            LIMIT 4
        """, contact_id, query_embedding)

    # Build the briefing
    history_lines = "\n".join([
        f"  [{r['occurred_at'].strftime('%b %d')}] "
        f"{'📞' if r['channel']=='voice' else '💬'} "
        f"{r['channel'].upper()} ({r['direction']}) — "
        f"{r['summary'] or '(no summary)'}"
        for r in history
    ])

    appt_lines = "\n".join([
        f"  {a['service_type']} on {a['scheduled_at'].strftime('%b %d')} — {a['status'].upper()}"
        for a in appointments
    ]) or "  None on record"

    relevant_context = "\n".join([
        f"  [{r['channel']} | {r['occurred_at'].strftime('%b %d')}]: {r['summary'] or r['body'][:200]}"
        for r in relevant
    ])

    return f"""
CUSTOMER ON LINE: {contact['first_name']} {contact['last_name']}
Phone: {contact['phone']} | Email: {contact['email'] or 'not on file'}
Lead Stage: {contact['lead_stage'].upper()} | Score: {contact['lead_score']}/100
Tags: {', '.join(contact['tags'] or [])}

AI PROFILE: {contact['ai_summary'] or 'First contact — build profile from this conversation.'}

KNOWN OBJECTIONS: {', '.join(contact['key_objections'] or []) or 'None recorded'}

INTERACTION HISTORY (most recent first):
{history_lines or '  No previous interactions.'}

APPOINTMENTS:
{appt_lines}

MOST RELEVANT PAST CONTEXT (for this conversation):
{relevant_context or '  Nothing found.'}
""".strip()
```

This briefing is prepended to the LLM system prompt on every single interaction. The AI literally knows more about the customer than the human rep does.

---

## 8. Lead Nurture Sequences (n8n)

n8n is self-hosted alongside the CRM. It polls/triggers off the CRM database directly via Postgres nodes — no webhooks needed between systems.

### n8n Postgres Trigger Pattern

```
n8n Schedule: every 5 minutes
  │
  ▼
Query: SELECT * FROM sequence_enrollments
       WHERE status = 'active'
       AND next_step_at <= NOW()
  │
  ▼
For each enrollment:
  → Load sequence.steps[current_step]
  → Load contact data
  → Build personalized message with AI
  → Execute step:
      voice  → Call Retell/Vapi API (outbound call)
      sms    → Send via Twilio
      email  → Send via SendGrid/Resend
  → UPDATE enrollment SET current_step = current_step + 1,
                           next_step_at = NOW() + interval
  → If last step: SET status = 'completed'
```

### Core Sequences to Build

```json
[
  {
    "name": "New Lead — Instant Follow-Up",
    "trigger": "new_lead",
    "steps": [
      { "delay_min": 5,    "channel": "voice",  "type": "ai_call",    "goal": "qualify_and_book" },
      { "delay_min": 65,   "channel": "sms",    "type": "ai_message", "goal": "follow_up_no_answer" },
      { "delay_hours": 25, "channel": "voice",  "type": "ai_call",    "goal": "second_attempt" },
      { "delay_days": 3,   "channel": "sms",    "type": "ai_message", "goal": "value_follow_up" },
      { "delay_days": 7,   "channel": "voice",  "type": "ai_call",    "goal": "final_attempt" },
      { "delay_days": 14,  "channel": "sms",    "type": "ai_message", "goal": "breakup_message" }
    ]
  },
  {
    "name": "No-Show Re-Engagement",
    "trigger": "appointment_no_show",
    "steps": [
      { "delay_min": 30,  "channel": "sms",   "type": "ai_message", "goal": "reschedule" },
      { "delay_hours": 4, "channel": "voice", "type": "ai_call",    "goal": "reschedule_call" },
      { "delay_days": 2,  "channel": "sms",   "type": "ai_message", "goal": "final_reschedule" }
    ]
  },
  {
    "name": "Post-Appointment Follow-Up",
    "trigger": "appointment_completed",
    "steps": [
      { "delay_hours": 24, "channel": "sms", "type": "ai_message", "goal": "satisfaction_check" },
      { "delay_hours": 48, "channel": "sms", "type": "ai_message", "goal": "review_request" }
    ]
  },
  {
    "name": "Cold Lead Re-Engagement",
    "trigger": "monthly_cron",
    "condition": "lead_stage = 'cold' AND last_contact > 30 days ago",
    "steps": [
      { "delay_days": 0, "channel": "sms",   "type": "ai_message", "goal": "re_engage" },
      { "delay_days": 3, "channel": "voice", "type": "ai_call",    "goal": "re_qualify" }
    ]
  }
]
```

---

## 9. CRM UI Integration Points

The AI doesn't replace the CRM — it powers it. Human reps see everything the AI does in their normal workflow.

### Contact Timeline View
Every interaction (AI or human) appears in one chronological feed:

```
📞 Mar 8, 9:41 AM — INBOUND VOICE (AI, 3m 22s)
   "John called asking about roofing estimate. AI collected address and
    service details. Offered Thursday 2pm, John asked for Friday morning.
    Appointment booked for Friday Mar 12 at 10am."  [🎧 Play Recording]

💬 Mar 6, 4:12 PM — OUTBOUND SMS (AI)
   "Hi John! Just following up on your inquiry from earlier this week..."

💬 Mar 6, 4:17 PM — INBOUND SMS
   "Yeah interested, whats the pricing like"

💬 Mar 6, 4:17 PM — OUTBOUND SMS (AI)
   "Great question! Our pricing depends on the roof size and material..."

📋 Mar 5, 2:30 PM — WEB FORM SUBMISSION
   Service: Roof Inspection | Address: 123 Main St | Urgent: Yes

📞 Mar 5, 2:35 PM — OUTBOUND VOICE (AI, 0m 0s — Voicemail)
   "AI called 5 min after form submit. No answer. Voicemail left.
    SMS sent automatically."
```

### Lead Score Widget (AI-maintained)
The CRM contact card shows a live score with explanation:
```
Lead Score: 74/100 (WARM)
├── +20: Booking intent detected (voice call)
├── +15: Two inbound contacts (engaged)
├── +15: Response to SMS within 10 min
├── +10: Specific service request (roof inspection)
├── +10: High urgency indicated ("urgent: yes")
└──  +4: Recent activity (within 7 days)
```

### Human Handoff
When the AI escalates (or a rep wants to take over):
- Rep sees the full context immediately — no catching up needed
- AI summarizes: "Handing off to [Rep Name]. John is asking about commercial roofing, budget around $15k, wants Friday AM. Price was mentioned but not objected to. I'd recommend leading with our financing option."
- Rep takes over in the same SMS thread or call transfer

---

## 10. Appointment Booking (CRM-Native)

No Cal.com required when you build your own CRM — the calendar **is** in the CRM.

```sql
-- Business availability config (stored per user/rep in CRM)
CREATE TABLE availability (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id     UUID REFERENCES users(id),
    day_of_week SMALLINT,           -- 0=Sun, 1=Mon, ..., 6=Sat
    start_time  TIME,
    end_time    TIME,
    slot_min    INTEGER DEFAULT 60, -- appointment slot length
    active      BOOLEAN DEFAULT TRUE
);

-- Check open slots (called by AI during voice/SMS)
CREATE OR REPLACE FUNCTION get_available_slots(
    p_user_id UUID,
    p_date DATE,
    p_duration_min INTEGER DEFAULT 60
) RETURNS TABLE(slot_start TIMESTAMPTZ, slot_end TIMESTAMPTZ) AS $$
    -- Returns open time slots on a given day
    -- Excludes already-booked appointments
$$ LANGUAGE plpgsql;
```

The AI calls `get_available_slots()` mid-conversation, reads back the times, confirms with the customer, and calls `INSERT INTO appointments` — all in real time during the call or SMS thread.

**Optional:** If clients prefer Calendly or Cal.com (many already use them), we can integrate those via API instead of the built-in calendar.

---

## 11. Tech Stack

### Core Stack

| Layer | Technology | Reason |
|---|---|---|
| **Backend API** | FastAPI (Python) | Async, fast, great with LangGraph and AI libs |
| **Database** | PostgreSQL + pgvector | One DB for CRM data + vector embeddings |
| **Agent Framework** | LangGraph | Stateful multi-step agents with persistence |
| **Agent Memory** | Mem0 + LangGraph Checkpoints | Long-term facts + full conversation state |
| **LLM** | OpenAI GPT-4o | Best balance of speed and quality |
| **Voice (Phase 1)** | Retell AI | Fastest to ship, solid quality |
| **Voice (Phase 2)** | ElevenLabs + Pipecat + Deepgram | Custom voice, full control, better margins |
| **Telephony** | Twilio | SMS + Voice, industry standard |
| **Sequences** | n8n (self-hosted) | Open source, native Postgres, native AI nodes |
| **Hosting** | Railway.app | Simple, affordable, easy to scale |
| **CRM Frontend** | Existing Limitless stack | React/Next.js built with Antigravity |

### Why Mem0 Specifically

Mem0 adds a semantic memory layer that automatically extracts key facts from conversations and makes them instantly retrievable:

- **Without Mem0:** AI reads 200 lines of chat history to figure out the customer likes morning appointments and is price-sensitive
- **With Mem0:** AI instantly retrieves: `"prefers mornings"`, `"price sensitive - mentioned budget twice"`, `"has 2 commercial properties"`

It integrates directly into LangGraph with one import and delivers 26% higher accuracy and 90% fewer tokens used on context.

---

## 12. Build Phases

### Phase 1: Core Foundation (Weeks 1-4)
- [ ] PostgreSQL schema + pgvector setup
- [ ] Contact resolver (identify person by phone/email, no duplicates)
- [ ] Interaction storage (write every touchpoint to `interactions`)
- [ ] Customer briefing builder (the "all-knowing" query)
- [ ] Twilio SMS webhook → LangGraph SMS agent
- [ ] Appointment booking tool (writes to CRM `appointments`)
- [ ] Basic nurture sequence engine in n8n
- [ ] CRM timeline view shows AI interactions alongside human ones

### Phase 2: Voice AI (Weeks 4-6)
- [ ] Retell AI setup + custom LLM endpoint
- [ ] Voice tools: book_appointment, transfer_human, send_sms_followup
- [ ] Post-call webhook → transcript + summary stored in CRM
- [ ] Outbound call trigger (new lead within 5 min)
- [ ] Voicemail detection + auto-SMS fallback

### Phase 3: Memory & Intelligence (Weeks 6-8)
- [ ] pgvector embeddings on all interactions (async worker)
- [ ] Semantic search in customer briefing
- [ ] Mem0 integration for long-term fact extraction
- [ ] Lead scoring model (AI updates score after every interaction)
- [ ] AI-generated contact summary (updated after each contact)

### Phase 4: ElevenLabs Custom Voice (Month 3)
- [ ] Pipecat pipeline (FastAPI + WebSocket + Twilio Media Streams)
- [ ] ElevenLabs voice cloning per client
- [ ] Deepgram STT integration
- [ ] A/B test vs. Retell for quality/cost
- [ ] Offer as premium tier

### Phase 5: CRM Dashboard & Analytics (Month 3-4)
- [ ] Conversation inbox (SMS threads, call logs, AI activity)
- [ ] Lead pipeline board (drag-and-drop stage management)
- [ ] Appointment calendar with AI booking indicators
- [ ] Sequence performance metrics (reply rate, booking rate, revenue)
- [ ] AI health dashboard (calls handled, avg sentiment, escalations)

---

## 13. Pricing Model

### Option A — AI Brain as a Service (Standalone / Bring Your Own CRM)

Client already has a CRM. We plug the AI into it.

| Tier | Monthly | Setup Fee | What's Included |
|---|---|---|---|
| **Starter** | $297/mo | $500 | SMS AI, 500 msgs/mo, inbound only |
| **Professional** | $597/mo | $750 | SMS + Inbound Voice, 200 calls + 1,000 msgs |
| **Growth** | $997/mo | $1,000 | SMS + In/Outbound Voice, nurture sequences, 500 calls + 2,000 msgs |
| **Enterprise** | $1,997/mo | $2,000 | Everything + custom cloned voice, unlimited volume |

Setup fee covers: CRM API integration, webhook configuration, knowledge base build, voice persona setup, sequence mapping.

---

### Option B — CRM + AI Bundle (Custom Build)

Client engages Limitless for the full CRM build AND the AI comes native.

| Package | One-Time Build | Monthly AI | What's Included |
|---|---|---|---|
| **CRM + AI Starter** | $3,500 | $297/mo | Custom CRM build + SMS AI agent |
| **CRM + AI Pro** | $5,500 | $597/mo | Custom CRM + SMS + Inbound Voice |
| **CRM + AI Growth** | $8,500 | $997/mo | Custom CRM + full AI suite + nurture sequences |
| **CRM + AI Enterprise** | $15,000+ | $1,997/mo | Full custom build + cloned voice + white glove |

The one-time fee covers the CRM build. The monthly fee covers the AI agent operation (infrastructure, API costs, support).

---

### Estimated Margins (Option A — Growth Tier)

| Cost Item | Monthly |
|---|---|
| Retell AI (500 calls × 3 min × $0.09) | $135 |
| Twilio SMS (2,000 × $0.008) | $16 |
| Twilio Voice inbound minutes | $21 |
| OpenAI GPT-4o tokens | ~$25 |
| n8n + Railway hosting (shared infra) | $15 |
| Mem0 API | $15 |
| **Total costs** | **~$227** |
| **Client pays** | **$997** |
| **Gross margin** | **~$770 (77%)** |

---

## 14. Key Differentiators vs. Competitors

| Feature | Most AI Tools | Limitless Tech — Option A | Limitless Tech — Option B |
|---|---|---|---|
| Customer history | Resets per session | Full history via CRM API | Native DB — zero latency |
| CRM integration | Webhook sync (can fail) | Deep API integration | Same database |
| Flexibility | One platform only | Works with any CRM | Built for them |
| Voice quality | Generic robot | Custom voice (Phase 2) | Custom voice (Phase 2) |
| Channels | Voice OR text | Voice + SMS unified | Voice + SMS + chat unified |
| Outbound | Inbound only | Proactive within 5 min | Proactive within 5 min |
| Lead scoring | Manual/basic rules | AI-updated post-interaction | AI-updated in real time |
| Data ownership | Vendor-owned | Client's existing CRM | Client owns everything |
| Who it's for | Anyone | Existing CRM users | New CRM clients |

---

## 15. References & Tools

### Voice AI
- [Retell AI](https://www.retellai.com/) — Phase 1 voice
- [ElevenLabs Conversational AI](https://elevenlabs.io/conversational-ai) — Phase 2 custom voice ($0.08/min)
- [Pipecat (GitHub)](https://github.com/pipecat-ai/pipecat) — open-source voice pipeline
- [Deepgram STT](https://deepgram.com/) — phone-optimized speech recognition

### Agent Framework
- [LangGraph](https://www.langchain.com/langgraph) — stateful agent orchestration
- [Mem0](https://mem0.ai/) — long-term memory layer (26% accuracy, 90% token savings)
- [Mem0 + LangGraph docs](https://docs.mem0.ai/integrations/langgraph)

### n8n Workflow Templates (Adapt These)
- [ElevenLabs voice + Cal.com booking](https://n8n.io/workflows/5670-voice-based-appointment-booking-system-with-elevenlabs-ai-and-calcom/)
- [SMS lead follow-up + Twilio + Cal.com](https://n8n.io/workflows/2342-handling-appointment-leads-and-follow-up-with-twilio-calcom-and-ai/)
- [Multi-platform AI sales agent + RAG + CRM](https://n8n.io/workflows/4508-multi-platform-ai-sales-agent-with-rag-crm-logging-and-appointment-booking/)
- [Retell + Google Calendar + RAG](https://n8n.io/workflows/3563-build-an-ai-powered-phone-agent-with-retell-google-calendar-and-rag/)

---

*Plan prepared by Claude Code for Limitless Tech | March 2026*
*One AI engine. Two offerings. Works with what they have, or built into what we build them.*
