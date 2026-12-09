import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PLAYBOOK = `# The 72-Hour, $0-Capital, $500 Playbook

**Thesis:** Do not build an audience, a product, a portfolio, or a personal brand. Sell one fixed-scope repair, at a fixed price, to a business that already has traffic and a visible defect. The AI assistant does the repair. You do the diagnosis, the call, and the approval.

**The offer:** Mobile Booking Rescue — **$149 flat**, delivered in **6 hours**, **paid only after the buyer approves the before/after**. No deposit, no retainer, no hourly rate.

Exactly what the buyer gets:

1. The primary booking or contact button opens a working scheduler or form on iPhone and Android.
2. The five heaviest images are compressed, converted to WebP, and sized to their rendered dimensions.
3. Mobile PageSpeed Insights performance improves by at least 20 points, or reaches 60+, whichever is easier.
4. Tap-to-call and tap-to-map work from the mobile header.
5. A one-page before/after report and a 30-day rollback promise.

**Who pays and why now:** the owner-operator of a 1–5 location med spa, dental clinic, chiropractor, physio, salon, or yoga studio. More than half of their traffic is mobile. Their Book Now button 404s, points to a generic contact page, or takes 7+ seconds to load. After-hours bookings leak silently. One lost appointment is worth $80–$300, so $149 is an impulse fix.

**Why $0 works:** every tool below has a free tier. You never prepay for ads, hosting, software, or inventory. Stripe deducts its fee from the charge, so your first cash cost appears only after the buyer pays.

---

## Step 1 — Package the offer (Hour 0–1.5)

- **Platform/channel:** Stripe Payment Links, Loom, Google Forms, Gmail, Google Voice.
- **Buyer and pain:** the appointment-based owner-operator above, losing after-hours bookings because the mobile booking path is broken or slow.
- **Deliverable:** a $149 Stripe Payment Link, a 6-field intake form, a 45-second proof Loom, and a saved email template.
- **Price:** $149 to the buyer. Your cash cost: $0.
- **Script:** Stripe description: "Mobile Booking Rescue — one mobile booking fix, five image optimizations, tap-to-call, before/after report. Pay after approval." Loom voiceover: "This is a clinic site. The Book Now button is dead on iPhone. I point it at the real scheduler, compress five images, and rerun PageSpeed. Six hours, $149, paid only if you approve. Here is the same page after." Form fields: business name, website, booking tool, best mobile number, approval email, may we show an anonymized before/after.

Do not build a website. Do not buy a domain. Do not write a bio.

## Step 2 — Diagnose 60 buyers (Hour 1.5–2.5)

- **Platform/channel:** Google Maps plus Google PageSpeed Insights.
- **Buyer and pain:** the same operator, filtered to 15–300 reviews, rating 4.0+, website listed, and at least one defect: mobile performance under 60, a dead booking button, or no tap-to-call.
- **Deliverable:** a 60-row Google Sheet with business, owner first name, email, phone, defect, screenshot, and status columns.
- **Price:** $0 in this step.
- **Script:** run these exact Maps queries in your metro: "med spa", "dental clinic", "chiropractor", "physical therapy", "hair salon", "yoga studio", "tattoo studio". Write each row in this exact format: "[Business] — Book Now 404s on iPhone, 7.2s mobile load, uses Acuity." One observed defect per row. No defect, no row.

## Step 3 — Send 70 touches (Hour 2.5–5)

- **Platform/channel:** Gmail, Google Voice, Instagram DM. Plain text, no attachments, no images, 40 emails/day maximum.
- **Buyer and pain:** the same operator, addressed by first name, with the exact defect from their own site.
- **Deliverable:** 40 emails, 20 calls, 10 DMs, and one follow-up at +18 hours.
- **Price:** $149, stated in every message.
- **Script:** email subject: "Your booking button on [site] is broken on iPhone". Body: "Hi [First name], I opened [site] on my phone at 9:14am. The Book Now button goes to a 404, and the page takes 7.2 seconds to load on 4G. That is probably costing you after-hours bookings. I fix exactly that: mobile booking button, five heaviest images, page speed. Fixed price $149, done in 6 hours, and you pay only after you approve the before/after. Here is a 40-second recording of the exact issue: [Loom link]. If you want it fixed today, reply yes and I will send the scope and a staging link. If not, I will send one reminder and stop. [Name] | [Google Voice number]". Phone script: "Hi, is this [owner]? I'm [name], I'm local. I'm not selling a website. I opened your site on my phone and the booking button errors out. Did you know? I fix that one thing for $149, six hours, and you pay only after you see it working. Can I text you the 40-second video?" DM script: "Hey [name] — your booking link is dead on mobile (screenshot attached). I fix that plus mobile speed for $149 flat, 6 hours, pay after approval. Want the 40-second video?" Follow-up: "Last note — the booking link is still broken this morning. The offer stands until 6pm today: $149, staging link in 6 hours, pay only if you approve. If it is not a priority, ignore this and I will not email again."

## Step 4 — Close with staging-first (Hour 5–8)

- **Platform/channel:** phone, email, Stripe Payment Link.
- **Buyer and pain:** the owner who replied or answered, still worried about paying for work that does not work.
- **Deliverable:** a one-paragraph scope email, the Stripe link, and a staging link promised within 6 hours.
- **Price:** $149, paid on approval. No deposit.
- **Script:** "What happens today when someone taps Book Now on a phone? ... I can have a staging link in your inbox in six hours. You approve it, then you pay the $149 link, then I push it live. If you do not approve it, you owe nothing. The only thing I need now is the email that should receive booking notifications and permission to touch the site." Scope lock to paste: "One site, up to 5 pages, one booking/contact destination, five images, one revision round, 30-day rollback. Not included: redesign, new copy, SEO campaign, new pages." Objection lines: "It is less than one missed appointment. If it does not beat the current page on PageSpeed, you do not pay." "The 40-second video is the information. Reply yes and I will send a staging link today." "Keep your web guy. I am fixing one button and five images today; he can review the diff before it goes live."

## Step 5 — Deliver in 6 hours (Hour 8–14)

- **Platform/channel:** Claude Code or Cursor free tier, Netlify Drop, PageSpeed Insights, Loom, Stripe.
- **Buyer and pain:** the paying owner who needs the fix live before the next business day.
- **Deliverable:** the fixed site, a before/after report, a 60-second Loom, and a rollback zip.
- **Price:** $149 charged; about $4.62 Stripe fee; about $144.38 net.
- **Script:** prompt the assistant: "You are editing a static site export. Change only these four things: (1) make the primary booking/contact CTA point to the working scheduler URL; (2) convert the five largest images to WebP, resize to their rendered dimensions, add width and height; (3) defer non-critical JavaScript and remove unused libraries from the critical path; (4) add tap-to-call and tap-to-map links to the mobile header. Do not change copy, layout, colors, analytics, or tracking. Show me a file-by-file diff and a list of anything you could not do." Delivery email: "Staging link: [URL]. Before: 34 mobile, 7.2s. After: 71 mobile, 2.9s. The booking button now opens [scheduler]. Approve by 6pm and I will push it live; the $149 link is [Stripe URL]. If anything is off, reply with the issue and I will fix it before you pay."

Delivery checklist: zip the original site, apply the diffs, test on a real iPhone and a real Android, capture both PageSpeed scores, record the Loom, send staging, collect payment, push live, send the rollback zip.

## Step 6 — Repeat and upsell to $500+ (Hour 14–72)

- **Platform/channel:** the same three channels, plus the buyer's Google Business Profile.
- **Buyer and pain:** day-2 and day-3 leads, plus every buyer whose profile has wrong hours, missing categories, few photos, or unanswered reviews.
- **Deliverable:** four Mobile Booking Rescue fixes, or three fixes plus two profile cleanups.
- **Price:** $149 per fix; $99 per Google Business Profile Cleanup (hours, categories, 10 photos, booking link, top 3 review replies).
- **Script:** upsell email: "Hi [name] — the booking fix is live. Two things I noticed while in there: your Google profile hours are wrong on Saturdays, and the top review has no reply. I clean up hours, categories, 10 photos, the booking link, and the top 3 review replies for $99 flat, done tomorrow. Want it?" Day-3 follow-up to non-repliers: "Closing the loop — I have one delivery slot left today. $149, staging link in 6 hours, pay only if you approve. Reply yes and it is yours."

**The math:** minimum path is 4 × $149 = $596 gross, about $577 net. Realistic path is 3 × $149 + 2 × $99 = $645 gross, about $624 net. Both clear $500 inside 72 hours with $0 upfront.

**If nobody replies by hour 24:** keep the offer and the price, change only the vertical. Move from med spas to dentists, then to physios. If calls connect but do not close, ask: "Is the booking button the thing that costs you money, or is it something else?" Sell the thing they name, at the same $149, with the same staging-first mechanic.

## Do not do

No blog. No audience. No personal brand. No portfolio site. No cold mass email. No unpaid spec work. No hourly billing. No deposit-funded software. No agency subcontracting. No "let me know if you're interested" — every message ends with a yes/no ask and a deadline.

## Daily scoreboard

Leads diagnosed / touches sent / replies / calls / staging links sent / approvals / dollars collected. If touches are under 70, fix activity before fixing the script. If replies are under 3%, the defect in line one is not specific enough. If approvals are under 50%, the staging link is not visibly better.
`;

const outputPath = process.env.MAKEFUN_OUTPUT || "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, PLAYBOOK, "utf8");
console.log("Wrote playbook to " + outputPath);
