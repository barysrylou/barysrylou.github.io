'use strict';
/* Sample creative briefs (18 Dec 2026), written as working documents for a production team, in English.
   Not client documents. Product facts are public or generic to the category; baselines come only from Barys's CV
   (Withings $75 CPA control / $60 target, ROAS 2.1; Careerist $46 CPL; Toggle VPN $4.00 CPI; New Mind Start $60 CPA).
   Characters are casting specs, not real people. Insights are hypotheses to test.
   Section bodies: '• ' lines become a list; 'HOOKS' and 'SCRIPT' render the hook cards and the scene table.
   Voice lines are written at about 2.5 words per second, so the scene timings are real. */
const briefs = [
  {
    id: 'WTH-SW2-01', brand: 'Withings', product: 'ScanWatch 2',
    title: 'Day 31. Still haven’t charged it.',
    facts: [
      ['Ad type', 'Creator diary video (UGC), filmed over a real month'],
      ['Placements', 'Meta Reels and Stories: 9:16 master. Meta Feed: separate 4:5 export'],
      ['Length', '35–40 s'],
      ['Market', 'US and Europe, English'],
      ['Objective', 'Purchases on withings.com'],
      ['Primary KPI', 'Purchase CPA at or below $60 (current control: $75)'],
      ['Secondary KPIs', '3-second view rate, hold rate to 15 s, link CTR, purchase ROAS vs the 2.1 baseline'],
      ['Deliverables', '3 hooks on one body = 3 ads, each in 9:16 and 4:5 (6 files) + raw diary footage for cut-downs']
    ],
    sections: [
      ['The task', 'The control is a studio film that lists features. People watch it and don’t buy: $75 per purchase against a $60 target. Buyers keep asking two things in comments: how long the battery really lasts, and what the health data looks like. This ad answers both by showing it, not by saying it.'],
      ['Big idea', 'A dad films a one-month challenge with his daughter: put the watch on, don’t charge it, see what day it dies. Her daily “Did you charge it?” is the running joke that carries the viewer through the ad. The health features show up inside real days (a run, breakfast, a night’s sleep) instead of a feature list.'],
      ['Why it should work', '• Proof-first: the battery claim is shown by the calendar, so viewers don’t have to trust a number\n• A running joke between two people holds attention better than one person listing features\n• The drawer of dead smartwatches names the real reason people quit, so ex-owners recognise themselves in 5 seconds'],
      ['Audience', 'Adults 40–65 who already track one health metric and want something closer to medical than a fitness band. Many owned a smartwatch and stopped wearing it. Second segment: adult children buying a health gift for a parent, which is why the daughter is in the story. Awareness: solution-aware.'],
      ['What they say', '• “I have to charge it every night, so it ends up in a drawer.”\n• “Smartwatches look like toys.”\n• “Are the readings real or just fitness numbers?”\n• “Too expensive to end up in a drawer too.”'],
      ['Insight (hypothesis)', 'People quit smartwatches because of the nightly charging, not because they stop caring about their health. Remove the charging and the reason to quit goes away.'],
      ['Proposition', 'Health tracking that stays on your wrist for a month.'],
      ['Reasons to believe', '• Up to 35 days of battery on one charge\n• On-demand ECG with AFib detection (FDA-cleared in the US, CE-marked in the EU)\n• Blood oxygen (SpO2) on demand, temperature trends, sleep tracking\n• Analog dial that looks like a normal watch'],
      ['Characters', '• Mark, 54. Project manager, runs on Saturday mornings, a bit stubborn, dry humour. Owned two smartwatches; both ended up in the drawer. Grey sweatshirt at home, shirt at work, running jacket. Must wear a watch daily in real life.\n• Emma, 22. His daughter, home for the holidays, sceptical and teasing. Mostly behind her phone camera, so her voice carries the gag. In frame for the breakfast scene and the ending.'],
      ['Locations and props', '• Kitchen with a wall calendar (big squares, red marker for crossing off days)\n• A drawer with tangled chargers and two old smartwatches with black screens (unbranded, logos covered)\n• Park path for the run\n• Bedroom at night, dim lamp\n• Phone with the real Withings app'],
      ['Tone and look', 'Home video, not an ad. Handheld, natural light, Emma’s phone framing. Real reactions, slightly messy kitchen. No slow-motion, no studio shots in the body.'],
      ['Hooks', 'HOOKS'],
      ['Script (with H1)', 'SCRIPT'],
      ['Notes for the editor', '• Each hook gets its own on-ramp (seconds 3–9): H2 starts in the drawer, H3 starts at breakfast; the rest of the body stays the same\n• Day counter in the top-left corner all the way through: it is the progress bar that keeps people watching\n• Cut every 1.5–2 s in the first 9 s, then let the breakfast gag breathe\n• Captions burned in, max 6 words per line, inside the 4:5 safe zone so one edit works for both ratios'],
      ['Production specs', '• Shoot 9:16 in 4K with the subject centred (the 4:5 export is a crop)\n• Keep text clear of the top 220 px and bottom 380 px in 9:16\n• App screens are screen recordings from the Withings app on the day they happen\n• Licensed acoustic track, low under voices\n• File names: WTH-SW2-01_H1_9x16_v1.mp4'],
      ['Mandatories', '• The test is real: the day count on screen is the day it actually reached. If the battery dies earlier, we show the real day\n• Battery written as “up to 35 days” on the end card\n• No “diagnose”, “prevent” or “cure”; ECG wording follows the regional approval sheet\n• No other watch brands visible'],
      ['Test plan', '• Hypothesis: the proof-first hook (H1) beats the feature-list control on purchase CPA by at least 20%; the gag hook (H3) wins on hold rate but may convert less\n• Setup: one ad set per market, 3 ads with the same body, even budget, broad audience\n• Read: 3-second view rate and CTR after 2,000 impressions; CPA after 30 purchases per ad or 2× target spend\n• Decide: pause any ad at 1.5× target CPA after 2× target spend. Move the winner into scaling and shoot two more diaries with new characters (a runner, a night-shift worker) on the same idea']
    ],
    hooks: [
      ['H1 · Proof first', 'Tight shot of the dial, then the calendar full of red crosses', '“Thirty-one days. I haven’t charged this watch once.”', 'Day 31. Never charged.'],
      ['H2 · Confession', 'Mark pulls open a drawer of tangled chargers and two dead smartwatches', '“Every smartwatch I’ve owned ended up in here. This one didn’t.”', 'Where my smartwatches go to die'],
      ['H3 · Running gag', 'Emma films Mark at breakfast, phone close to his face', 'Emma: “Day nineteen. Did you charge it?” Mark: “Nope.”', 'She asks me every morning']
    ],
    script: [
      ['0–3 s', 'H1: dial close-up, cut to the calendar wall, every square crossed', 'Day 31. Never charged.', 'Mark: “Thirty-one days. I haven’t charged this watch once.”', 'Room tone, marker squeak'],
      ['3–9 s', 'Mark opens the kitchen drawer: tangled cables, two black-screened smartwatches. He shuts it with his hip.', 'Charge every night → stop wearing it', 'Mark: “My last two needed charging every night. I’d forget, they’d die, and they ended up in here.”', 'Drawer slam'],
      ['9–14 s', 'Flashback, Day 1. Emma films him strapping the watch on; she writes “DAY 1” on the calendar.', 'Day 1', 'Emma: “One month. No charger.” Mark: “Deal.”', 'Track starts, light acoustic'],
      ['14–20 s', 'Day 8. Mark stops on the park path, breathing hard, holds the crown. Cut to the ECG result in the app.', 'Day 8 · ECG in 30 seconds', 'Mark: “Day eight. Took an ECG in the middle of my run. Straight to my phone.”', 'Footsteps, breath'],
      ['20–27 s', 'Day 19, breakfast. Emma leans in with her phone. Mark lifts his wrist, then shows the SpO2 screen in the app.', 'Day 19 · SpO2 on demand', 'Emma: “Did you charge it?” Mark: “Nope. Oxygen’s fine, by the way.”', 'Emma laughs off-camera'],
      ['27–33 s', 'Night: Mark asleep, watch on his wrist under the lamp. Morning: sleep score and temperature trend in the app.', 'Sleep · temperature trends', 'Mark: “I keep it on at night now, so I actually see my sleep.”', 'Quiet, birds in the morning'],
      ['33–40 s', 'Day 31. Emma crosses the last square, Mark holds up his wrist to camera. End card: watch on wrist, logo, button.', 'ScanWatch 2 · Up to 35 days per charge · Shop now', 'Mark: “If your smartwatch is in a drawer, this is the one you’ll keep wearing. Link below.”', 'Track lifts, stops on the logo']
    ]
  },
  {
    id: 'CRR-QA-02', brand: 'Careerist', product: 'Software QA Engineering bootcamp',
    title: 'You already find bugs. You just don’t get paid for it.',
    facts: [
      ['Ad type', 'UGC talking head with everyday B-roll and screen inserts'],
      ['Placements', 'Meta Reels and Stories, YouTube Shorts: 9:16 master. Meta Feed: 4:5 export'],
      ['Length', '45–50 s'],
      ['Market', 'US, English'],
      ['Objective', 'Qualified leads (application completed and passed screening)'],
      ['Primary KPI', 'Cost per qualified lead below the $46 control'],
      ['Secondary KPIs', '3-second view rate, hold rate to 15 s, form completion, lead-to-qualified rate after 7 days'],
      ['Deliverables', '3 hooks × 2 creators = 6 ads, each in 9:16 and 4:5 (12 files)']
    ],
    sections: [
      ['The task', 'Lead volume is fine, lead quality isn’t: many leads fail screening. We need people who are serious about switching careers, so the ad has to explain what QA work is before it mentions the offer. A viewer who doesn’t understand the job shouldn’t click.'],
      ['Big idea', 'Show that the viewer already does QA at their current job. A shift lead catches three “bugs” in one shift (a wrong order, a menu typo, a double charge), then sees a real software bug report and realises it’s the same skill. The job title is the reveal.'],
      ['Why it should work', '• It answers the main objection (“I’m not a tech person”) with the viewer’s own daily experience instead of a promise\n• The bug-counter on screen turns the opening into a small game, which holds attention\n• Explaining the job before the offer filters out people who only want a quick salary jump'],
      ['Audience', 'US adults 25–45 in hourly jobs: food service, retail, warehouses, admin. Detail-oriented, tired of shifts, think tech means years of coding. Awareness: problem-aware. They want out and don’t know QA exists.'],
      ['What they say', '• “I’m not technical, I was bad at math.”\n• “Bootcamps are a scam, nobody gets hired.”\n• “I’m too old to start over.”\n• “What if I pay and still don’t get a job?”'],
      ['Insight (hypothesis)', 'They don’t see themselves as tech people. But they spend every shift catching other people’s mistakes, and that is the core of QA.'],
      ['Proposition', 'If you’re the one who always spots the mistake, you can train to test software for a living.'],
      ['Reasons to believe', '• Program: Software QA Engineering, built for career changers\n• Money-back guarantee if you don’t land a tech job within a year of graduating (eligibility requirements apply; not available with loan payment options)'],
      ['Characters', '• Creator A: Jasmine, 31. Shift lead at a busy fast-food place, 8 years in food service. Quick, a bit sarcastic, notices everything. Work polo and headset at work, hoodie at home.\n• Creator B: Mike, 41. Picker at a warehouse, checks orders against lists all day. Calm, plain-spoken. Hi-vis vest at work, flannel at home.\nBoth must have the job they play, or have had it recently. They speak in their own words; the script is a guide, not lines to read.'],
      ['Locations and props', '• Workplace or a set dressed as one: counter, tray with a burger, receipt printer (Jasmine); shelves and a scanner (Mike)\n• The car in the parking lot after a shift\n• Kitchen table at night with a laptop\n• Props: receipt with the same item charged twice, menu board with a typo (“Chiken”), a real-looking bug report in a tracker'],
      ['Tone and look', 'After-shift honesty. Phone camera, natural light, a little tired. Funny, but never mocking the job they have now.'],
      ['Hooks', 'HOOKS'],
      ['Script (Creator A, H1)', 'SCRIPT'],
      ['Notes for the editor', '• Bug counter top-right: “Bugs found: 1 / 2 / 3”, with a short error sound on each\n• On-ramp per hook: H2 opens in the car, H3 opens on the guarantee page, then jumps back into the shift montage\n• The bug report insert must be readable: hold it 3 s, zoom on “Expected” and “Actual”\n• Terms line on screen for at least 2 s, large enough to read on a phone'],
      ['Production specs', '• Phone footage, 1080×1920, no studio light\n• Captions on every line, the key word highlighted in the brand colour\n• Record room sound at work; no music in the first 12 s, light beat after the reveal\n• File names: CRR-QA-02_H1_A_9x16_v1.mp4'],
      ['Mandatories', '• The guarantee always appears with “eligibility requirements apply”\n• No salary numbers, no “guaranteed job”, no before/after income\n• Paid partnership disclosed in creator posts\n• No real restaurant or store brand in frame'],
      ['Test plan', '• Hypothesis: the skill-transfer hook (H1) beats the guarantee-first hook (H3) on cost per qualified lead, because it brings fewer people who only want a refund promise\n• Setup: one ad set per hook, 2 creators each, equal budgets\n• Read: CTR and form completion after 3 days; lead-to-qualified rate from sales after 7 days\n• Decide: keep the hook with the lowest cost per qualified lead, cast two more creators from other hourly jobs (nurse aide, cashier) and brief five new “bugs at work” openings']
    ],
    hooks: [
      ['H1 · Skill transfer', 'Jasmine at the counter holds up a receipt and circles a line with a red pen', '“I catch about forty mistakes a shift. Turns out that’s a job in tech.”', 'Spotting mistakes = a tech skill?'],
      ['H2 · Identity', 'In the car after a shift, still in uniform, headset around her neck', '“I always thought tech was for people who’ve been coding since they were twelve.”', 'Zero coding background'],
      ['H3 · Risk reversal', 'Phone screen: the guarantee section of the program page, her thumb scrolling', '“I almost didn’t apply. Then I read this part.”', 'Money-back guarantee*']
    ],
    script: [
      ['0–3 s', 'H1: Jasmine circles the double charge on a receipt and looks up at the camera', 'Spotting mistakes = a tech skill?', '“I catch about forty mistakes a shift. Turns out that’s a job in tech.”', 'Restaurant noise'],
      ['3–10 s', 'Fast montage, 2 s each: burger opened on the tray, pickles inside; menu board reading “Chiken”; the receipt with the same item twice', 'Bugs found: 1 · 2 · 3', '“No-pickles order with pickles. Typo on the menu. A customer charged twice.”', 'Error “bonk” on each bug'],
      ['10–18 s', 'Car after the shift. She takes off the headset and talks to camera.', 'In tech it’s called QA', '“My manager calls it attention to detail. In tech it’s called quality assurance, QA.”', 'Car door, quiet'],
      ['18–28 s', 'Screen insert: a bug report in a tracker. Title, Steps, Expected, Actual. Zoom on Expected vs Actual.', 'QA engineers find bugs before users do', '“QA engineers test apps before you use them. Steps, what should happen, what actually happened. That’s my whole shift.”', 'Light beat starts'],
      ['28–40 s', 'Kitchen table at night, laptop open on the Careerist QA program page. She scrolls to the guarantee.', 'Money-back guarantee* · *Eligibility requirements apply', '“Careerist trains career changers for this. And if you don’t land a tech job within a year of graduating, you can get your tuition back. Read the terms.”', 'Beat continues'],
      ['40–48 s', 'Back to camera, half-smile. End card with button.', 'See if you qualify', '“So if you’re always the one who spots the mistake, check if you qualify. Link’s below.”', 'Beat ends on the button']
    ]
  },
  {
    id: 'NMS-SUB-03', brand: 'New Mind Start', product: 'Health course subscription',
    title: 'Eleven programs. None finished.',
    facts: [
      ['Ad type', 'Mini-VSL in a creator’s voice: problem, reason, method, proof, offer'],
      ['Placements', 'Meta Feed: 4:5 master. Meta Reels and Stories: 9:16 re-edit with captions moved into the safe zone'],
      ['Length', '75–85 s'],
      ['Market', 'US and Europe, English'],
      ['Objective', 'Paid subscriptions (a trial counts only after the first charge)'],
      ['Primary KPI', 'Paid-subscription CPA below the $60 control'],
      ['Secondary KPIs', 'Hold rate to 25 s, landing-page CVR, 30-day ROAS'],
      ['Deliverables', '3 openings on one body = 3 ads in 4:5 and 9:16 (6 files) + a landing-page headline written for each opening']
    ],
    sections: [
      ['The task', 'Clicks are cheap, checkout is weak. The ads promise one thing and the landing page talks about another. This brief writes the ad and the landing-page headline together, so the promise is the same from the first second to checkout.'],
      ['Big idea', 'A night-shift nurse shows her “graveyard” of health programs: apps at 3% progress, unopened books, a yoga mat still in plastic. She explains why they all failed (they were built for people with free time) and shows the one routine she kept: a lesson short enough to finish while her kettle boils.'],
      ['Why it should work', '• The graveyard is a proof-first opening: viewers recognise their own phone folder before a word is said\n• It moves the blame from the viewer to the program, so a sceptical buyer doesn’t feel sold to\n• The kettle gives a physical measure of “short” instead of a vague promise'],
      ['Audience', 'Women 35–60 with a full schedule (shift work, kids, caring for parents) who have bought health apps or programs and dropped them within two weeks. Awareness: solution-aware and sceptical.'],
      ['What they say', '• “I start every program and quit after a week.”\n• “I don’t have an hour a day.”\n• “Another subscription I’ll forget to cancel.”\n• “Is this just YouTube content behind a paywall?”'],
      ['Insight (hypothesis)', 'They blame themselves for quitting. Most programs assume an hour of free time a day, and people with shifts and kids never had that hour.'],
      ['Proposition', 'A health routine short enough to finish every day.'],
      ['Reasons to believe', 'Use only lines from the approved claims sheet for the course in this sprint: lesson length, number of lessons, the instructor, cancellation terms. The script marks them as [N] and [offer]. No outcome claims or timelines unless they are on that sheet.'],
      ['Character', 'Linda, 52. ICU nurse on rotating 12-hour shifts, two teenagers, a dog. Warm, tired, very direct, laughs at herself. Scrubs and a cardigan in the car, soft jumper at home. Must be a real subscriber who has kept the routine; her own day count goes on screen. If casting an actor, cut the “Day 23” scene.'],
      ['Locations and props', '• Kitchen: electric kettle, phone stand, a fridge whiteboard\n• Bookshelf with 4–5 unopened health books (generic covers), a yoga mat still in plastic\n• Her phone: a folder of health apps (generic icons) showing low progress bars\n• Car in the hospital parking lot, early morning\n• Wall calendar with her own handwriting'],
      ['Tone and look', 'A friend talking at the kitchen counter at 8 a.m. after a night shift. Natural light, one camera, a few jump cuts. No music for the first 15 s.'],
      ['Hooks', 'HOOKS'],
      ['Script (with O1)', 'SCRIPT'],
      ['Notes for the editor', '• Chapter titles in the corner (Why I quit · Why it wasn’t me · What changed · How it works · Try it) help sound-off viewers follow 80 s\n• The kettle sound starts at 42 s and clicks off exactly when the lesson ends on screen; time the edit to it\n• The 9:16 re-edit moves captions up so the Reels buttons don’t cover them\n• Landing page H1 repeats the opening line word for word; its first screen shows the kettle shot'],
      ['Production specs', '• 4:5 master at 1080×1350; the 9:16 version adds space top and bottom\n• Lesson footage is the real course, screen-recorded on a phone\n• Captions on every line, max 7 words\n• File names: NMS-SUB-03_O1_4x5_v1.mp4'],
      ['Mandatories', '• Price, trial length and cancellation terms identical on the end card and the landing page\n• No medical claims, no weight numbers, no before/after bodies\n• “Cancel anytime” only if the account page allows it in one click\n• Use O2 only if a lesson really ends before the kettle boils; otherwise swap the kettle for a coffee machine'],
      ['Test plan', '• Hypothesis: the graveyard opening (O1) lifts hold rate to 25 s by 15% vs O3, and the matched landing page lifts CVR vs the current page\n• Setup: 3 ads × 2 landing pages (matched vs current), equal budget per cell\n• Read: hold rate after 3,000 impressions; CPA after 25 paid subscriptions per cell\n• Decide: ship the best ad and page pair. If every opening misses the $60 CPA, the problem is the method section, not the hook: rewrite 28–62 s and test again']
    ],
    hooks: [
      ['O1 · Graveyard', 'Her thumb scrolls a phone folder of health apps: 3%, 7%, 0% progress', '“I’ve paid for eleven health programs. I finished none of them.”', '11 programs. 0 finished.'],
      ['O2 · Kettle', 'She fills the kettle, presses the switch, props her phone and starts the lesson', '“I do my whole health routine before this kettle boils.”', 'Before the kettle boils'],
      ['O3 · Us vs them', 'In the car in scrubs, sun coming up, she rubs her eyes', '“Health programs are written for people with a free hour. I work twelve-hour nights.”', 'Built for people with free time']
    ],
    script: [
      ['0–4 s', 'O1: phone folder of health apps, low progress bars, thumb scrolling', '11 programs. 0 finished.', '“I’ve paid for eleven health programs. I finished none of them.”', 'No music'],
      ['4–15 s', 'Pan across the bookshelf: unopened books, the yoga mat in plastic. A missed-streak notification pops up on her phone.', 'Why I quit', '“I start strong on a Monday. Then a night shift happens, I miss three days, and I give up. Every time I thought it was me.”', 'Notification ping'],
      ['15–28 s', 'Car in the hospital car park at sunrise, scrubs on, to camera', 'Why it wasn’t me', '“It wasn’t. Most programs want an hour every morning. I get home at eight and the dog needs walking.”', 'Car ambience'],
      ['28–42 s', 'Kitchen. She wipes “60 MIN” off the fridge whiteboard and writes “[N] MIN · EVERY DAY”.', 'What changed', '“What finally worked was going smaller. One short lesson a day, so short I can’t talk myself out of it.”', 'Soft piano starts'],
      ['42–62 s', 'Kettle on. Phone on the stand plays the lesson; she follows along at the counter. The kettle clicks off as the lesson ends and “Lesson 24 unlocked” appears.', 'How it works · New Mind Start', '“This is New Mind Start. I open today’s lesson, follow along, and that’s it. By the time the water’s ready, I’m done. Tomorrow there’s a new one.”', 'Kettle rising, click'],
      ['62–72 s', 'Wall calendar with her own ticks, she taps the last one', 'Day 23', '“Twenty-three days in a row. That’s the longest I’ve ever kept anything.”', 'Piano continues'],
      ['72–85 s', 'Phone with the course page: price, trial and cancellation terms visible. Back to her, mug in hand. End card.', 'Start lesson 1 today · [offer and terms]', '“[Offer line from the claims sheet.] If you’ve quit everything else too, start with today’s lesson. It’s the link below.”', 'Piano ends on the button']
    ]
  },
  {
    id: 'TGL-APP-04', brand: 'Toggle VPN', product: 'VPN app',
    title: 'Would you join this Wi-Fi?',
    facts: [
      ['Ad type', 'App install ad: green-screen creator reacting to real network names'],
      ['Placements', 'Meta Reels and Stories, TikTok: 9:16 only'],
      ['Length', '15–20 s'],
      ['Market', 'Europe and UK, English (localised captions in round two)'],
      ['Objective', 'Installs that turn into paid subscriptions'],
      ['Primary KPI', 'CPI below the $4.00 control, at least 50 installs per ad before a decision'],
      ['Secondary KPIs', '3-second view rate, install-to-trial rate, 30-day subscription ROAS'],
      ['Deliverables', 'A series of 4 ads, one network each, 9:16 (4 files) + 2 extra hook cuts of the winner after the first read']
    ],
    sections: [
      ['The task', '“Protect your privacy” ads bring cheap installs that never subscribe. People install, forget, delete. We need installs from people who use public Wi-Fi every week and will open the app again tomorrow.'],
      ['Big idea', 'A series called “Would you join this Wi-Fi?”. A creator reacts to sketchy but real-looking network names from cafés, airports and hotels, rates them, and joins anyway, after one tap in Toggle. The format can run as a series, so each new ad gets a recognised opening.'],
      ['Why it should work', '• The question hook makes people answer in their head (and in the comments), which buys the first 3 seconds\n• Each ad is tied to one place people actually are every week, so installs come with a reason to open the app again\n• The joke is about the network name, never about hackers, so the ad doesn’t feel like a fear pitch'],
      ['Audience', 'Adults 20–45 in Europe and the UK who travel, work from cafés or use hotel and airport Wi-Fi. Awareness: problem-aware but passive. They know public Wi-Fi is “not great” and connect anyway.'],
      ['What they say', '• “VPNs are for hackers and torrents.”\n• “It will slow my phone down.”\n• “Too complicated to set up.”\n• “Free ones are fine.”'],
      ['Insight (hypothesis)', 'People don’t think about privacy in general. They think about it for a second at the moment they join a strange network, and then join anyway. That second is when the ad has to show up.'],
      ['Proposition', 'Join any Wi-Fi after one tap.'],
      ['Reasons to believe', '• Encrypts your connection on public networks\n• One tap to connect, nothing to configure\n• Anything more (server count, speed, logging policy) only from the approved claims sheet'],
      ['Character', 'Sam, 28. Freelance designer who works from cafés and flies a lot. Deadpan, raised eyebrow, says little. Same hoodie in every episode so the series feels like one show.'],
      ['Episodes (one network each)', 'E1 · Airport: “Free_Airport_WiFi_REAL”, no lock icon, 40+ people connected.\nE2 · Café: password written on a chalkboard by the door that the whole street can read.\nE3 · Hotel: login page asking for surname and room number.\nE4 · Co-working: a network named “Guest2” and another named “Guest2 ” with a trailing space.'],
      ['Tone and look', 'Green-screen reaction video like native TikTok: the network list fills the background, Sam in the bottom half. Fast, dry humour, no dark hacker visuals.'],
      ['Hooks', 'HOOKS'],
      ['Script (E1 with H1)', 'SCRIPT'],
      ['Notes for the editor', '• First cut by 1 s at the latest; the network name must be readable in frame one\n• Background screenshots look like a real phone network list (iOS and Android versions)\n• The Toggle tap is a real screen recording composited on the phone in Sam’s hand\n• Keep captions clear of the TikTok buttons on the right (120 px)'],
      ['Production specs', '• 1080×1920, green screen shot on a phone for a native look\n• Native sounds: airport announcement, café noise, hotel lift ping\n• Captions on, max 5 words per line\n• File names: TGL-APP-04_E1_H1_9x16_v1.mp4'],
      ['Mandatories', '• No “100% anonymous”, “unhackable” or “military-grade” unless on the claims sheet\n• App Store and Google Play badges on the end card\n• In-app UI matches the current release\n• Network names are made up; no real airport, café or hotel brand'],
      ['Test plan', '• Hypothesis: travel episodes (E1, E3) beat everyday ones (E2, E4) on 30-day subscription ROAS, even if CPI is similar\n• Setup: one campaign, 4 ads, budget 70% Meta / 30% TikTok\n• Read: CPI after 50 installs per ad; trial and subscription data after 7 and 30 days\n• Decide: keep episodes under the CPI target with the best install-to-trial rate; cut two new hooks for the winner and brief four new networks in its setting']
    ],
    hooks: [
      ['H1 · Question', 'Network list fills the screen; “Free_Airport_WiFi_REAL” is highlighted, Sam slides into frame', '“Rate this Wi-Fi from one to absolutely not.”', 'Would you join this?'],
      ['H2 · POV', 'Sam at a gate, boarding pass on the phone, battery at 12%', '“Flight in twenty minutes and this is my only Wi-Fi.”', 'POV: gate 14, no data left'],
      ['H3 · Red flags', 'Sam counts on his fingers next to the network name', '“Three red flags in one network name.”', 'Spot the red flags']
    ],
    script: [
      ['0–3 s', 'H1: network list background, “Free_Airport_WiFi_REAL” highlighted, Sam slides in from the side, eyebrow up', 'Would you join this?', '“Rate this Wi-Fi from one to absolutely not.”', 'Airport announcement'],
      ['3–8 s', 'Sam points at the name, the open-lock icon, the “40+ connected” label', 'No password · 40+ strangers', '“No password. Name ends in ‘REAL’. Forty strangers on it.”', 'Light comic sting'],
      ['8–12 s', 'Sam shrugs, holds up the phone: opens Toggle, one tap, the shield turns on', 'One tap → encrypted', '“I still need it. So, one tap.”', 'Tap sound'],
      ['12–16 s', 'He joins the network and opens his banking app, relaxed', 'Now join', '“Now I join.”', 'Boarding call'],
      ['16–20 s', 'End card: app icon, store badges, Sam’s face small in the corner', 'Toggle VPN · Download', '“Toggle VPN. Link below.”', 'Short logo sound']
    ]
  }
];
