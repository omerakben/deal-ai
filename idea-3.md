# AI-Powered CRM for Small Independent Car Dealerships

## Complete Product Analysis — A to Z

**Prepared for:** Ozzy (Omer Akben) / TUEL AI
**Date:** March 2026
**Scope:** US Market · SaaS Subscription · Small Team (2–3 Devs)

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Business Problem Definition](#2-business-problem-definition)
3. [Ideal Customer Profile](#3-ideal-customer-profile)
4. [Personas](#4-personas)
5. [Current-State Dealership Workflow](#5-current-state-dealership-workflow)
6. [Future-State Workflow](#6-future-state-workflow-with-our-product)
7. [MVP vs V1 vs V2](#7-mvp-vs-v1-vs-v2)
8. [Product Modules](#8-product-modules)
9. [Role-Based Access Control](#9-role-based-access-control)
10. [Data Model / Domain Model](#10-data-model--domain-model)
11. [AI / Agent Design](#11-ai--agent-design)
12. [Channel Strategy](#12-channel-strategy)
13. [UI / UX Strategy](#13-ui--ux-strategy)
14. [Reporting, Analytics, Audit, and Tracking](#14-reporting-analytics-audit-and-tracking)
15. [Integration Strategy](#15-integration-strategy)
16. [Competitor Analysis](#16-competitor-analysis)
17. [Open-Source / Build-vs-Buy Analysis](#17-open-source--build-vs-buy-analysis)
18. [Technical Architecture Recommendation](#18-technical-architecture-recommendation)
19. [Reliability, Safety, and Sustainability](#19-reliability-safety-and-sustainability)
20. [Risks, Failure Modes, and What Can Go Wrong](#20-risks-failure-modes-and-what-can-go-wrong)
21. [Success Metrics](#21-success-metrics)
22. [Recommended Initial Roadmap](#22-recommended-initial-roadmap)
23. [Final Recommendation](#23-final-recommendation)

---

## 1. Executive Summary

### What We Are Building

A lightweight, AI-assisted customer engagement and CRM platform purpose-built for small independent car dealerships in the United States. The product is a Next.js web application that can run as a standalone dashboard or embed a chat widget into any dealership website. It captures leads from website visitors, unifies conversations across SMS, email, and web chat into a single timeline, automates follow-up sequences, and escalates to a human salesperson when a lead is ready to buy. Every interaction is logged with full audit trails, giving owners and managers visibility they have never had before.

This is not a full DMS (Dealer Management System). It does not handle accounting, title work, deal jackets, or F&I paperwork. It is the *engagement and intelligence layer* that sits between the customer and the dealership's existing tools — catching leads that fall through the cracks, following up faster than any human can, and giving the owner a clear picture of what is happening across the sales floor.

### Why This Problem Matters

The economics are stark. The average used car sale generates $2,000–$4,000 in gross profit. Industry data indicates that 67% of web leads at dealerships receive no follow-up or painfully slow follow-up. For a small dealer selling 30–60 cars per month, even recovering 3–5 additional deals per month from better lead handling represents $6,000–$20,000 in incremental monthly gross profit. The ROI on a $300–$500/month SaaS tool is immediately obvious.

Small independent dealers (roughly 60,000+ in the US) are squeezed between:

- Large franchise groups with dedicated BDC teams, sophisticated CRM platforms, and OEM-subsidized technology
- Customer expectations shaped by Amazon, Carvana, and instant-response culture
- A proliferation of lead sources (website, Facebook Marketplace, CarGurus, Autotrader, walk-ins, phone, text) with no unified system to manage them
- Aging, clunky software (Frazer, Wayne Reaves, DealerCenter) that was built for deal processing, not customer engagement
- Rising compliance requirements (TCPA for SMS, state regulations) that create legal risk for ad-hoc texting from personal phones

### Why Now

Three converging forces make this the right moment:

**AI maturity.** Large language models (Claude, GPT-4o) are now reliable enough to handle conversational lead engagement — answering inventory questions, qualifying buyers, scheduling appointments — with guardrails. Two years ago, the hallucination risk made this impractical for dealerships where wrong pricing or phantom inventory would destroy trust. Today, with proper grounding against real inventory data and human-in-the-loop escalation, AI chat agents are production-ready.

**Market gap.** The incumbent tools serving small independents (Frazer at $119–$199/month, DealerCenter, Wayne Reaves) are DMS-first systems with rudimentary or no CRM capabilities. The CRM-focused tools (AutoRaptor at $500–$1,500/month, Selly at $300–$900/month, DriveCentric) are increasingly pricing and feature-targeting toward mid-market and franchise dealers. There is a clear gap for a modern, AI-native engagement layer priced at $200–$400/month for small independents.

**Regulatory pressure.** The FCC's updated TCPA rules (effective April 2025) tighten SMS consent requirements, with fines of $500–$1,500 per violation. Small dealers texting customers from personal phones with no consent tracking are exposed. A system that manages consent, logs every message, and handles opt-outs automatically becomes a compliance shield — a powerful selling point.

### What Makes This Valuable

For small dealerships, value comes in four concrete forms:

1. **Speed**: Instant AI response to every web lead, 24/7, including after-hours and weekends when ~40% of leads come in
2. **Memory**: A unified timeline of every interaction with every customer across every channel — no more "who talked to this person?"
3. **Accountability**: Every lead tracked, every follow-up logged, every rep's activity visible to the manager
4. **Simplicity**: A tool designed for people who hate software, with a mobile-friendly interface that takes 15 minutes to learn

---

## 2. Business Problem Definition

### Pain Points by Role

#### Dealer Owner

| Pain Category | Specific Problem                                                                                                         | Severity           |
| ------------- | ------------------------------------------------------------------------------------------------------------------------ | ------------------ |
| Revenue       | No idea how many leads came in this week or what happened to them                                                        | **Day-1 Critical** |
| Revenue       | After-hours leads (evenings, weekends) sit untouched until next business day — buyer has already contacted 3 competitors | **Day-1 Critical** |
| Operational   | Zero visibility into whether sales reps are actually following up                                                        | **Day-1 Critical** |
| Operational   | If a rep quits, all their customer history and follow-up notes walk out the door                                         | High               |
| Compliance    | Reps texting customers from personal phones — no consent records, no audit trail, TCPA exposure                          | High               |
| Revenue       | No systematic re-engagement of past leads or previous buyers                                                             | Medium             |
| Workflow      | Uses 3–5 different tools (DMS, personal phone, email, notebook, spreadsheet) — nothing talks to each other               | Medium             |

#### Sales Manager

| Pain Category  | Specific Problem                                                                                | Severity           |
| -------------- | ----------------------------------------------------------------------------------------------- | ------------------ |
| Workflow       | Cannot see real-time status of all active leads across the team                                 | **Day-1 Critical** |
| Accountability | Relies on reps self-reporting activity — often inaccurate or inflated                           | **Day-1 Critical** |
| Operational    | Manually assigns internet leads — round-robin is done by memory or spreadsheet                  | High               |
| Revenue        | Cannot identify which lead sources are producing deals vs. wasting time                         | High               |
| Reporting      | Generating a weekly sales activity report requires manually compiling data from multiple places | Medium             |

#### Sales Rep

| Pain Category | Specific Problem                                                                                   | Severity           |
| ------------- | -------------------------------------------------------------------------------------------------- | ------------------ |
| Workflow      | Juggles 20–50 active leads mentally, forgets follow-ups                                            | **Day-1 Critical** |
| Workflow      | Switches between personal phone (texts), email, CRM, and paper notes constantly                    | **Day-1 Critical** |
| Speed         | By the time they see a web lead (often hours later), the customer is already at another dealership | High               |
| Workflow      | Typing the same "We have that vehicle available, when can you come in?" message 30 times a day     | High               |
| Trust         | Does not trust software — sees CRM as management surveillance, not a tool that helps them          | Medium             |

#### BDC / Internet Lead Handler

| Pain Category | Specific Problem                                                                                           | Severity           |
| ------------- | ---------------------------------------------------------------------------------------------------------- | ------------------ |
| Volume        | Drowning in leads from multiple sources with no unified inbox                                              | **Day-1 Critical** |
| Speed         | Manually copying lead info from email notifications into CRM, then responding — adds 5–10 minutes per lead | **Day-1 Critical** |
| Quality       | Cannot tell which leads are serious buyers vs. tire-kickers without reading every message                  | High               |
| Workflow      | Follow-up cadences are manual — easy to drop leads after day 3                                             | High               |

#### Customer / Buyer

| Pain Category | Specific Problem                                                                              | Severity           |
| ------------- | --------------------------------------------------------------------------------------------- | ------------------ |
| Experience    | Fills out a website form and hears nothing for hours or days                                  | **Day-1 Critical** |
| Experience    | Has to repeat themselves — "I already told the other person I'm interested in the blue Camry" | High               |
| Experience    | Cannot easily text the dealership from the website — has to call or wait for email            | High               |
| Trust         | Gets ghosted after initial contact if they don't buy immediately                              | Medium             |
| Convenience   | No easy way to schedule a test drive or ask availability questions at 9 PM                    | Medium             |

### Day-1 Critical vs. Secondary

**Day-1 Critical** (MVP must solve these):

- Instant lead capture and response (web chat → AI)
- Unified conversation timeline (at minimum: web chat + SMS + email in one view)
- Follow-up task management so leads don't get dropped
- Manager visibility into lead status and rep activity
- Consent tracking for SMS (TCPA)

**Secondary** (V1/V2):

- Multi-channel social (Facebook Messenger, Instagram)
- Advanced lead scoring / AI prioritization
- Automated campaign sequences
- Inventory-aware AI responses
- Deep DMS integration
- Advanced reporting and analytics

---

## 3. Ideal Customer Profile

### The Perfect First Customer

**Dealership type:** Independent used car dealership (not franchise, not BHPH-only)
**Team size:** 3–10 people total (owner + 1–3 sales reps + possibly 1 admin/BDC person)
**Inventory:** 30–150 vehicles on the lot
**Monthly sales volume:** 15–60 units
**Location:** Suburban or secondary metro area in the US
**Annual revenue:** $2M–$15M
**Operational maturity:** Low-to-medium — they have a DMS (likely Frazer or DealerCenter) for deal processing, maybe use a basic CRM or just spreadsheets/notebooks for lead tracking
**Technical sophistication:** Low — owner uses an iPhone, maybe an iPad; staff is not technical; they want things that "just work"
**Current software stack:**

- DMS: Frazer ($119–$199/mo) or DealerCenter
- Website: dealer template site (DealerCarSearch, Dealer.com, or custom)
- Lead management: email inbox + personal phones + sticky notes
- Marketing: Facebook Marketplace posts, maybe CarGurus/Autotrader listings
- CRM: either none, or AutoRaptor/Selly that they're underusing

### Why This Profile First

This customer has enough volume that missed leads hurt them financially (every lost deal = $2K–$4K in gross profit), but they're too small to hire a dedicated BDC team or afford enterprise CRM ($1K+/month). They feel the pain daily but don't have a great solution. They're also less locked into enterprise contracts and OEM-mandated tools, making switching costs lower.

### Independent vs. Franchise Differences

| Dimension                    | Independent                    | Franchise                                     |
| ---------------------------- | ------------------------------ | --------------------------------------------- |
| OEM requirements             | None                           | Must use OEM-certified tools                  |
| DMS lock-in                  | Moderate (Frazer/DealerCenter) | High (CDK, Reynolds & Reynolds)               |
| Decision maker               | Owner (1 person)               | GM + corporate approval                       |
| Sales cycle                  | Days to weeks                  | Months                                        |
| Budget sensitivity           | Very high                      | Moderate                                      |
| Integration needs            | Simple                         | Complex (OEM feeds, DMS integration mandates) |
| Willingness to try new tools | High if simple                 | Low without OEM blessing                      |

**Best first adopter:** The owner-operator who currently manages leads from their personal phone, knows they're leaving money on the table, and would pay $200–$400/month for something that "just handles it" — especially after-hours leads.

---

## 4. Personas

### Persona 1: Danny — The Dealer Owner

**Demographics:** Male, 42, owns a used car lot in suburban Charlotte, NC. Bought the dealership 5 years ago. Previously worked as a sales manager at a franchise dealer.
**Team:** 4 sales reps, 1 admin person who handles titles and DMV paperwork
**Inventory:** 85 vehicles
**Monthly sales:** ~35 units

**Goals:**

- Sell more cars without hiring more people
- Know what's happening at the dealership when he's not there
- Stop losing leads that come in after 6 PM and on Sundays
- Build the dealership's reputation and get more Google reviews

**Frustrations:**

- Finds out on Monday that 8 leads came in over the weekend and nobody responded
- Has no idea which of his reps is actually working leads vs. standing around
- Got a legal scare when a customer complained about unsolicited texts — no consent records exist
- Tried AutoRaptor once but his team stopped using it after 3 weeks because "it was too many clicks"
- Pays for CarGurus leads but has no data on whether they convert

**Daily workflow:** Arrives 8 AM. Checks email for overnight leads — manually forwards to reps via text. Walks the lot. Takes ups (walk-in customers). Handles desk deals. Checks Facebook Marketplace messages. Leaves at 7 PM. Checks email/texts from home until 10 PM.

**What he needs from the system:**

- A dashboard showing: how many leads this week, how many were contacted, how many have appointments, how many are going cold
- Instant notification when a high-intent lead comes in
- Confidence that every lead gets an immediate response, even at 2 AM
- Simple reports he can check from his phone in 30 seconds

**What he will resist:**

- Anything that takes more than 15 minutes to set up
- Anything that requires training sessions for his team
- Anything that feels like "more admin work"
- Monthly costs above $400 without clear ROI proof

**What would make him trust the system:**

- Seeing a lead come in at 10 PM and watching the AI engage them in real-time on his phone
- A weekly email showing "12 leads auto-responded, 4 appointments booked, 2 would have been missed without us"
- Hearing from another independent dealer who uses it successfully

---

### Persona 2: Maria — The Sales Manager

**Demographics:** Female, 35, manages the sales floor at a 6-person independent dealer in suburban Atlanta. Reports directly to the owner.

**Goals:**

- Hit the monthly sales target (40 units)
- Hold reps accountable for follow-up
- Improve the appointment show rate
- Reduce the time between lead arrival and first contact to under 5 minutes

**Frustrations:**

- Asks reps "did you call that internet lead?" and gets vague answers
- No centralized place to see all active leads and their status
- Spends Friday afternoons manually compiling activity numbers for the owner
- Knows that the team's follow-up cadence dies after day 2 — leads go cold and nobody re-engages

**Daily workflow:** Morning meeting with reps (review yesterday's leads, assign today's tasks). Monitors internet lead emails. Jumps in to help close desk deals. Spot-checks rep activity by looking over their shoulders. End of day: tries to figure out what happened with today's leads.

**What she needs from the system:**

- Real-time lead board showing every active lead, assigned rep, last contact, and next action
- Automated alerts when a lead hasn't been contacted within 15 minutes
- One-click ability to reassign a lead if a rep is non-responsive
- Weekly/monthly performance reports generated automatically

**What she will resist:**

- Being responsible for setting up or maintaining the system
- Anything that requires her to do more data entry

**What would make her trust the system:**

- Seeing that her manual Friday report can now be generated in one click
- Watching a lead get auto-responded and auto-assigned without her intervention
- Having the data to prove to the owner that Rep A is closing 22% and Rep C is closing 8%

---

### Persona 3: Marcus — The Sales Rep

**Demographics:** Male, 28, has been selling cars for 3 years. Works at an independent dealer. Earns commission only.

**Goals:**

- Sell 12–15 cars per month (his current average is 10)
- Respond to leads quickly enough to get the appointment before competitors do
- Spend less time on admin and more time talking to customers

**Frustrations:**

- Gets internet leads via email forwarding from the manager — sometimes hours late
- Keeps customer notes in his phone's Notes app — constantly loses track
- Writes the same follow-up text messages over and over
- Feels like the CRM (when they had one) was just a way for management to spy on him

**Daily workflow:** Checks phone for leads. Texts/calls customers. Takes walk-in ups. Does test drives. Negotiates and closes. Writes everything important in his phone's Notes app. Forgets to follow up with 3 out of 10 people.

**What he needs from the system:**

- Instant push notification when a new lead is assigned to him
- Pre-built text/email templates he can send with one tap
- A list of "follow up today" tasks so he never has to remember
- Ability to text customers from the app (with a dealership number, not his personal number)

**What he will resist:**

- Logging every call manually
- Any tool that adds steps to his workflow
- Anything that slows down his ability to contact a customer

**What would make him trust the system:**

- The AI handling initial qualification so he only talks to serious buyers
- Seeing that using the system actually leads to more appointments (= more commissions)
- Mobile-first experience — works as well as texting from his phone

---

### Persona 4: Lisa — The BDC / Internet Lead Rep

**Demographics:** Female, 24, handles internet leads and phones for a small dealer. Also does some admin work.

**Goals:**

- Respond to every internet lead within 5 minutes
- Book 3–5 appointments per day
- Not get overwhelmed by the volume of inquiries

**Frustrations:**

- Leads arrive via 4 different email addresses and Facebook Messenger — no single inbox
- Spends 30% of her time copy-pasting customer info between systems
- Gets asked the same questions 50 times a day ("Is the 2019 Accord still available?")
- Follows up with cold leads manually and gets discouraged when nobody responds

**What she needs from the system:**

- A unified inbox for all lead sources
- AI handling the repetitive "is this available?" questions
- Automated follow-up sequences so she doesn't have to manually chase
- Templates and quick replies for common scenarios

**What she will resist:**

- Learning a complex new system
- Losing the personal touch she adds to conversations

**What would make her trust the system:**

- Seeing the AI draft a response and letting her approve/edit before sending
- The system telling her "these 5 leads are hot, focus here" instead of her guessing

---

### Persona 5: James — The Car Buyer

**Demographics:** Male, 31, looking for a used SUV under $25,000. Has been browsing online for 2 weeks. Works a 9–5 job.

**Goals:**

- Find a reliable vehicle that fits his budget
- Get quick, honest answers about pricing, availability, and condition
- Not get pressured or spammed
- Schedule a visit at a time that works for him (evenings/weekends)

**Frustrations:**

- Filled out a form on a dealership's website 3 days ago and never heard back
- Called another dealer and got put on hold for 10 minutes
- Received a "We have great deals!" mass email that didn't address his question
- Doesn't trust dealers who won't give straight pricing info

**What he needs from the system:**

- Instant response when he inquires (especially at 8 PM when he's browsing)
- Answers about specific vehicles (availability, mileage, price, condition)
- Easy way to text the dealership without calling
- Simple appointment scheduling
- The conversation to carry over — if he switches from chat to text, he doesn't want to repeat himself

**What would make him trust the system:**

- An AI that gives specific, accurate answers about real inventory
- Clear disclosure that he's initially chatting with an AI assistant
- Quick handoff to a real person when he's ready to negotiate or schedule

---

## 5. Current-State Dealership Workflow

### Step-by-Step: How a Small Independent Dealer Handles Leads Today

**Step 1: Customer discovers the dealership**
Customer finds the dealer via Google search, Facebook Marketplace, CarGurus, Autotrader, Cars.com, word of mouth, or drive-by.

**Step 2: Customer makes contact**

- **Website form:** Customer fills out a "Contact Us" or "Get Price" form. This sends an email to a generic inbox (e.g., <sales@dealership.com>). Sometimes goes to the owner, sometimes to an admin.
- **Phone call:** Customer calls the main number. Whoever picks up takes the call. If nobody picks up (common during busy times, lunch, after hours), the call goes to voicemail. Voicemail may or may not get checked.
- **Facebook/Marketplace message:** Customer messages the dealership page. The owner or whoever manages the Facebook account sees it — maybe immediately, maybe hours later.
- **Text to personal phone:** If the customer has a rep's personal number from a previous visit, they text directly. This conversation exists only on that rep's phone.
- **Walk-in:** Customer arrives at the lot. A rep greets them (or doesn't, if everyone is busy).

**Step 3: Lead is (maybe) logged**

- In the best case, the rep opens the DMS (Frazer, DealerCenter) and creates a customer record with name, phone, and what they're looking for.
- In the typical case, the rep writes the info on a sticky note, in their phone's Notes app, or doesn't record it at all.
- Internet leads from aggregators (CarGurus, Autotrader) arrive via email with ADF/XML format — most small dealers just read the email, not parse the data.

**Step 4: Follow-up (if it happens)**

- Rep calls or texts the customer from their personal phone.
- If the customer doesn't answer, the rep may try once more the next day.
- After 2–3 failed attempts, the lead is functionally abandoned.
- There is no systematic follow-up cadence. There are no automated reminders.
- After-hours leads wait until the next business day.

**Step 5: Appointment scheduling**

- Done verbally over the phone or via text.
- Not tracked in any calendar system.
- No confirmation or reminder is sent.
- Show rate is typically 40–60%.

**Step 6: Financing / trade-in / availability questions**

- Handled ad-hoc by whoever the customer is talking to.
- Pricing info may be given inconsistently across reps.
- Trade-in values are guessed or looked up individually.
- Inventory availability is checked by physically walking the lot or searching the DMS.

**Step 7: Sales progression**

- If the customer comes in, the rep works the deal.
- Deal is processed in the DMS (Frazer, DealerCenter).
- No system tracks the progression from lead → appointment → show → demo → negotiation → close.

**Step 8: Lead goes cold**

- If the customer doesn't buy or doesn't show up, the lead effectively dies.
- Nobody is assigned to re-engage.
- The customer may resurface weeks later and start from scratch with a different rep.

**Step 9: Reporting / manager review**

- The owner/manager asks reps verbally: "How many people did you talk to today?"
- There are no reliable metrics on lead volume, response time, conversion rates, or rep activity.
- Monthly "reporting" is looking at the DMS to see how many deals were processed.

**Step 10: Customer history review**

- If a customer calls back months later, there is no easy way to see what happened before.
- If the original rep left the dealership, all context is gone.

### Where Processes Commonly Break

| Breakpoint                                             | Frequency                      | Revenue Impact                                        |
| ------------------------------------------------------ | ------------------------------ | ----------------------------------------------------- |
| Internet lead arrives but no one responds for 4+ hours | Very common                    | High — customer contacts 3 competitors in that window |
| After-hours lead gets no response until next day       | Universal                      | High — 40% of leads come outside business hours       |
| Rep talks to customer but doesn't log it               | Very common                    | Medium — no follow-up, no accountability              |
| Follow-up stops after day 2                            | Very common                    | High — 80% of sales happen after the 5th contact      |
| Customer info lives on rep's personal phone            | Very common                    | High — data walks out the door when rep leaves        |
| Facebook/Marketplace messages sit unread for hours     | Common                         | Medium — social leads have high intent                |
| No appointment confirmation/reminder sent              | Common                         | Medium — 30–40% no-show rate                          |
| Lead gets contacted by multiple reps (no assignment)   | Common at larger small dealers | Medium — confuses customer, wastes effort             |
| Pricing inconsistency between reps                     | Common                         | Medium — creates trust issues                         |
| No re-engagement of dead leads                         | Universal                      | High — past leads are the cheapest source of deals    |

---

## 6. Future-State Workflow With Our Product

### End-to-End Flow

**Step 1: Customer arrives at dealership website**
Customer visits the dealer's website (from Google, Facebook ad, CarGurus, direct, etc.). A floating chat widget appears in the bottom-right corner. It says something like: "Hi! I'm [Dealership]'s assistant. I can help you find a vehicle, check availability, or schedule a visit. How can I help?"

The widget also captures the referring URL, UTM parameters, and the page the customer is viewing (e.g., a specific vehicle detail page).

**Step 2: AI chat agent engages**
The AI chat agent responds conversationally. It can:

- Answer questions about specific vehicles in inventory (pulled from real-time inventory data)
- Confirm availability: "Yes, the 2021 Honda Accord with 32K miles is still here. It's listed at $22,995."
- Ask qualifying questions: "Are you looking to finance or pay cash?" / "Do you have a vehicle to trade in?"
- Share photos and basic specs for vehicles the customer asks about
- Answer hours, location, and directions questions

The AI always identifies itself as an AI assistant. If the customer asks something the AI cannot handle (pricing negotiation, trade-in valuation, financing pre-approval), it says: "Great question — let me connect you with [Rep Name] who can help with that."

**Step 3: Lead capture and account creation**
When the conversation reaches a point where the customer provides their name, phone number, or email (or the AI naturally asks for contact info to follow up), the system:

- Creates a lead record in the CRM
- Associates all chat history with that record
- Scores the lead based on signals (asked about specific vehicle, mentioned timeline, asked about financing = higher score)
- Auto-assigns to a sales rep using round-robin or custom rules

**Step 4: Lead scoring and urgency detection**
The system evaluates signals:

- **Hot:** Asked about specific vehicle + asked about financing + mentioned buying this week → immediate human alert
- **Warm:** Asked about availability + provided contact info → standard assignment, AI continues nurturing
- **Cool:** General browsing, asked about multiple vehicles, no timeline mentioned → AI nurtures, lower priority

**Step 5: Automated follow-up activation**
Based on lead temperature and the conversation outcome:

- **If appointment booked:** Confirmation SMS/email sent immediately. Reminder sent 24 hours before and 2 hours before.
- **If conversation ended without appointment:** Follow-up sequence activates — Day 1: text, Day 2: email, Day 4: text, Day 7: email, Day 14: text. Each message is contextual (references the specific vehicle they asked about).
- **If customer went cold mid-chat:** AI sends a gentle re-engagement after 2 hours: "Hey [Name], just checking — did you have any other questions about the 2021 Accord?"

**Step 6: Human escalation and handoff**
When the AI detects a handoff trigger:

- Customer explicitly asks for a person
- Customer is ready to negotiate price
- Customer asks a question the AI cannot confidently answer
- Lead is scored as "hot"

The system:

1. Notifies the assigned rep via push notification and SMS: "Hot lead — James is asking about the 2021 Accord and wants to come in this weekend. [Tap to open conversation]"
2. Rep opens the conversation in the app and sees the full chat history
3. Rep continues the conversation seamlessly — the customer experiences a smooth handoff, not a cold transfer

**Step 7: Manager visibility and alerts**
The manager sees in real-time:

- New leads in the pipeline (with source, score, assigned rep)
- Uncontacted leads beyond the SLA (e.g., not responded to within 15 minutes)
- Alerts: "3 leads have been waiting more than 30 minutes with no rep response"
- The ability to reassign leads with one click

**Step 8: Conversation continues across channels**
If the customer starts on web chat and then the rep follows up via SMS, the system keeps one unified conversation timeline. The customer can reply via text, and the rep sees it in the same thread. If an email is sent, it's logged to the same timeline.

**Step 9: Appointment and visit**

- Customer arrives. Rep already knows: their name, what vehicle they're interested in, their trade-in situation, and their timeline.
- After the visit, the rep logs the outcome in the app (one-tap: "Showed, test drove, working deal" / "Showed, not ready" / "No-show").

**Step 10: Post-visit and ongoing nurture**

- If the customer bought: System sends a thank-you message and a Google review request after 3 days.
- If the customer didn't buy: The nurture sequence activates with personalized follow-ups over 30/60/90 days.
- If the customer no-showed: A gentle re-engagement: "Hey [Name], we missed you yesterday. Would another time work better?"

**Step 11: Reporting and audit**
Every interaction is automatically logged:

- All messages (AI-generated and human-sent)
- Response times
- Lead status changes
- Appointment outcomes
- Who did what and when

The owner/manager gets:

- A daily summary push notification: "Today: 8 new leads, 5 auto-responded by AI, 3 appointments booked, 1 deal closed"
- A weekly email report with key metrics
- A dashboard accessible anytime from phone or desktop

---

## 7. MVP vs V1 vs V2

### MVP — Prove Value in 30–60 Days

**The MVP thesis:** If we can show a dealer that our system instantly responds to every web lead, keeps a conversation log, and sends them a daily summary of activity — they will pay for it immediately.

**Must-haves (MVP):**

- **Embeddable web chat widget** with AI-powered responses grounded in the dealership's inventory data
- **Lead capture and storage** — every chat creates a lead record with name, phone, email, vehicle interest
- **Unified conversation timeline** — web chat messages and manual notes in one view
- **SMS sending** via Twilio (dealership gets a dedicated local number) — rep can text from the app
- **Basic email sending** for follow-ups
- **AI auto-response** to after-hours inquiries: "Thanks for reaching out! A team member will follow up first thing tomorrow."
- **Simple lead board** — list of all leads with status (New / Contacted / Appointment / Sold / Lost)
- **Manual lead assignment** — manager assigns leads to reps
- **Basic follow-up tasks** — "Follow up with [customer] on [date]" with push notification reminders
- **TCPA consent tracking** — every SMS opt-in is logged with timestamp
- **Owner/manager dashboard** — lead count, response time, leads by source, basic pipeline
- **Authentication** — email/password login with role-based access (owner, manager, rep)
- **Mobile-responsive** web app (not native app yet)

**Should-haves (MVP):**

- **Inventory sync** — basic CSV/API import of current inventory so AI can reference real vehicles
- **Round-robin auto-assignment** of leads
- **Template messages** — pre-built SMS/email templates reps can send with one click

**Nice-to-haves (MVP):**

- Google review request automation
- Basic lead source tracking (which website page / UTM generated the lead)

**What should NOT be built in MVP:**

- Native mobile apps (iOS/Android) — responsive web is sufficient
- Facebook Messenger / Instagram integration
- WhatsApp integration
- Phone/VoIP integration
- Advanced AI lead scoring
- Automated multi-step drip campaigns
- DMS integration
- Deal tracking / pipeline stages beyond basic status
- Multi-location support
- Reporting beyond basic dashboard
- API for third-party integrations

---

### V1 — Full Product-Market Fit (60–120 Days Post-MVP)

**Must-haves (V1):**

- **Automated follow-up sequences** — multi-step drip campaigns (SMS + email) triggered by lead status and time
- **AI-powered lead scoring** — hot/warm/cold based on conversation signals and engagement
- **Inventory-aware AI chat** — AI can answer "What SUVs do you have under $25K?" using real inventory data, with photos and links
- **Smart escalation** — AI detects when to hand off to human, sends push notification to rep with full context
- **Appointment scheduling** — customer can pick a time slot; confirmation and reminders sent automatically
- **Facebook Lead Ads integration** — leads from Facebook ad forms auto-import into the system
- **Google review automation** — after a sale, automatically send review request SMS
- **Enhanced dashboard** — conversion funnel (leads → contacted → appointment → show → sold), rep performance comparison, response time distribution
- **Audit log** — every action logged (who changed what, when)
- **Notification center** — configurable alerts for owners/managers (uncontacted leads, SLA breaches, daily summary)
- **Round-robin + custom assignment rules** (e.g., Spanish-speaking leads go to Maria)

**Should-haves (V1):**

- **Email inbox integration** — connect dealership's email so inbound emails are captured in timeline
- **Click-to-call with call logging** — initiate calls from the app, log duration and outcome
- **CSV lead import** — bulk import from trade shows, purchased lists (with consent management)
- **Basic DMS data sync** — import sold deals from Frazer/DealerCenter to track full funnel
- **Customer de-duplication** — detect and merge duplicate contacts

**Nice-to-haves (V1):**

- Vehicle interest heatmap — which vehicles are getting the most inquiries
- Manager coaching tools — flag conversations where AI suggests the rep should improve
- Customer-facing appointment self-service page

**What should NOT be built in V1:**

- WhatsApp / Instagram DM integration
- Full phone/VoIP system replacement
- Native mobile apps
- Multi-tenant admin panel for managing multiple dealerships
- White-label reseller features
- Advanced analytics (predictive modeling, churn prediction)

---

### V2 — Expansion (4–12 Months)

**Must-haves (V2):**

- **Native iOS and Android apps** for reps and managers
- **Facebook Messenger integration** — handle conversations from FB Marketplace directly
- **Instagram DM integration**
- **VoIP / click-to-call** with call recording and transcription
- **Advanced reporting** — customizable reports, scheduled email delivery, exportable CSVs
- **Multi-location support** — one parent account with separate lead pools per location
- **DMS integrations** — deep sync with Frazer, DealerCenter, and DealerBuilt
- **Zapier / webhook integrations** — connect to any third-party tool
- **API** — public API for custom integrations

**Should-haves (V2):**

- **AI campaign assistant** — suggest re-engagement campaigns ("You have 200 leads from 6+ months ago who asked about trucks — run a campaign?")
- **AI manager insights** — "Rep A's response time has increased 3x this week" / "Leads from CarGurus are converting 2x better than Autotrader"
- **Reputation management** — monitor Google/Yelp reviews, alert on negative reviews
- **Customer portal** — customers can check appointment status, view vehicle recommendations
- **WhatsApp Business integration**

**Nice-to-haves (V2):**

- AI-powered vehicle recommendations ("Customers who looked at the Camry also liked the Accord")
- Trade-in value estimator (using KBB/NADA API integration)
- Digital retailing — customer can start a deal online
- Embedded widget marketplace — show payment calculator, credit app, trade-in tool

---

## 8. Product Modules

### Module 1: Authentication & Identity

- Email/password login with optional SMS 2FA
- Magic link login (for reps who hate passwords)
- Session management (auto-logout after inactivity)
- Password reset flow
- Invitation system (owner invites team members via email)

### Module 2: Role-Based Access Control

- Predefined roles: Owner, Admin, Manager, Sales Rep, BDC Rep, Read-Only/Auditor
- Permissions govern: lead visibility, conversation access, settings changes, report access, export capability, billing
- Detailed in Section 9

### Module 3: Dealership Settings

- Dealership profile (name, address, phone, logo, business hours, timezone)
- Operating hours (used by AI to determine "after hours" behavior)
- Notification preferences (who gets alerted for what)
- Lead assignment rules (round-robin, manual, custom routing)
- SMS branding (outgoing number, business name)
- AI personality settings (tone: professional, friendly, casual; language)
- Follow-up sequence configuration (default cadences)
- Integration connections (Frazer, DealerCenter, Twilio, etc.)
- Billing and subscription management

### Module 4: Inventory / Vehicle Records

- Vehicle record: VIN, year, make, model, trim, mileage, color, price, status (available/pending/sold), photos, description
- Import methods: CSV upload, inventory feed URL, manual entry, DMS sync
- Automatic VIN decoding (via NHTSA API — free)
- Price history (track price changes over time)
- Vehicle interest tracking (how many leads asked about this vehicle)
- Integration with listing sites (future: auto-push to Facebook Marketplace, CarGurus)

### Module 5: Customer / Lead Records

- Contact record: name, phone, email, address (optional), preferred contact method
- Lead source tracking (web chat, phone, Facebook, walk-in, referral, aggregator)
- Lead status: New → Contacted → Engaged → Appointment Set → Showed → Sold → Lost
- Lead score (AI-generated: hot/warm/cold)
- Vehicle interests (linked to inventory records)
- Tags (custom: "trade-in," "financing needed," "returning customer," "Spanish speaker")
- Consent records: SMS opt-in timestamp, method, opt-out tracking
- De-duplication: detect existing customers by phone/email match

### Module 6: Communications Timeline

The core UX differentiator. A single, chronological timeline per customer showing:

- Web chat messages (AI and human)
- SMS messages (inbound and outbound)
- Emails (sent and received)
- Phone call logs (time, duration, outcome — manual for MVP, automatic in V2)
- Internal notes (staff-only, not visible to customer)
- System events (lead assigned, status changed, follow-up sent, AI suggestion made)
- Appointment events (scheduled, confirmed, reminded, completed, no-show)

Every entry is timestamped and attributed to a user (or "AI Assistant").

### Module 7: AI Chat Agent

- Embeddable JavaScript widget for dealership websites
- Configurable greeting and personality
- Grounded in dealership inventory data — can answer specific vehicle questions
- Collects customer info naturally during conversation
- Detects handoff triggers and escalates to human
- After-hours mode: engages, captures info, promises next-day follow-up
- Supports rich content: vehicle cards with photo/price/specs
- Transparent AI disclosure to customers
- Conversation memory within session and across return visits (cookie-based)
- Configurable guardrails: never quote a price below floor, never promise availability without checking, always disclose AI status

### Module 8: Follow-Up Engine

- Configurable follow-up sequences (cadences)
- Default sequence: Day 1 SMS → Day 2 Email → Day 4 SMS → Day 7 Email → Day 14 SMS → Day 30 Email
- Sequences can be customized per dealership
- AI-generated message content (personalized based on vehicle interest and conversation history)
- Automatic pause when customer responds (prevents annoying double-contact)
- Automatic stop on opt-out
- Manual override: rep can pause/skip/modify any follow-up
- Manager can see sequence status for all leads

### Module 9: Appointment Scheduling

- Rep can schedule an appointment directly from the conversation timeline
- Customer can be sent a self-service scheduling link (shows available time slots based on business hours)
- Appointment confirmation sent via SMS and email
- Reminder sent 24 hours before and 2 hours before
- Outcome tracking: showed / no-show / cancelled / rescheduled
- Calendar view for the day (who is coming in, assigned to which rep)

### Module 10: Notifications & Alerts

- Push notifications (browser and future: mobile app)
- SMS alerts for high-priority events (optional per user)
- Email digests (daily/weekly summary)
- Configurable triggers:
  - New lead assigned to you
  - Lead hasn't been contacted in X minutes (SLA breach)
  - Customer replied to a message
  - Appointment in 1 hour
  - Hot lead detected by AI
  - Lead went cold (no activity in X days)
  - Daily summary for owners/managers

### Module 11: Social Channel Management (V1/V2)

- Facebook Lead Ads integration (auto-import leads)
- Facebook Messenger integration (conversations flow into unified timeline)
- Instagram DM integration (V2)
- Google Business Profile integration (V2)

### Module 12: Reporting & Analytics

Detailed in Section 14.

- Lead volume and source breakdown
- Response time distribution
- Conversion funnel (lead → contact → appointment → show → sold)
- Rep performance comparison
- AI performance metrics (conversations handled, escalation rate, appointment conversion)
- Follow-up sequence effectiveness
- Inventory interest ranking
- Exportable to CSV

### Module 13: Audit Logs

- Every user action logged with timestamp, user, action, and affected record
- Every AI action logged (message sent, suggestion made, escalation triggered)
- Every system event (integration sync, scheduled job, error)
- Searchable and filterable
- Exportable for compliance review
- Retention: 2 years minimum

### Module 14: Integrations Hub

- Visual dashboard showing connected integrations and their sync status
- Configuration for each integration (credentials, sync frequency, field mapping)
- Sync history with error logs
- Initial integrations: Twilio (SMS), SendGrid (email), Google Calendar
- V1 integrations: Frazer, DealerCenter, Facebook Lead Ads
- V2 integrations: Zapier, webhook system, public API

### Module 15: Admin Tools

- User management (invite, deactivate, change roles)
- Dealership settings management
- Billing / subscription management
- Data export (full lead/conversation export)
- Account deletion request handling
- Support ticket submission
- System status / health check

---

## 9. Role-Based Access Control

### Permission Matrix

| Capability                    | Owner | Admin | Manager | Sales Rep   | BDC Rep     | Read-Only |
| ----------------------------- | ----- | ----- | ------- | ----------- | ----------- | --------- |
| View all leads                | ✅     | ✅     | ✅       | Own only    | ✅           | ✅         |
| Create leads                  | ✅     | ✅     | ✅       | ✅           | ✅           | ❌         |
| Edit lead records             | ✅     | ✅     | ✅       | Own only    | Own only    | ❌         |
| View all conversations        | ✅     | ✅     | ✅       | Own only    | ✅           | ✅         |
| Send messages                 | ✅     | ✅     | ✅       | ✅           | ✅           | ❌         |
| Assign/reassign leads         | ✅     | ✅     | ✅       | ❌           | ❌           | ❌         |
| Configure follow-up sequences | ✅     | ✅     | ✅       | ❌           | ❌           | ❌         |
| View all reports              | ✅     | ✅     | ✅       | Own metrics | Own metrics | ✅         |
| Export data (CSV)             | ✅     | ✅     | ✅       | ❌           | ❌           | ✅         |
| Manage team members           | ✅     | ✅     | ❌       | ❌           | ❌           | ❌         |
| Configure dealership settings | ✅     | ✅     | ❌       | ❌           | ❌           | ❌         |
| View audit logs               | ✅     | ✅     | ✅       | ❌           | ❌           | ✅         |
| Manage billing                | ✅     | ✅     | ❌       | ❌           | ❌           | ❌         |
| Configure AI behavior         | ✅     | ✅     | ✅       | ❌           | ❌           | ❌         |
| Delete leads                  | ✅     | ✅     | ❌       | ❌           | ❌           | ❌         |
| Manage integrations           | ✅     | ✅     | ❌       | ❌           | ❌           | ❌         |
| Override AI decisions         | ✅     | ✅     | ✅       | ❌           | ❌           | ❌         |

### Notes on Permissions

- **Sales reps see only their own leads** by default. This prevents cherry-picking and ensures accountability. Managers/owners see everything.
- **BDC reps see all leads** because their job is to manage the full pipeline, but they cannot change dealership settings.
- **Read-Only role** is for accountants, consultants, or the owner's spouse who wants to check in without touching anything.
- **Delete is restricted** to Owner/Admin because deleted data cannot be recovered (soft-delete under the hood, but UI-invisible).

---

## 10. Data Model / Domain Model

### Core Entities

```
┌─────────────┐     ┌──────────┐     ┌──────────┐
│ Dealership   │────<│ User     │────<│ Role     │
│              │     │          │     │          │
│ id           │     │ id       │     │ id       │
│ name         │     │ name     │     │ name     │
│ address      │     │ email    │     │ permissions│
│ phone        │     │ phone    │     └──────────┘
│ timezone     │     │ role_id  │
│ hours_json   │     │ dealer_id│
│ settings_json│     │ status   │
│ plan_id      │     │ invite_at│
│ created_at   │     │ last_active│
└─────────────┘     └──────────┘

┌──────────────┐     ┌──────────────┐
│ Vehicle      │     │ VehicleEvent │
│              │     │              │
│ id           │     │ id           │
│ dealer_id    │     │ vehicle_id   │
│ vin          │     │ event_type   │
│ year         │     │ data_json    │
│ make         │     │ created_at   │
│ model        │     │ (price_change,│
│ trim         │     │  status_change│
│ mileage      │     │  photo_added) │
│ color        │     └──────────────┘
│ price        │
│ floor_price  │
│ status       │
│ photos_json  │
│ description  │
│ source       │
│ created_at   │
│ updated_at   │
└──────────────┘

┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│ Customer     │────<│ Lead         │────<│ LeadEvent    │
│              │     │              │     │              │
│ id           │     │ id           │     │ id           │
│ dealer_id    │     │ customer_id  │     │ lead_id      │
│ first_name   │     │ dealer_id    │     │ event_type   │
│ last_name    │     │ assigned_to  │     │ user_id      │
│ phone        │     │ source       │     │ data_json    │
│ email        │     │ status       │     │ created_at   │
│ address      │     │ score        │     └──────────────┘
│ tags_json    │     │ vehicle_ids  │
│ consent_sms  │     │ created_at   │
│ consent_sms_at│    │ updated_at   │
│ consent_method│    │ lost_reason  │
│ opted_out    │     └──────────────┘
│ opted_out_at │
│ created_at   │     ┌──────────────┐
│ merged_into  │     │ Conversation │
└──────────────┘     │              │
                     │ id           │
┌──────────────┐     │ lead_id      │
│ Message      │────>│ customer_id  │
│              │     │ dealer_id    │
│ id           │     │ channel      │
│ conversation_id│   │ status       │
│ sender_type  │     │ created_at   │
│ sender_id    │     └──────────────┘
│ channel      │
│ direction    │     ┌──────────────┐
│ content      │     │ Appointment  │
│ content_type │     │              │
│ metadata_json│     │ id           │
│ ai_generated │     │ lead_id      │
│ delivered_at │     │ customer_id  │
│ read_at      │     │ assigned_to  │
│ created_at   │     │ scheduled_at │
└──────────────┘     │ type         │
                     │ status       │
┌──────────────┐     │ outcome      │
│ Task         │     │ notes        │
│              │     │ reminded     │
│ id           │     │ created_at   │
│ lead_id      │     └──────────────┘
│ assigned_to  │
│ type         │     ┌──────────────┐
│ due_at       │     │FollowUpSeq   │
│ status       │     │              │
│ notes        │     │ id           │
│ created_at   │     │ dealer_id    │
│ completed_at │     │ name         │
└──────────────┘     │ steps_json   │
                     │ trigger      │
┌──────────────┐     │ active       │
│ AISuggestion │     └──────────────┘
│              │
│ id           │     ┌──────────────┐
│ lead_id      │     │ FollowUpStep │
│ type         │     │              │
│ suggestion   │     │ id           │
│ confidence   │     │ sequence_id  │
│ accepted     │     │ lead_id      │
│ created_at   │     │ step_number  │
└──────────────┘     │ channel      │
                     │ content      │
┌──────────────┐     │ scheduled_at │
│ AuditEvent   │     │ sent_at      │
│              │     │ status       │
│ id           │     └──────────────┘
│ dealer_id    │
│ user_id      │     ┌──────────────┐
│ action       │     │ Integration  │
│ entity_type  │     │              │
│ entity_id    │     │ id           │
│ before_json  │     │ dealer_id    │
│ after_json   │     │ type         │
│ ip_address   │     │ config_json  │
│ created_at   │     │ status       │
└──────────────┘     │ last_sync_at │
                     │ error_log    │
┌──────────────┐     └──────────────┘
│ CallLog      │
│              │     ┌──────────────┐
│ id           │     │ Campaign     │
│ lead_id      │     │              │
│ user_id      │     │ id           │
│ direction    │     │ dealer_id    │
│ phone_from   │     │ name         │
│ phone_to     │     │ type         │
│ duration_sec │     │ status       │
│ outcome      │     │ audience_json│
│ recording_url│     │ content_json │
│ created_at   │     │ sent_count   │
└──────────────┘     │ created_at   │
                     └──────────────┘
```

### Database Strategy

**Relational database (PostgreSQL):** All entities above. PostgreSQL handles the structured data, relationships, indexing, and query patterns this product needs. Multi-tenant via `dealer_id` on every table.

**Do we need a vector database?**

**Short answer: Not for MVP or V1. Probably useful in V2, but scoped narrowly.**

**What would go in vector storage (V2):**

- Conversation embeddings for semantic search ("find all conversations where someone mentioned a trade-in")
- Vehicle descriptions embedded for AI-powered "find me something like X" matching
- Customer interaction patterns for similarity-based lead scoring

**What should NOT go in vector storage:**

- Structured data (leads, vehicles, messages) — PostgreSQL handles this fine
- Anything that needs exact-match queries, joins, or aggregation
- Audit logs — these need deterministic, exact retrieval

**For MVP/V1, the AI chat agent can work with:**

- Structured inventory data passed directly as context to the LLM (tool calls / function calls)
- PostgreSQL full-text search for conversation history
- Simple keyword/filter-based retrieval — no embeddings needed

**Assumption:** A typical small dealer has 50–150 vehicles. This fits easily in a single LLM context window as a structured JSON array. No RAG pipeline needed for inventory lookup — just pass it directly.

---

## 11. AI / Agent Design

### Philosophy: AI as a Safety Net, Not a Replacement

The AI should function like a very competent receptionist who works 24/7, never forgets a lead, always responds instantly, and knows the inventory cold — but who immediately connects the customer with a human when anything substantive or nuanced comes up.

### Rules-Based vs. AI-Driven

| Function                             | Approach                           | Rationale                                      |
| ------------------------------------ | ---------------------------------- | ---------------------------------------------- |
| Greeting and initial engagement      | AI-driven (LLM)                    | Natural conversation, personalized             |
| Inventory lookups ("Do you have X?") | Rules-based with AI presentation   | Query inventory DB, AI formats response        |
| Lead qualification questions         | AI-driven with guardrails          | Natural follow-up, but structured data capture |
| Follow-up message content            | AI-generated, template-constrained | Personalized but within approved patterns      |
| Lead scoring                         | Rules-based initially, ML later    | Simple signal-based scoring for MVP/V1         |
| Appointment scheduling               | Rules-based                        | Deterministic calendar operations              |
| Escalation triggers                  | Rules-based with AI override       | Clear thresholds, but AI can escalate early    |
| Pricing / deal negotiation           | **Never AI**                       | Always human                                   |
| Trade-in valuation                   | **Never AI**                       | Always human (or explicit API integration)     |
| Financing pre-approval               | **Never AI**                       | Always human                                   |
| Compliance disclosures               | Rules-based (templated)            | No room for AI improvisation                   |
| Consent collection                   | Rules-based                        | Exact legal language, deterministic            |

### Where AI Genuinely Adds Value

1. **Instant, natural-language engagement** — vastly better than static forms or chatbot decision trees
2. **Inventory-aware answers** — "Yes, we have 3 SUVs under $25K: [specific vehicles with details]"
3. **Contextual follow-up messages** — "Hi James, I noticed you were looking at the 2021 Accord. We just reduced the price by $500 — want to come see it?"
4. **Conversation summarization** — for managers reviewing lead activity, AI summarizes long conversations into 2-sentence briefs
5. **Anomaly detection** — "Lead from CarGurus, asked about financing, mentioned buying this week — flagging as HOT"

### What Should Never Be Fully Autonomous

| Action                                      | Why Not Autonomous           |
| ------------------------------------------- | ---------------------------- |
| Quoting a specific price below listed price | Legal and financial risk     |
| Making promises about vehicle condition     | Liability risk               |
| Committing to trade-in values               | Requires physical inspection |
| Sharing customer financial information      | Privacy violation            |
| Sending messages after customer opt-out     | TCPA violation               |
| Deleting or modifying customer records      | Audit risk                   |
| Making credit/financing commitments         | Regulatory risk              |
| Sharing personal info of other customers    | Privacy violation            |

### When to Require Human Approval

- First-ever outbound SMS to a new lead (unless consent was captured in chat)
- Any message that references pricing below listed price
- Re-engagement campaigns to leads older than 90 days
- Bulk message sending (campaigns)
- Changing a lead's assigned rep

### Agent-to-Human Handoff Design

**Triggers for handoff:**

1. Customer explicitly requests a person ("Can I talk to someone?")
2. Customer asks about pricing negotiation ("What's the best price you can do?")
3. Customer asks about financing details ("What rates do you offer?")
4. Customer asks about trade-in valuation ("How much for my car?")
5. AI confidence drops below threshold (can't answer the question)
6. Lead scores "hot" based on signals
7. Conversation exceeds 8 back-and-forth messages without appointment booking

**Handoff flow:**

1. AI tells customer: "Let me connect you with [Rep Name] who can help with that. They'll reach out shortly!"
2. System creates a high-priority task for the assigned rep
3. Push notification + SMS alert sent to rep
4. Rep opens conversation and sees: full chat history, AI-generated summary, customer's vehicle interest, suggested next action
5. Rep continues conversation in the same channel (chat or SMS)
6. If rep doesn't respond within 15 minutes, escalation alert goes to manager

### Conversation Memory

**Within session:** Full conversation context maintained via the LLM's context window. Each message is appended to the thread.

**Across sessions (return visitors):** Cookie-based identification matches the visitor to their existing customer record. AI loads: last conversation summary, vehicle interests, lead status, and last contact date.

**Cross-channel:** If a customer starts on web chat and later gets an SMS, the system maintains one conversation record. The AI (or human) can reference: "I see you were asking about the Accord on our website earlier — still interested?"

### Is RAG Necessary?

**For MVP/V1: No.** Here's why:

- Inventory data for a small dealer (50–150 vehicles) fits easily in a tool call or system prompt as structured JSON
- Dealership FAQ/policies can be included as a static context document (<2K tokens)
- There are no large document corpuses to search

**For V2, light RAG may help:**

- Searching across thousands of past conversations for patterns
- Matching customer preferences to inventory using semantic similarity
- Powering a "knowledge base" of dealership-specific policies and scripts

**Recommendation:** Skip RAG entirely for MVP/V1. Use direct context injection and tool calling. Evaluate RAG need in V2 based on actual data volumes.

### Guardrails and Evals

**Guardrails (hard constraints):**

- AI never fabricates inventory — every vehicle mentioned must exist in the database
- AI never quotes a price below the listed price (and never below floor price)
- AI always discloses its AI status on first interaction
- AI never shares customer PII with other customers
- AI never continues conversation after STOP/opt-out
- AI declines to answer questions about vehicle condition details it doesn't have ("I'd recommend coming in to inspect it — I can set that up for you")
- AI responses are rate-limited (no more than 3 messages without customer response)

**Evals (ongoing quality monitoring):**

- Weekly review of 10% random conversation transcripts (human review)
- Track: hallucination rate, escalation rate, customer satisfaction signals (conversation length, outcome)
- Flag any conversation where AI mentioned a vehicle not in inventory
- Monitor response relevance scores using automated eval pipeline
- Track appointment conversion rate from AI-handled vs human-handled conversations

### Agent Roles

**1. Customer-Facing Web Chat Agent**

- Personality: Friendly, helpful, knowledgeable about inventory
- Capabilities: Answer inventory questions, qualify leads, capture contact info, schedule appointments, escalate to human
- Constraints: Never negotiate, never promise unavailable inventory, always disclose AI status

**2. Follow-Up Agent (Background)**

- Generates personalized follow-up messages based on conversation context and vehicle interest
- Runs on schedule (not real-time)
- Messages are sent automatically but logged for human review
- Pauses on customer response or opt-out

**3. Manager Insight Agent (V1)**

- Generates daily/weekly summaries: "This week: 42 leads, avg response time 3 min, 12 appointments, 8 showed, 5 deals. CarGurus leads converting 2x better than website forms."
- Flags anomalies: "Rep C hasn't logged in for 2 days" / "Lead volume dropped 40% week-over-week"
- Available as a conversational interface in the manager dashboard

**4. Campaign/Social Assistant (V2)**

- Suggests campaigns: "You have 150 past leads who asked about trucks — run a re-engagement text?"
- Drafts campaign messages
- Analyzes campaign performance

**5. Reporting Assistant (V2)**

- Natural-language query interface: "How many leads did we get from CarGurus last month?" / "What's our average time to first contact?"
- Translates to SQL/data queries under the hood

---

## 12. Channel Strategy

### Channel Analysis

| Channel                      | Day-1 Necessity | Complexity  | Best Use Case                                             | Risks                                               | Recommendation                     |
| ---------------------------- | --------------- | ----------- | --------------------------------------------------------- | --------------------------------------------------- | ---------------------------------- |
| **Website Chat**             | **Critical**    | Low         | First contact, lead capture, instant AI engagement        | Requires widget embed on dealer site                | **MVP — Build first**              |
| **SMS (Twilio)**             | **Critical**    | Medium      | Follow-up, appointment reminders, rep-to-customer texting | TCPA compliance, 10DLC registration                 | **MVP — Core channel**             |
| **Email**                    | **Critical**    | Low         | Follow-up sequences, longer-form communication, receipts  | Deliverability, spam folder risk                    | **MVP — Essential**                |
| **Phone/Click-to-Call**      | High            | High        | Closing, complex questions, customer preference           | Call recording laws, VoIP setup, cost               | **V1 — Log calls; V2 — VoIP**      |
| **Facebook Lead Ads**        | High            | Medium      | Auto-import leads from FB ad campaigns                    | API changes, permission scoping                     | **V1 — High ROI integration**      |
| **Facebook Messenger**       | Medium          | Medium-High | Respond to FB Marketplace inquiries                       | FB API complexity, approval process                 | **V1/V2**                          |
| **Instagram DMs**            | Low             | Medium-High | Younger demographic, visual vehicle showcase              | Limited API, lower volume for small dealers         | **V2**                             |
| **WhatsApp**                 | Low (US market) | Medium      | Minimal in US, relevant for specific demographics         | WhatsApp Business API cost, low adoption in US auto | **V2 or skip**                     |
| **Google Business Messages** | Low             | Medium      | Local search inquiries                                    | Google has deprecated/changed this multiple times   | **Defer — unstable platform**      |
| **Review Channels**          | Medium          | Low         | Reputation management, review solicitation                | Responding to reviews requires care                 | **V1 — Automated review requests** |

### Day-1 Channel Stack (MVP)

1. **Website Chat Widget** — AI-powered, embedded on dealer website
2. **SMS via Twilio** — outbound and inbound, with TCPA consent management
3. **Email via SendGrid** — transactional and follow-up emails

This covers 80%+ of customer communication for a small independent dealer. The remaining channels (phone, social) can be handled via manual processes initially and integrated in V1/V2.

### SMS Compliance Architecture (Critical)

Given TCPA requirements:

- Every outbound SMS requires prior express written consent
- Consent must be documented: timestamp, method (web form, keyword opt-in, verbal with recording), exact language shown
- Opt-out must be processed immediately (honor "STOP," "UNSUBSCRIBE," "CANCEL," etc.)
- 10DLC registration required for A2P messaging (Twilio handles this, but dealership must provide business info)
- After April 2025: must accept opt-out in any reasonable format, not just keywords
- Records must be retained for defense against claims

**System implementation:**

- `consent_sms` boolean + `consent_sms_at` timestamp + `consent_method` text on Customer record
- Consent captured via: web chat widget checkbox, SMS keyword response, or manual logging
- All SMS opt-in language stored as part of audit record
- STOP/opt-out keywords detected and processed automatically — customer flagged, future messages blocked
- Admin can view consent audit trail for any customer

---

## 13. UI / UX Strategy

### Design Principles

1. **Zero training required.** If a car salesperson can't figure out how to use it in their first 10 minutes, the design has failed.
2. **Mobile-first.** Reps are on the lot, in the office, at home. The primary interface will be used on phones 60%+ of the time.
3. **Minimum clicks to maximum action.** Every primary workflow (respond to a lead, check today's appointments, view the pipeline) must be accessible in 1–2 taps.
4. **Information density without clutter.** Show what matters. Hide what doesn't. Progressive disclosure — details on demand.
5. **The AI should be invisible until useful.** It's not a chatbot UI for the dealer — it's background automation that surfaces only when it needs attention.
6. **Familiar patterns.** The conversation timeline should feel like iMessage. The lead board should feel like a Kanban board. The dashboard should feel like checking the weather app.
7. **Notifications are the primary UI.** For a busy salesperson, the push notification that says "New hot lead: James wants to see the Accord tonight" IS the product. The dashboard is secondary.
8. **No dark patterns.** No hiding important actions behind menus. No confusing upsell modals. No punishing complexity.

### What Should Be Visible Immediately On Login

**For Sales Reps (mobile-optimized):**

- "Your Tasks Today" — list of follow-ups due, sorted by priority
- "New Leads" — leads assigned to you that haven't been contacted
- "Active Conversations" — threads with recent customer activity
- Quick-action button: "Send Message"

**For Managers/Owners (dashboard):**

- Today's numbers: new leads, contacted, appointments, pending
- Uncontacted leads (with time-since-arrival showing urgency, turning red after SLA)
- Team activity feed (who did what in the last hour)
- This week/month pipeline summary

### 1-Click Actions (Always Accessible)

| Action              | Context                           | Implementation                                         |
| ------------------- | --------------------------------- | ------------------------------------------------------ |
| Reply to a customer | From notification or conversation | Tap notification → conversation opens → type reply     |
| Call a customer     | From lead record or conversation  | Tap phone icon → native dialer opens                   |
| Log a call outcome  | After call ends                   | Pop-up: "How did it go?" → Tap outcome button          |
| Set appointment     | From conversation                 | Tap calendar icon → pick date/time → confirmation sent |
| Reassign a lead     | From lead card                    | Long-press → "Reassign" → pick rep                     |
| Mark lead status    | From lead card                    | Swipe or tap status → pick new status                  |

### Reducing Cognitive Load

- **Default smart views** instead of requiring filter configuration. "My Leads Today," "Hot Leads," "Needs Follow-Up" are pre-built.
- **Color-coded urgency.** Green (on track), yellow (needs attention soon), red (SLA breached / overdue).
- **Badge counts** on navigation items show pending actions.
- **Empty states are helpful.** If there are no overdue tasks, show "You're all caught up!" instead of a blank screen.
- **One conversation, one screen.** Don't make users switch tabs between chat, SMS, and email for the same customer.

### Mobile-First vs. Desktop-First

**Recommendation: Mobile-first, desktop-enhanced.**

Reps will use this on their phones 70% of the time. The mobile experience must be excellent — fast loading, large tap targets, swipe gestures. The desktop experience adds: larger dashboards, side-by-side conversation + lead detail view, bulk actions, and reporting. Build mobile-first components and enhance for desktop using responsive design.

### Screen-by-Screen Outline

**1. Login Screen**

- Email + password (or magic link)
- "Remember me" on trusted devices
- Dealership logo displayed

**2. Home / Dashboard (Manager View)**

- Top bar: dealership name, notification bell (with badge count), user avatar
- Key metrics row: New Leads | Contacted | Appointments Today | Response Time Avg
- "Needs Attention" section: leads past SLA, unread customer replies, upcoming appointments
- "Team Activity" feed: chronological list of recent actions by all team members
- Quick filters: Today, This Week, This Month

**3. Home / My Day (Rep View)**

- Today's tasks (follow-ups due, sorted by priority)
- My new leads (uncontacted, with timer showing how long they've been waiting)
- My active conversations (sorted by last activity)
- Floating "+" button for manual lead creation

**4. Lead Board (Kanban)**

- Columns: New → Contacted → Appointment Set → Showed → Negotiating → Sold → Lost
- Each card: customer name, vehicle interest, assigned rep, last activity, lead score indicator
- Drag-and-drop between columns (desktop) or tap-to-change-status (mobile)
- Filter by: rep, source, date range, score

**5. Lead Detail**

- Header: customer name, phone (tap to call), email (tap to email), lead score badge
- Tabs: Conversation | Details | Activity | Notes
- Conversation tab: unified timeline (all channels, chronological)
- Details tab: contact info, vehicle interests, consent status, tags
- Activity tab: all system events (assignments, status changes, automated messages)
- Notes tab: internal-only notes from staff
- Action bar (bottom): Reply | Call | Schedule | Assign | Status

**6. Conversation View**

- iMessage-style thread
- Messages color-coded: customer (gray, left), rep (blue, right), AI (purple, right with "AI" badge)
- System events shown as subtle inline cards (appointment scheduled, status changed)
- Input bar at bottom: text field + send button + attachment (vehicle card) + template picker
- "AI suggested reply" bubble appears above input field when relevant

**7. Inventory View**

- Grid/list toggle
- Search/filter: make, model, year range, price range, status
- Each card: photo, year/make/model, price, status badge, inquiry count
- Tap for detail: full vehicle info, price history, list of leads who asked about it

**8. Appointments View**

- Calendar view (day/week)
- Each slot: customer name, vehicle interest, assigned rep, status (confirmed/pending/no-show)
- Tap for detail and actions (confirm, cancel, reschedule, log outcome)

**9. Reports View (Manager/Owner)**

- Pre-built report cards: Lead Volume, Response Time, Conversion Funnel, Rep Performance, Source ROI
- Each card expandable to full detail
- Date range picker
- Export button (CSV)

**10. Settings**

- Tabbed: Dealership Profile | Team Members | AI Configuration | Follow-Up Sequences | Integrations | Billing | Notifications

### Onboarding Experience

**Goal: Dealership fully operational in 30 minutes or less.**

1. **Sign up** (2 min): Name, email, dealership name, phone → account created
2. **Setup wizard** (10 min):
   - Step 1: "Add your dealership info" (address, hours, logo)
   - Step 2: "Invite your team" (enter emails, assign roles)
   - Step 3: "Connect your inventory" (CSV upload or enter a feed URL)
   - Step 4: "Set up your texting number" (Twilio number provisioned automatically — just pick an area code)
   - Step 5: "Install the chat widget" (copy-paste a script tag — or we email their web developer)
3. **Guided tour** (5 min): Interactive walkthrough of: lead board, conversation view, sending a test message
4. **Go live** (immediate): AI chat widget is active, leads start flowing in

**Key principle:** The wizard should be skippable. If the owner just wants to start and configure later, let them. Don't block them behind required setup steps.

### Notification Experience

**Push notifications (browser/mobile):**

- "🔥 Hot Lead: James asked about the 2021 Accord and wants to visit today"
- "⏰ Sarah has been waiting 20 minutes with no response"
- "📅 Appointment with Mike in 1 hour"
- "✅ Lisa booked an appointment from a web chat lead"

**Daily digest (email/push, configurable):**

- "Today: 6 new leads, 4 auto-responded by AI, 2 appointments booked. 1 lead needs attention."

**Weekly report (email to owner/manager):**

- Metrics summary, comparison to last week, highlights and flags

---

## 14. Reporting, Analytics, Audit, and Tracking

### Activity and Action Logging

**Every action is logged automatically. No manual logging required from users.**

| Log Category      | What's Captured                                                                           | Storage                                               |
| ----------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Message logs      | Every SMS, email, and chat message (content, timestamp, sender, channel, delivery status) | Messages table                                        |
| AI action logs    | Every AI response, suggestion, escalation decision (with reasoning)                       | AuditEvent table with `entity_type=ai_action`         |
| User action logs  | Login, lead view, status change, assignment, message sent, setting changed                | AuditEvent table                                      |
| Escalation logs   | Every AI-to-human handoff (trigger reason, response time, outcome)                        | AuditEvent + EscalationEvent                          |
| System event logs | Integration syncs, job runs, errors, downtime                                             | System log (separate, not in main DB for performance) |

### Key Dashboards

**Dashboard 1: Lead Pipeline (Default for managers)**

- Total leads this period (day/week/month)
- Leads by source (pie chart: website, CarGurus, Facebook, walk-in, phone, other)
- Leads by status (funnel: New → Contacted → Appointment → Showed → Sold → Lost)
- Average time to first contact (target: <5 min)
- Leads not yet contacted (with timer showing urgency)

**Dashboard 2: Rep Performance (Manager view)**

- Table: Rep Name | Leads Assigned | Contacted | Appointments Booked | Shows | Deals Closed | Response Time Avg | Active Tasks
- Comparison bars for quick visual comparison
- Drill-down: click rep name → see their individual lead list and activity

**Dashboard 3: Conversion Metrics (Owner view)**

- Lead → Contact rate (%)
- Contact → Appointment rate (%)
- Appointment → Show rate (%)
- Show → Close rate (%)
- Overall lead → Close rate (%)
- Trend lines (week over week)

**Dashboard 4: AI Performance (Admin view)**

- Conversations handled by AI without human intervention
- AI escalation rate (what % of conversations needed human handoff)
- AI-originated appointments (appointments where AI booked or initiated)
- Average conversation length (AI-only vs. AI+human)
- Customer satisfaction signals (did customer disengage? did they continue?)

**Dashboard 5: Channel Effectiveness**

- Response rate by channel (SMS vs. email vs. chat)
- Appointment booking rate by channel
- Opt-out rate by channel
- Message volume by channel over time

### Compliance-Related Logging

| Requirement               | Implementation                                                       |
| ------------------------- | -------------------------------------------------------------------- |
| SMS consent records       | Stored on customer record with timestamp, method, and language shown |
| Opt-out processing        | Automated, logged with timestamp, reason keyword stored              |
| Message content retention | All messages retained in database, encrypted at rest                 |
| User action audit trail   | Every action logged with user ID, timestamp, IP, action type         |
| Data access logging       | Read access to customer PII logged for sensitive operations          |
| Retention policy          | 2-year minimum retention; configurable per dealership                |

### Export and Audit-Readiness

- All reports exportable to CSV
- Full audit log exportable with date range and entity type filters
- Customer data exportable per individual (for data subject requests)
- API endpoint for programmatic data access (V2)

---

## 15. Integration Strategy

### Integration Priority

| Integration                     | Phase | Sync Model                             | Complexity                |
| ------------------------------- | ----- | -------------------------------------- | ------------------------- |
| **Twilio (SMS)**                | MVP   | Real-time (webhooks)                   | Low — well-documented API |
| **SendGrid (Email)**            | MVP   | Real-time (API + webhooks)             | Low                       |
| **Dealership website (widget)** | MVP   | Embed (JS script tag)                  | Low                       |
| **Inventory feed (CSV/URL)**    | MVP   | Scheduled pull (hourly)                | Low-Medium                |
| **Google Calendar**             | V1    | OAuth + API                            | Medium                    |
| **Facebook Lead Ads**           | V1    | Webhook (FB sends leads)               | Medium                    |
| **Frazer DMS**                  | V1    | File export/import (Frazer has no API) | Medium-High               |
| **DealerCenter DMS**            | V1    | API (DealerCenter has basic API)       | Medium                    |
| **Facebook Messenger**          | V2    | API (Meta Messenger Platform)          | High                      |
| **Twilio Voice (VoIP)**         | V2    | Real-time                              | Medium                    |
| **Zapier**                      | V2    | Webhook-based triggers/actions         | Medium                    |
| **Public API**                  | V2    | REST API                               | Medium                    |

### API-First Strategy

Our system is the **source of truth for engagement data** (conversations, lead status, follow-ups, AI interactions). The DMS remains the **source of truth for deal data** (contracts, financing, title, accounting).

The integration pattern:

1. **Leads originate in our system** (captured from web chat, SMS, Facebook) and may sync TO the DMS
2. **Inventory originates in the DMS** and syncs FROM the DMS to our system
3. **Deal outcomes originate in the DMS** and sync FROM the DMS to update lead status (lead → sold)
4. **Customer records exist in both** — we sync carefully with dedup logic

### Deduplication Strategy

When a new lead arrives:

1. Check phone number against existing customers (exact match)
2. Check email against existing customers (exact match)
3. If match found: link new lead to existing customer, append to conversation timeline
4. If no match: create new customer record
5. When DMS sync imports customer data: match on phone/email, merge if duplicate found
6. Manual merge tool available for managers

### Source of Truth Decisions

| Data                  | Source of Truth                              | Sync Direction                     |
| --------------------- | -------------------------------------------- | ---------------------------------- |
| Customer contact info | Our system (most current from conversations) | Push to DMS periodically           |
| Vehicle inventory     | DMS / inventory feed                         | Pull into our system               |
| Vehicle pricing       | DMS / inventory feed                         | Pull into our system               |
| Conversation history  | Our system (authoritative)                   | Not synced to DMS                  |
| Lead status           | Our system                                   | Push status updates to DMS         |
| Deal information      | DMS                                          | Pull deal outcomes into our system |
| Consent records       | Our system (authoritative for compliance)    | Not synced                         |

### Frazer Integration Specifics

Frazer does not have a public API. Integration options:

1. **File-based export/import:** Frazer can export inventory and customer data as CSV/delimited files. Schedule a daily export from Frazer, upload to our system.
2. **Screen scraping (Hosted Frazer):** Hosted Frazer is web-based, potentially accessible for data extraction — but fragile and not recommended.
3. **Sidekick app data:** Frazer's mobile app may have data accessible — needs investigation.
4. **Manual CSV upload:** The simplest and most reliable approach for MVP. Dealer exports from Frazer, uploads to our system. Takes 2 minutes.

**Recommendation for MVP:** Manual CSV import for inventory. Automated daily if the dealer can set up a scheduled Frazer export to a shared folder. Target API integration only if Frazer releases one (unlikely near-term given their G2 profile hasn't been active in over a year).

---

## 16. Competitor Analysis

### Competitive Matrix

| Competitor           | Target Segment              | Pricing (approx/mo) | Core Strength                                    | Key Weakness                                                         | AI Capabilities                                | UI/UX Quality                       | Gap for Us                                                                                 |
| -------------------- | --------------------------- | ------------------- | ------------------------------------------------ | -------------------------------------------------------------------- | ---------------------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------ |
| **Frazer**           | Small independent, BHPH     | $119–$199           | Affordable all-in-one DMS, 19K+ dealers          | No real CRM, no AI, no chat, no engagement layer, no API             | None                                           | Dated (Windows-era aesthetic)       | **Massive** — they have the DMS, we provide the engagement layer they're missing           |
| **DealerCenter**     | Small independent           | $200–$400+          | Cloud-based DMS + basic CRM, 22K+ dealers        | CRM is basic, AI is minimal, engagement automation limited           | Basic                                          | Functional but not modern           | **Large** — similar to Frazer, we complement their DMS                                     |
| **AutoRaptor**       | Independent, BHPH           | $500–$1,500         | Strong CRM, AI sales assistant, good follow-up   | No DMS, pricing getting expensive for small dealers, no public API   | Yes — AI sales assistant, 24/7 lead response   | Good — clean and usable             | **Moderate** — we compete directly but at lower price with better AI/UX                    |
| **Selly Automotive** | Independent, BHPH           | $300–$900           | Mobile-first, simple, affordable                 | Limited AI, basic automation, less feature depth                     | Basic AI automation                            | Good — mobile-native                | **Moderate** — we compete on AI depth and unified engagement                               |
| **DriveCentric**     | Mid-market, franchise       | $800–$2,000+        | Modern UI, strong AI automation, video messaging | Expensive, targeting larger dealers, may be overbuilt for small lots | Advanced — AI BDC agent, personalized outreach | Excellent — modern, mobile-friendly | **Small** — they're moving upmarket, leaving small dealers behind                          |
| **VinSolutions**     | Mid-large franchise         | $1,000–$3,000+      | Deep OEM integration, Cox Automotive ecosystem   | Way too complex and expensive for small independents                 | AI-powered lead scoring, analytics             | Moderate — functional but complex   | **Large** — they ignore small independents                                                 |
| **Tekion**           | Large franchise, enterprise | $2,000+             | Cloud-native modern DMS, deep AI integration     | Enterprise-only, not accessible to small dealers                     | Advanced                                       | Excellent                           | **N/A** — different market entirely                                                        |
| **Matador AI**       | All dealership sizes        | Custom pricing      | Best-in-class conversational AI, omnichannel     | Not a CRM — engagement/messaging layer only, must pair with CRM      | Excellent — AI sales and service agents        | Good                                | **Direct competitor model** — but they target larger dealers and pricing isn't transparent |
| **Podium**           | SMBs across industries      | $400–$1,200         | Review management, texting, payments, AI chatbot | Not automotive-specific, no inventory integration, no deal tracking  | Jerry AI chatbot                               | Good                                | **Moderate** — generic tool; we're automotive-native                                       |
| **Kenect**           | Dealerships                 | Custom              | Communication platform, digital receptionist, AI | Not a CRM, limited lead management                                   | AI chatbots, service automation                | Good                                | **Moderate** — we offer more complete lead lifecycle                                       |

### Key Competitive Insights

**The "CRM vs. Engagement Layer" split:** The market is bifurcating. Traditional tools (Frazer, DealerCenter) own the DMS/deal-processing layer. Newer tools (Matador, Podium, Kenect) own the engagement/messaging layer. CRM tools (AutoRaptor, Selly, DriveCentric) try to own both but are moving upmarket. There is an opportunity to build the best-in-class engagement layer for small independents that sits on top of existing DMS tools.

**AutoRaptor is our most direct competitor** for the independent market, but at $500–$1,500/month with no API, there's room to undercut on price while offering better AI and a more modern UX.

**Matador AI is the model to study** for AI-native engagement, but they target larger dealers and likely aren't pricing for the $200–$400/month independent market.

---

## 17. Open-Source / Build-vs-Buy Analysis

| Tool/Platform             | What It Offers                                                           | Can We Reuse?                    | Risk of Depending On It                                                     | Recommendation                                                                                                 |
| ------------------------- | ------------------------------------------------------------------------ | -------------------------------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| **Supabase**              | Hosted PostgreSQL, auth, realtime subscriptions, edge functions, storage | **Yes — strong foundation**      | Low risk (open-source, self-hostable fallback)                              | **Use as primary backend** — auth, database, realtime, storage. Eliminates massive backend boilerplate.        |
| **EspoCRM**               | Open-source CRM framework (PHP/MariaDB)                                  | Architecture inspiration only    | High risk — PHP codebase, different tech stack, would need major adaptation | **Do not adopt** — learn from their data model and permission system, build custom                             |
| **Krayin CRM**            | Laravel-based open-source CRM                                            | Architecture inspiration only    | High risk — PHP/Laravel, not aligned with Next.js stack                     | **Do not adopt** — inspect their pipeline/lead model for ideas                                                 |
| **Odoo**                  | Massive open-source ERP/CRM                                              | Module structure inspiration     | Very high risk — Python, massive codebase, community edition limitations    | **Do not adopt** — too heavy for our use case                                                                  |
| **ERPNext**               | Open-source ERP (Python/Frappe)                                          | None practically                 | Very high risk — wrong paradigm for engagement-focused SaaS                 | **Do not adopt**                                                                                               |
| **NocoDB**                | Open-source Airtable alternative                                         | Could use as internal admin tool | Medium risk — adds dependency for limited value                             | **Skip** — Supabase dashboard covers admin needs                                                               |
| **LangChain / LangGraph** | AI agent orchestration framework                                         | **Potentially for agent design** | Medium risk — fast-moving, API changes                                      | **Consider for V1** — useful for multi-step AI workflows, but evaluate if simple prompt chains suffice for MVP |
| **Vercel AI SDK**         | React hooks for LLM streaming, tool calling                              | **Yes — directly applicable**    | Low risk — well-maintained, Vercel ecosystem                                | **Use** — excellent for streaming chat UI and tool integration                                                 |
| **Shadcn/UI**             | React component library (Tailwind-based)                                 | **Yes — UI foundation**          | Low risk — copy-paste components, no dependency lock-in                     | **Use** — perfect for building clean UI fast with a small team                                                 |

### Build-vs-Buy Summary

| Component          | Decision                                             | Reasoning                                                        |
| ------------------ | ---------------------------------------------------- | ---------------------------------------------------------------- |
| Database & Auth    | **Buy (Supabase)**                                   | PostgreSQL + auth + realtime eliminates months of work           |
| Frontend framework | **Build (Next.js)**                                  | Already comfortable, industry standard                           |
| UI components      | **Buy (Shadcn/UI + Tailwind)**                       | Copy-paste, no lock-in, beautiful defaults                       |
| AI/LLM integration | **Build with tools (Vercel AI SDK + Anthropic API)** | Small, focused integration — not worth a heavy framework         |
| SMS                | **Buy (Twilio)**                                     | Industry standard, no reason to build                            |
| Email              | **Buy (SendGrid or Resend)**                         | Commodity service                                                |
| Chat widget        | **Build**                                            | Core differentiator — must own this completely                   |
| Hosting            | **Buy (Vercel + Supabase)**                          | Managed, scalable, fast deploys                                  |
| Job queue          | **Buy (Inngest or Trigger.dev)**                     | Serverless job queue — eliminates need for worker infrastructure |

---

## 18. Technical Architecture Recommendation

### Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│                    Vercel (Hosting)                   │
│                                                       │
│  ┌─────────────┐  ┌─────────────┐  ┌──────────────┐ │
│  │  Next.js     │  │  API Routes │  │  Edge        │ │
│  │  Frontend    │  │  (Backend)  │  │  Functions   │ │
│  │  (React/     │  │             │  │  (Widget,    │ │
│  │  Tailwind/   │  │  /api/*     │  │  Webhooks)   │ │
│  │  Shadcn)     │  │             │  │              │ │
│  └─────────────┘  └──────┬──────┘  └──────┬───────┘ │
└───────────────────────────┼────────────────┼─────────┘
                            │                │
        ┌───────────────────┼────────────────┼──────────┐
        │                   ▼                ▼          │
        │  ┌────────────────────────────────────────┐   │
        │  │         Supabase                        │   │
        │  │                                         │   │
        │  │  PostgreSQL   │  Auth    │  Realtime    │   │
        │  │  (all data)   │  (users) │  (live       │   │
        │  │               │          │   updates)   │   │
        │  │  Storage      │  Edge    │  Row-Level   │   │
        │  │  (files,      │ Functions│  Security    │   │
        │  │   photos)     │          │              │   │
        │  └────────────────────────────────────────┘   │
        └───────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────────────┐
        │   External Services                            │
        │                                                │
        │  Twilio ──── SMS (send/receive)                │
        │  SendGrid ── Email (send + inbound webhook)    │
        │  Anthropic ─ Claude API (AI chat + agents)     │
        │  Inngest ─── Background jobs (follow-ups,      │
        │              scheduled tasks, sync jobs)       │
        │  Vercel ──── Analytics, logging                 │
        └────────────────────────────────────────────────┘
```

### Stack Decisions

| Layer                      | Choice                                                                     | Why                                                                                             |
| -------------------------- | -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| **Frontend**               | Next.js 14+ (App Router) + React + Tailwind + Shadcn/UI                    | Fast development, SSR for dashboard, familiar stack                                             |
| **Backend**                | Next.js API Routes + Supabase Edge Functions                               | No separate backend server needed; API routes handle business logic                             |
| **Auth**                   | Supabase Auth (email/password + magic link)                                | Built-in, supports RBAC, handles sessions                                                       |
| **Database**               | Supabase PostgreSQL                                                        | Managed, scalable, Row-Level Security for multi-tenant isolation                                |
| **Realtime**               | Supabase Realtime                                                          | WebSocket-based live updates for conversations and dashboards                                   |
| **File Storage**           | Supabase Storage                                                           | Vehicle photos, documents                                                                       |
| **SMS**                    | Twilio                                                                     | Industry standard, 10DLC support, webhook-based inbound                                         |
| **Email**                  | Resend (or SendGrid)                                                       | Simple API, good deliverability, React email templates                                          |
| **AI/LLM**                 | Anthropic Claude API via Vercel AI SDK                                     | Best reasoning for customer-facing chat, tool calling support                                   |
| **Background Jobs**        | Inngest                                                                    | Serverless, durable workflows — perfect for follow-up sequences, scheduled syncs, reminder jobs |
| **Hosting**                | Vercel (frontend + API) + Supabase (DB + auth)                             | Managed, auto-scaling, no DevOps overhead                                                       |
| **Observability**          | Vercel Analytics + Sentry (error tracking) + PostHog (product analytics)   | Essential for a small team — find bugs fast, understand usage                                   |
| **Logging**                | Structured JSON logs via Pino → Vercel Logs (or Axiom for searchable logs) | Lightweight, searchable                                                                         |
| **Environment Separation** | Vercel preview environments + Supabase branching                           | PR previews with isolated DB branches                                                           |

### Multi-Tenant Design

**Approach: Shared database with Row-Level Security (RLS)**

Every table has a `dealer_id` column. Supabase RLS policies ensure that users can only access data belonging to their dealership. This is enforced at the database level — even if application code has a bug, the data is isolated.

```sql
-- Example RLS policy
CREATE POLICY "Users can only see their dealership's leads"
ON leads
FOR ALL
USING (dealer_id = (SELECT dealer_id FROM users WHERE id = auth.uid()));
```

**Why not separate databases per tenant?** For 2–3 developers, managing hundreds of database instances is operationally impractical. Shared DB with RLS gives us tenant isolation without operational burden. We can migrate to per-tenant databases later if scale demands it (unlikely for the first 500 dealerships).

### Security Basics

- HTTPS everywhere (Vercel handles TLS)
- Supabase Auth handles password hashing (bcrypt), session tokens, CSRF protection
- Row-Level Security enforces data isolation
- Environment variables for all secrets (never in code)
- API rate limiting on public endpoints (widget, webhooks)
- Input validation on all API routes (Zod schemas)
- SQL injection prevention (Supabase client library uses parameterized queries)
- XSS prevention (React's default escaping + Content Security Policy headers)
- CORS configured to allow only the dealership's domain for the chat widget
- Webhook signature verification for Twilio and SendGrid callbacks

---

## 19. Reliability, Safety, and Sustainability

### Retry and Idempotency

| Operation               | Retry Strategy                                                 | Idempotency                                                               |
| ----------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------- |
| SMS send (Twilio)       | 3 retries with exponential backoff                             | Idempotent via unique message ID — don't re-send if already delivered     |
| Email send (Resend)     | 3 retries with backoff                                         | Idempotent via unique message ID                                          |
| AI API call (Claude)    | 2 retries with backoff, fallback to canned response            | Safe to retry — same input produces acceptable output                     |
| Webhook processing      | At-least-once delivery; handler checks for duplicate event IDs | Idempotent webhook handlers — process event only if not already processed |
| Database writes         | Supabase handles retry at connection level                     | Use upserts where appropriate; unique constraints prevent duplicates      |
| Follow-up job execution | Inngest handles retries with configurable policy               | Job checks if message was already sent for this step before sending       |

### Failed Message Handling

If an SMS fails to send:

1. Log the failure with error reason (invalid number, carrier reject, rate limit)
2. Retry up to 3 times with backoff
3. If still failing: mark message as "failed" in timeline, alert the assigned rep
4. If the number is invalid: flag the customer record for manual review

If an email bounces:

1. Log the bounce reason (hard bounce vs. soft bounce)
2. Hard bounce: flag email address as invalid, stop future emails
3. Soft bounce: retry once, then flag

### Stale Inventory Handling

Problem: AI tells a customer a vehicle is available, but it was sold yesterday.

Mitigations:

1. Inventory sync runs at minimum every hour (configurable)
2. Vehicles marked as "sold" or "pending" in the DMS are immediately removed from AI's available inventory
3. AI response includes soft language: "Based on our current inventory, the 2021 Accord is available. I'd recommend confirming with our team — want me to set that up?"
4. If a customer asks about a vehicle not in inventory: "I don't see that specific vehicle in our current inventory, but let me check if we have something similar. What are you most looking for?"
5. Manual "mark as sold" button on vehicle card for instant removal from AI responses

### AI Fallback Paths

If the AI API (Claude) is down or slow:

1. **Timeout:** If no response in 8 seconds, show the customer: "I'm having a momentary issue. Let me connect you with our team directly." → capture contact info → route to rep
2. **Extended outage:** Chat widget switches to a simple lead capture form (name, phone, email, what are you looking for?) → lead is created and assigned normally
3. **Degraded mode:** If AI is up but producing low-quality responses, the system falls back to template-based responses for common questions

### Human Override Paths

- Any manager can override any AI decision (reassign lead, edit AI-generated message before send, pause follow-up sequence)
- Reps can take over any AI conversation at any time
- Owner can disable AI entirely for the dealership (switch to human-only mode)
- Follow-up sequences can be paused globally or per-lead

---

## 20. Risks, Failure Modes, and What Can Go Wrong

### Product Risks

| Risk                                                                 | Severity | Likelihood                  | Mitigation                                                                                                          |
| -------------------------------------------------------------------- | -------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| **AI says something wrong** (wrong price, phantom vehicle, bad info) | High     | Medium                      | Inventory grounding, guardrails, never-autonomous pricing, soft language, human oversight                           |
| **TCPA violation from automated SMS**                                | High     | Low (if designed correctly) | Consent tracking from day 1, automated opt-out, audit trail, legal review of consent language                       |
| **Dealers don't adopt because "another tool to learn"**              | High     | High                        | 15-min onboarding, zero-training UX, prove value in first week with automated daily report                          |
| **Reps resist because they see it as surveillance**                  | Medium   | High                        | Frame as "helps you sell more" not "watches you," show commission impact, make it genuinely faster than their phone |
| **Integration with Frazer/DealerCenter fails or is unreliable**      | Medium   | Medium                      | Start with manual CSV import, don't make integration a blocker, build for graceful degradation                      |

### Technical Risks

| Risk                                                | Severity | Likelihood | Mitigation                                                                                   |
| --------------------------------------------------- | -------- | ---------- | -------------------------------------------------------------------------------------------- |
| **Twilio costs scale faster than expected**         | Medium   | Medium     | Monitor SMS volume per dealer, set spending alerts, offer tiered plans                       |
| **AI API costs (Claude) are higher than projected** | Medium   | Medium     | Cache common responses, use lighter models for simple tasks, set per-dealer usage budgets    |
| **Supabase RLS performance at scale**               | Low      | Low        | RLS is well-optimized in PostgreSQL; add proper indexes; monitor query performance           |
| **Chat widget conflicts with dealer websites**      | Medium   | Medium     | Isolated iframe or shadow DOM, extensive testing across dealer site platforms, CSS isolation |

### Business Risks

| Risk                                                           | Severity | Likelihood | Mitigation                                                                                                |
| -------------------------------------------------------------- | -------- | ---------- | --------------------------------------------------------------------------------------------------------- |
| **AutoRaptor or DriveCentric drops pricing for small dealers** | High     | Low-Medium | Differentiate on AI quality and UX, not just price; build switching cost through conversation history     |
| **Small dealers have very high churn**                         | High     | High       | Prove ROI in month 1 (automated daily value reports), annual contract discounts, sticky conversation data |
| **Long sales cycle despite targeting small dealers**           | Medium   | Medium     | Self-serve signup, free trial (14 days), no contracts for monthly plan                                    |
| **Market too small or too price-sensitive**                    | High     | Medium     | Start with 30–100 vehicle dealers (sweet spot), prove unit economics, expand to larger dealers later      |

---

## 21. Success Metrics

### Metrics That Prove Product Value

| Metric                 | What It Measures                                      | Target (6 months)                                     |
| ---------------------- | ----------------------------------------------------- | ----------------------------------------------------- |
| **Lead response time** | Time from lead arrival to first response              | <2 minutes (AI-assisted) vs. industry avg of 2+ hours |
| **Contact rate**       | % of leads that receive at least one outreach attempt | >95% (current industry: ~33%)                         |
| **Appointment rate**   | % of contacted leads that book an appointment         | >15%                                                  |
| **Show rate**          | % of booked appointments that actually arrive         | >70% (vs. industry 50–60%)                            |
| **Leads recovered**    | Leads that would have been missed without the system  | Track explicitly — "AI-responded after hours" count   |
| **Rep efficiency**     | Leads managed per rep                                 | 30%+ increase in capacity                             |
| **Manager time saved** | Hours spent on manual reporting/oversight             | Reduce from 5+ hrs/week to <1 hr/week                 |

### Metrics That Prove Business Health

| Metric                              | Target (12 months)                                                  |
| ----------------------------------- | ------------------------------------------------------------------- |
| **Monthly recurring revenue (MRR)** | $20K+ (50+ dealerships × $400 avg)                                  |
| **Customer acquisition cost (CAC)** | <$500 per dealer                                                    |
| **Monthly churn rate**              | <5%                                                                 |
| **Net Promoter Score (NPS)**        | >50                                                                 |
| **Average revenue per dealer**      | $350–$500/month                                                     |
| **Time to value**                   | Dealer sees first AI-responded lead within 24 hours of signup       |
| **Activation rate**                 | >70% of signups complete setup and receive first lead within 7 days |

---

## 22. Recommended Initial Roadmap

### Days 1–30: Foundation

**Goal:** Ship a working MVP to 3–5 beta dealerships.

- Week 1–2: Set up Supabase project, auth, database schema, basic Next.js app shell with Shadcn/UI
- Week 2–3: Build lead management (CRUD), conversation timeline, basic dashboard
- Week 3–4: Integrate Twilio (SMS send/receive), build chat widget prototype, connect Claude API for basic AI chat
- Week 4: Deploy, invite 3–5 friendly dealerships for free beta (ideally from your automotive consulting network)

**Deliverables:** Working web app with chat widget, SMS, lead board, basic AI responses, manager dashboard.

### Days 31–60: Validate and Harden

**Goal:** Prove that the system captures leads, responds faster than humans, and dealers find it valuable.

- Inventory CSV import and AI inventory grounding
- Follow-up task system with push notifications
- TCPA consent tracking and opt-out handling
- 10DLC registration for SMS
- Template messages for reps
- Daily digest emails for owners
- Bug fixes and UX polish based on beta feedback
- Collect "before vs. after" metrics from beta dealers

**Deliverables:** Production-ready MVP. Data showing response time improvement. Beta dealers willing to pay.

### Days 61–90: Launch and Monetize

**Goal:** Public launch, first paying customers, initial marketing.

- Stripe billing integration (monthly subscription)
- Pricing page and self-serve signup flow
- Automated onboarding wizard
- Follow-up sequence automation (multi-step drip)
- AI lead scoring (hot/warm/cold)
- Appointment scheduling with reminders
- Landing page and initial marketing (target: 10–20 paying dealers)

**Deliverables:** Live SaaS product with paying customers. Pricing validated. Initial traction.

### Months 4–6: V1 Full Feature

**Goal:** Feature parity with basic competitors, strong AI differentiation.

- Facebook Lead Ads integration
- Google review automation
- Enhanced reporting (funnel, rep comparison, source ROI)
- Email inbox integration
- Click-to-call with call logging
- DMS data import (Frazer CSV, DealerCenter API)
- Customer deduplication
- Audit log viewer
- Mobile UX optimization
- Target: 50+ paying dealers

### Months 7–12: V2 Expansion

**Goal:** Platform expansion, advanced AI, multi-channel.

- Native iOS and Android apps
- Facebook Messenger integration
- VoIP with call recording
- Advanced AI: campaign suggestions, manager insights, natural-language reporting
- Multi-location support
- Zapier integration + public API
- Advanced analytics and custom reports
- Target: 150+ paying dealers, $50K+ MRR

---

## 23. Final Recommendation

### Strongest Product Wedge

**The "AI receptionist that never misses a lead" positioning.**

Don't sell this as a CRM. Don't sell it as a DMS replacement. Don't sell it as a "platform." Sell it as:

> "You know those leads that come in at 9 PM on Saturday and nobody responds until Monday? We fix that. Our AI assistant responds to every lead in seconds, 24/7, from your website. It answers their questions about your actual inventory, captures their info, and texts your sales rep when they're ready to buy. You'll never miss a lead again."

That's the wedge. It's concrete, it's immediately understandable, and it addresses the single biggest pain point that every small dealer feels viscerally.

### What to Build First

1. **Embeddable AI chat widget** that responds to website visitors using real inventory data
2. **SMS channel** so reps can continue conversations from the app
3. **Lead board** so the manager can see what's happening
4. **Daily summary** so the owner gets a "value report" every morning

That's the MVP. Four things. If those four things work well, dealers will pay.

### What to Intentionally Delay

- Native mobile apps (responsive web is fine for 6+ months)
- Social media integrations (Facebook Messenger, Instagram — add in V1/V2)
- Phone/VoIP (manual call logging is fine initially)
- Advanced analytics and custom reports (basic dashboard first)
- DMS deep integration (CSV import is sufficient for 6+ months)
- Multi-location support (single location first, expand later)
- White-label / reseller features (focus on direct sales first)
- Customer portal (nice-to-have, not a priority)

### Best Positioning: CRM Replacement, AI Layer, or Hybrid?

**AI engagement layer on top of existing tools — evolving into a lightweight CRM.**

Phase 1 (MVP–V1): Position as an **AI-powered lead engagement tool** that works alongside their existing DMS (Frazer, DealerCenter). "Keep your DMS for deals. Use us for leads and conversations." This minimizes switching cost and adoption friction.

Phase 2 (V1–V2): As dealers rely on the product more, the conversation timeline, lead tracking, and follow-up automation naturally become their de facto CRM. They realize they don't need a separate CRM tool. The product evolves into a **lightweight CRM with AI-native engagement** — but this evolution happens organically, not through positioning.

**Do not position as a CRM replacement on day one.** Small dealers fear change. They'll worry about losing their Frazer data. "AI tool that works with your existing setup" is a much lower-friction entry point than "switch your CRM to us."

### Cleanest Go-to-Market Story

**For the dealer owner:**

"Small dealers lose 5–10 deals per month because leads get missed, especially after hours. Our AI responds to every website visitor in seconds, 24/7, answers their questions about your real inventory, and texts your sales rep when someone's ready to buy. You get a daily report of every lead and what happened. Setup takes 15 minutes. Starts at $299/month. No contracts."

**For the sales pitch deck:**

- Slide 1: "You're losing $10K+/month in missed leads."
- Slide 2: "67% of internet leads get no follow-up."
- Slide 3: "Our AI responds in 3 seconds, 24/7."
- Slide 4: "Real dealers are seeing 30%+ more appointments."
- Slide 5: "Works with Frazer, DealerCenter, and your existing setup."
- Slide 6: "15 minutes to set up. $299/month. No contracts."

**Sales channels to prioritize:**

1. Direct outreach to independent dealers (LinkedIn, cold email, local dealer associations)
2. Partnerships with Frazer/DealerCenter (co-marketing or integration partnership)
3. Dealer forums and communities (DealerRefresh.com, Facebook dealer groups)
4. Google Ads targeting "dealership CRM" and "auto dealer lead management"
5. NIADA (National Independent Automobile Dealers Association) events and membership

### Pricing Recommendation

| Plan        | Price      | Target                                                                                |
| ----------- | ---------- | ------------------------------------------------------------------------------------- |
| **Starter** | $199/month | 1–2 person lots, <50 vehicles, basic AI chat + SMS + dashboard                        |
| **Growth**  | $349/month | 3–6 person team, full features including follow-up automation, scheduling, reporting  |
| **Pro**     | $499/month | 7+ person team, multiple users, advanced reporting, DMS integration, priority support |

Annual discount: 2 months free (pay for 10, get 12).

---

*End of document. Total scope: 23 sections covering product strategy, architecture, AI design, competitive analysis, UX, compliance, and go-to-market for an AI-powered CRM targeting small independent car dealerships.*
