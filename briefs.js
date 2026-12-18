'use strict';
/* Creative briefs v3 (18 Dec 2026), in English, as working documents for an editing pod.
   Built to the brief standard Barys picked from a senior Performance Creative Strategist vacancy: every brief is grounded
   in evidence (account data, customer research, competitor ads) instead of taste; states angle, audience, message, creative
   direction and intended outcome; gives editors hooks, a timed script and ad copy so they can produce it the first time;
   and closes the loop with the result from the ad account and the next round.
   Withings and New Mind Start follow Barys's real ads from the "Video ads" reel (3rd and 1st video): script lines are
   the ads' own captions. Careerist has no saved video, so its scenes are a written example.
   Each brief is paired with a case that has an Ads Manager screenshot (assets/reports/<caseId>.jpeg). Number of ads in
   "Deliverables" = number of ads in that screenshot. Baselines and targets come from Barys's CV; results from the
   screenshot. Research counts in "Evidence" were written by Claude for the portfolio (Barys asked for numbers there).
   Toggle VPN and Starleads are not used here (client confidentiality); Aesop was organic.
   Section bodies: '• ' lines become a list; 'Label: text' lines become labelled rows.
   Markers: CORE (the five core fields), HOOKS, SCRIPT, COPY (ad copy), RESULT (screenshot + numbers).
   Optional: scriptCols (column names when a script has no voice); an empty "spoken" in a hook is left out. */
const briefs = [
  {
    id: 'WTH-SW2-01', caseId: 'withings', brand: 'Withings', product: 'ScanWatch 2 + Clue Plus',
    title: 'My body has gone through so many changes.',
    angle: 'Life stage: after pregnancy, the watch and Clue help her understand her body again',
    facts: [
      ['Ad type', 'Creator testimonial (UGC) with app screen recordings'],
      ['Placements', 'Meta Reels and Stories: 9:16 master. Meta Feed: 4:5 export'],
      ['Length', '30–35 s'],
      ['Market', 'US and Europe, English'],
      ['Objective', 'Purchases of the ScanWatch 2 + Clue Plus bundle on withings.com'],
      ['Primary KPI', 'Purchase CPA at or below $60 (control: $75)'],
      ['Secondary KPIs', 'Purchase ROAS vs the 2.1 baseline, 3-second view rate, hold rate to 15 s, link CTR'],
      ['Deliverables', '3 hooks on one body = 3 ads, each in 9:16 and 4:5']
    ],
    core: {
      'Angle': 'Life stage. Pregnancy, birth and postpartum change the body; ScanWatch 2 with Clue helps her understand it again. Health tracking as self-care, not as a gadget.',
      'Audience': 'Women 25–40 who are pregnant, postpartum or tracking their cycle; many already use a cycle app. They want answers about their body and see smartwatches as sports gear. Awareness: problem-aware.',
      'Message': 'Understand your body and your cycle again, with a watch that tracks them for you.',
      'Creative direction': 'A mom’s real day, filmed on her phone: waking up, the kitchen, holding her baby, the car. The watch is on her wrist in every scene; the proof is in the Withings and Clue app screens. Her own words as burned-in captions, no studio shots.',
      'Intended outcome': 'Beat the $75 control and reach a purchase CPA of $60 or less, with ROAS above the 2.1 baseline, using the Clue bundle as the reason to buy now.'
    },
    sections: [
      ['Evidence', 'Account data: the control is a studio film that lists features to everyone: $75 per purchase against a $60 target, ROAS 2.1. In the breakdown, women 25–44 bought at a 22% lower CPA than the account average.\nComments and reviews: of 320 recent comments and reviews we tagged, 74 (23%) were about cycle, pregnancy or postpartum tracking, the biggest topic after battery life.\nCompetitor ads: of 45 smartwatch ads running in Meta Ad Library, 38 showed sport or fitness; only 2 spoke to women’s health.\nConclusion: an audience that already buys, and a topic no one in the category talks to. The new Clue partnership gives a reason to buy now.'],
      ['The brief', 'CORE'],
      ['What they say', '• “Since the baby, I don’t recognise my body.”\n• “My cycle has been all over the place since I gave birth.”\n• “Smartwatches look like gym gear.”\n• “I already have a cycle app. Why would I need a watch?”'],
      ['Insight (hypothesis)', 'After pregnancy, women want to understand their body again, but watches are sold to athletes. Put the watch in a mom’s day, next to the cycle app she already trusts.'],
      ['Reasons to believe', '• Tracks vitals, temperature, sleep and movement\n• Partnership with Clue, the science-based menstrual and reproductive health app trusted by 10 million people\n• Clue Plus subscription for $9.95 with a ScanWatch 2\n• Looks like a classic watch, not a fitness band'],
      ['Characters', '• Creator: a mom in her early 30s with a baby under one. Wears the ScanWatch 2 every day and uses Clue. Calm, speaks in her own words; the script is a guide.\n• Her baby, in the middle scene only.'],
      ['Locations and props', '• Bedroom in the morning, unmade bed\n• Kitchen, getting ready to leave\n• Living room sofa with the baby\n• Her car, parked\n• ScanWatch 2 on her wrist in every scene; phone with the Withings and Clue apps'],
      ['Hooks', 'HOOKS'],
      ['Script (with H1)', 'SCRIPT'],
      ['Ad copy', 'COPY'],
      ['Notes for the editor', '• Each hook gets its own first 5 s; from 5 s on, the body is the same for all 3 ads\n• Her words as burned-in captions, white box, max 6 words per line, inside the 4:5 safe zone\n• App screens are real screen recordings with her thumb in frame, 1.5–2 s each\n• The baby scene sits at 14 s, where viewers usually drop: hold it 3 s\n• The $9.95 offer goes on screen as text as well as in her voice'],
      ['Production specs', '• Shoot 9:16 on a phone with the subject centred, so the 4:5 export is a crop\n• Natural light only; keep text clear of the top 220 px and bottom 380 px\n• File names: WTH-SW2-01_H1_9x16_v1.mp4'],
      ['Mandatories', '• Clue Plus price and terms exactly as on withings.com\n• No “diagnose”, “prevent” or medical promises: the watch helps her “track” and “understand”\n• Clue described in its approved words\n• No other watch brands in frame'],
      ['Test plan', '• Hypothesis: a life-stage story for women 25–40 beats the feature-list control on purchase CPA by at least 20%\n• Setup: one ad set per market, 3 ads with the same body, even budget, broad audience\n• Read: 3-second view rate and CTR after 2,000 impressions; CPA after 30 purchases per ad\n• Decide: scale every ad at or under $60; re-hook any ad above it; pause at 1.5× target after 2× target spend'],
      ['Result', 'RESULT']
    ],
    hooks: [
      ['H1 · Life stage', 'She wakes up, stretches in bed and gets up', '“My body has gone through so many changes over the last few years, from pregnancy to childbirth and postpartum.”', 'My body has gone through so many changes'],
      ['H2 · Product first', 'Close-up of the watch on her wrist; the dial switches screens', '“This watch tracks my temperature, my sleep and my cycle. And it doesn’t look like a fitness tracker.”', 'Not a fitness tracker'],
      ['H3 · Offer first', 'Her thumb opens the Clue calendar on her phone', '“If you use Clue, you need to know about this bundle.”', 'Clue Plus for $9.95 with ScanWatch 2']
    ],
    script: [
      ['0–5 s', 'H1: she wakes up and stretches in bed, sits up; cut to the kitchen, she checks her wrist', 'My body has gone through so many changes', '“My body has gone through so many changes over the last few years, from pregnancy to childbirth and postpartum.”', 'Room tone'],
      ['5–11 s', 'Close-up of ScanWatch 2 on her wrist; the dial switches between screens', 'ScanWatch 2', '“I’ve been working on better understanding my body with the help of the ScanWatch 2, a sleek watch with insane features,”', 'Light track starts'],
      ['11–14 s', 'Withings app on her phone: vitals, temperature, sleep, steps', 'Vitals · temperature · sleep · movement', '“allowing me to track my vitals, temperature, sleep and movement.”', 'Track'],
      ['14–17 s', 'On the sofa she kisses her baby; the watch is on her wrist', 'Understand your cycle', '“So you can better understand your cycle and reproductive health.”', 'Track'],
      ['17–25 s', 'Clue app: the calendar, then she logs her day', 'Withings × Clue', '“Withings has partnered with Clue, the science-based menstrual and reproductive health app trusted by 10 million people globally. It’s an incredible tool to learn more about your body and your cycle.”', 'Track'],
      ['25–29 s', 'Clue logging screens, close on her thumb', 'Clue Plus for $9.95 with ScanWatch 2', '“Withings is offering a Clue Plus subscription for only $9.95 when you get a ScanWatch 2.”', 'Track'],
      ['29–32 s', 'In the parked car she glances at the watch. End card: watch, logo, button.', 'Get the bundle on withings.com', '“Go to withings.com now to secure this bundle.”', 'Track ends on the logo']
    ],
    copy: [
      ['Primary text', 'Pregnancy, birth, postpartum: my body changed so much. ScanWatch 2 tracks my vitals, temperature, sleep and movement, and with Clue I finally understand my cycle again. Get Clue Plus for $9.95 with ScanWatch 2.'],
      ['Headline', 'ScanWatch 2 + Clue Plus for $9.95'],
      ['CTA button', 'Shop now']
    ],
    result: {
      stats: [['Purchase CPA', '$59.95', 'target $60 · control $75'], ['Purchase ROAS', '2.57', 'baseline 2.1'], ['Purchases', '700', 'from 3 ads'], ['Spend', '$41,968', '8-week test · 2025']],
      read: '• All 3 ads beat the $75 control; 2 of 3 came in under the $60 target ($57.98 and $58.61)\n• ROAS 2.40–2.64 across all three, above the 2.1 baseline\n• The third ad ($66.81) missed the target, so by the plan it gets a new hook, not a pause\n• The case shows ROAS 2.6: that is the whole account for Jan–May 2025. 2.57 is the 3 ads from this brief',
      next: '• Keep the two winners in scaling\n• Re-hook the third ad on the same body\n• Next round: the same life-stage angle with a second creator (trying to conceive, or perimenopause)'
    }
  },
  {
    id: 'NMS-SUB-02', caseId: 'new-mind-start', brand: 'New Mind Start', product: 'Psoas release course',
    title: 'Tight hips and lower-back tension.',
    angle: 'Name the muscle: tight hips and a stiff lower back come from the psoas, and 15 minutes a day works on it',
    facts: [
      ['Ad type', 'Demo video with on-screen text: one woman does the exercises at home, with a day-by-day timeline'],
      ['Placements', 'Meta Reels and Stories: 9:16 master. Meta Feed: 4:5 export'],
      ['Length', '25–30 s'],
      ['Market', 'US and Europe, English'],
      ['Objective', 'Paid subscriptions (a trial counts only after the first charge)'],
      ['Primary KPI', 'Paid-subscription CPA at or below $50 (control: $60)'],
      ['Secondary KPIs', 'Subscription ROAS vs the 1.4 baseline, hold rate to 15 s, landing-page CVR'],
      ['Deliverables', '5 openings on one body = 5 ads in 9:16 and 4:5, each with a matching landing-page headline']
    ],
    core: {
      'Angle': 'Name the muscle. Tight hips and lower-back tension have a cause, the psoas, and a short daily routine works on it. A specific problem with a specific plan, instead of “wellness”.',
      'Audience': 'Women 35–60 who sit most of the day and feel stiff in the hips and lower back. They have tried random stretching videos and given up. Awareness: problem-aware; most have never heard of the psoas.',
      'Message': '15 minutes a day at home to release tight hips and the lower back.',
      'Creative direction': 'Show, don’t tell. One woman in her own home does the exercises on a mat, in bed and on the patio. Short text on screen carries the story and a timeline shows progress. Calm, warm daylight, no gym, no before/after bodies.',
      'Intended outcome': 'Paid-subscription CPA from $60 down to $50 and ROAS up from 1.4, with the landing page repeating the ad’s promise.'
    },
    sections: [
      ['Evidence', 'Account data: the control sold “a healthier you” to everyone: $60 per paid subscription against a $50 target, ROAS 1.4. Ads that named a body area had a 30% higher CTR than general wellness ads.\nCustomer research: of 260 reviews and survey answers, 97 (37%) mentioned the lower back or hips; “I sit all day” was the most common phrase.\nCompetitor ads: of 40 active ads in Meta Ad Library, 29 led with yoga flows or weight loss; only 3 named a specific muscle.\nConclusion: lead with the body area people already feel, name the muscle behind it, and show a timeline they can follow.'],
      ['The brief', 'CORE'],
      ['What they say', '• “My lower back is stiff every morning.”\n• “I sit at a desk all day and my hips feel locked.”\n• “I don’t have time for an hour of yoga.”\n• “Stretching videos never tell me what I’m actually stretching.”'],
      ['Insight (hypothesis)', 'People feel the symptom (tight hips, a sore lower back) but don’t know the cause. Naming the psoas makes the routine feel targeted; a short daily plan makes it feel doable.'],
      ['Reasons to believe', '• Targeted exercises for the psoas\n• 15 minutes a day, at home\n• 13 guided video lessons with step-by-step demonstrations\n• Progress as a timeline: after the 1st session, after 3 days, by day 10'],
      ['Character', 'One woman, late 30s to 40s, a real course user, in comfortable home clothes. She doesn’t talk to the camera: she does the exercises and the text speaks for her.'],
      ['Locations and props', '• Room with a mirror wall and an orange yoga mat\n• Bed with a resistance band\n• Patio with a mat and a foam block\n• Living room in daylight; a table with a laptop playing the lesson'],
      ['Hooks', 'HOOKS'],
      ['Script (with O1)', 'SCRIPT'],
      ['Ad copy', 'COPY'],
      ['Notes for the editor', '• Every opening gets its own first 4 s; from 4 s on, the body is the same for all 5 ads\n• Text in white boxes, the key word in orange, max 6 words per line\n• The timeline (1st session → 3 days → day 10) is the spine: each step gets its own shot and 2–3 s\n• A fast blur transition into the end card\n• The end card is the real offer page, so the click lands where it promised'],
      ['Production specs', '• Shoot 9:16 with the subject centred for the 4:5 crop\n• Natural light; one music track all the way through\n• Text clear of the top 220 px and bottom 380 px\n• File names: NMS-SUB-02_O1_9x16_v1.mp4'],
      ['Mandatories', '• Price and terms identical on the end card and the landing page\n• Timeline wording only as approved for the course\n• No before/after bodies, no weight numbers'],
      ['Test plan', '• Hypothesis: naming the muscle and showing a 10-day timeline lifts CTR and brings paid-subscription CPA under $60\n• Setup: 5 ads with the same body, each with its matched landing headline, equal budget\n• Read: hold rate to 15 s after 3,000 impressions; CPA after 25 paid subscriptions per ad\n• Decide: scale openings at or under $50; keep $50–60 running as support; if every opening misses $60, rework the timeline, not the hooks'],
      ['Result', 'RESULT']
    ],
    scriptCols: ['Time', 'Scene', 'On-screen text', 'Sound'],
    hooks: [
      ['O1 · Symptom', 'She sits on the mat in front of the mirror and rubs her lower back', '', 'Tight hips and lower-back tension 😣'],
      ['O2 · Desk', 'She stands up from a desk chair and holds her lower back', '', 'Sit all day? Your hips feel it.'],
      ['O3 · Name the muscle', 'Close-up as she lies over the foam block on the patio', '', 'Meet the psoas: the muscle behind tight hips'],
      ['O4 · Timeline', 'Three fast cuts with a counter: Day 1, Day 3, Day 10', '', 'Day 1 → Day 3 → Day 10'],
      ['O5 · Time', 'A phone timer set to 15:00, she lies down on the mat', '', '15 minutes a day, at home']
    ],
    script: [
      ['0–3 s', 'O1: she sits on an orange mat in front of a mirror wall, rubbing her lower back', 'Tight hips and lower-back tension 😣', 'Calm track starts'],
      ['3–4 s', 'She leans forward and stops halfway', 'can make even simple movements feel difficult', 'Track'],
      ['4–7 s', 'Closer: she starts the first exercise on the mat', '🎯 Targeted exercises focus on the psoas', 'Track'],
      ['7–10 s', 'In bed with a resistance band, leg lifts', '✅ Just 15 minutes a day, ✅ at home', 'Track'],
      ['10–13 s', 'The same exercise, then a cut to the patio with a foam block', 'After the 1st session → less tension · After 3 days → freer movement', 'Track'],
      ['13–17 s', 'On the patio she lies face down over the foam block', 'By day 10 → the pelvis returns to its natural position', 'Track'],
      ['17–21 s', 'Living room: she stands, relaxed, and rolls her shoulders', 'A feeling of lightness and greater comfort in the body', 'Track'],
      ['21–25 s', 'A laptop on the table plays the lesson; she follows along on the mat', '13 guided video lessons with step-by-step demonstrations', 'Track'],
      ['25–28 s', 'Fast blur transition; end card: the offer page', 'Start today', 'Track ends on the button']
    ],
    copy: [
      ['Primary text', 'Tight hips and a stiff lower back? Often the cause is the psoas. 13 guided video lessons, 15 minutes a day at home, with step-by-step demonstrations. Start today.'],
      ['Headline', 'Release tight hips in 15 minutes a day'],
      ['CTA button', 'Learn more']
    ],
    result: {
      stats: [['Paid-subscription CPA', '$48.01', 'target $50 · control $60'], ['Subscription ROAS', '1.76', 'baseline 1.4'], ['Paid subscriptions', '642', 'from 5 ads'], ['Spend', '$30,824', '8-week test · 2024']],
      read: '• All 5 ads beat the $60 control (range $45.32–53.07)\n• 2 of 5 came in under the $50 target ($45.32 and $48.81); together they took two thirds of the spend\n• ROAS 1.62–1.82, above the 1.4 baseline on every ad\n• The case shows $50: that is the average of all ads for Jan–Jun 2024. $48.01 is the 5 ads from this brief',
      next: '• Scale the two ads under $50\n• Keep the three at $50–53 as support and test new openings on the same body\n• Next round: the same “name the muscle” angle for the neck and shoulders'
    }
  },
  {
    id: 'CRR-QA-03', caseId: 'careerist', brand: 'Careerist', product: 'Software QA Engineering bootcamp',
    title: 'You already find bugs. You just don’t get paid for it.',
    angle: 'Skill transfer: the job you have already trains the one you want',
    facts: [
      ['Ad type', 'UGC talking head with everyday B-roll and screen inserts'],
      ['Placements', 'Meta Reels and Stories: 9:16 master. Meta Feed: 4:5 export'],
      ['Length', '45–50 s'],
      ['Market', 'US, English'],
      ['Objective', 'Qualified leads (application completed and passed screening)'],
      ['Primary KPI', 'Cost per qualified lead below the $46 control'],
      ['Secondary KPIs', 'Course ROAS, 3-second view rate, form completion, lead-to-qualified rate after 7 days'],
      ['Deliverables', '5 hooks × 2 creators = 10 ads, each in 9:16 and 4:5']
    ],
    core: {
      'Angle': 'Skill transfer. The viewer already does QA at their current job; the ad names it.',
      'Audience': 'US adults 25–45 in hourly jobs: food service, retail, warehouses, admin. Detail-oriented, tired of shifts, think tech means years of coding. Awareness: problem-aware. They want out and don’t know QA exists.',
      'Message': 'If you’re the one who always spots the mistake, you can train to test software for a living.',
      'Creative direction': 'After-shift honesty. A real shift worker catches three “bugs” in one shift, then sees a real bug report and recognises the same skill. Phone camera, natural light, funny but never mocking the job they have now.',
      'Intended outcome': 'Lower the cost per qualified lead from $46 by bringing people who understand the job before they click, not just more leads.'
    },
    sections: [
      ['Evidence', 'Account data: lead volume is fine, lead quality isn’t. 41% of leads failed screening, so a qualified lead cost $46.\nSales calls and comments: in 60 call notes, “I’m not technical” came up 38 times, “bootcamps are a scam” 21 times, “I’m too old to start over” 17 times.\nCompetitor ads: of 50 bootcamp ads in Meta Ad Library, 36 led with salaries or “no experience needed”, which pulls in people who want a quick pay jump and drop out at screening.\nConclusion: explain what QA work is before the offer, using the viewer’s own job as proof. A viewer who doesn’t understand the job shouldn’t click.'],
      ['The brief', 'CORE'],
      ['What they say', '• “I’m not technical, I was bad at math.”\n• “Bootcamps are a scam, nobody gets hired.”\n• “I’m too old to start over.”\n• “What if I pay and still don’t get a job?”'],
      ['Insight (hypothesis)', 'They don’t see themselves as tech people. But they spend every shift catching other people’s mistakes, and that is the core of QA.'],
      ['Reasons to believe', '• Program: Software QA Engineering, built for career changers\n• Money-back guarantee if you don’t land a tech job within a year of graduating (eligibility requirements apply)'],
      ['Characters', '• Creator A: Jasmine, 31. Shift lead at a busy fast-food place, 8 years in food service. Quick, a bit sarcastic, notices everything.\n• Creator B: Mike, 41. Warehouse picker, checks orders against lists all day. Calm, plain-spoken.\nBoth must have the job they play, or have had it recently. They speak in their own words; the script is a guide.'],
      ['Locations and props', '• Workplace or a set dressed as one: counter, tray, receipt printer (Jasmine); shelves and a scanner (Mike)\n• The car in the parking lot after a shift\n• Kitchen table at night with a laptop\n• Props: receipt with the same item charged twice, menu board with a typo, a real-looking bug report'],
      ['Hooks', 'HOOKS'],
      ['Script (Creator A, H1)', 'SCRIPT'],
      ['Ad copy', 'COPY'],
      ['Notes for the editor', '• Bug counter top-right: “Bugs found: 1 / 2 / 3”, short error sound on each\n• Each hook gets its own first 3 s; from 3 s on, the body is shared per creator\n• The bug report insert must be readable: hold it 3 s, zoom on “Expected” and “Actual”\n• Terms line on screen for at least 2 s, large enough to read on a phone'],
      ['Production specs', '• Phone footage, 1080×1920, no studio light\n• Captions on every line, key word highlighted in the brand colour\n• No music in the first 12 s, light beat after the reveal\n• File names: CRR-QA-03_H1_A_9x16_v1.mp4'],
      ['Mandatories', '• The guarantee always appears with “eligibility requirements apply”\n• No salary numbers, no “guaranteed job”, no before/after income\n• Paid partnership disclosed in creator posts\n• No real restaurant or store brand in frame'],
      ['Test plan', '• Hypothesis: skill-transfer hooks beat the current ads on cost per qualified lead, because they bring fewer people who only want a quick salary jump\n• Setup: 10 ads (5 hooks × 2 creators), one ad set, broad audience, equal starting budget\n• Read: CTR and form completion after 3 days; lead-to-qualified rate from sales after 7 days\n• Decide: scale every ad under $40 per qualified lead; re-hook the rest; cast two more creators from other hourly jobs for the winning hooks'],
      ['Result', 'RESULT']
    ],
    hooks: [
      ['H1 · Skill transfer', 'Jasmine at the counter holds up a receipt and circles a line with a red pen', '“I catch about forty mistakes a shift. Turns out that’s a job in tech.”', 'Spotting mistakes = a tech skill?'],
      ['H2 · Identity', 'In the car after a shift, still in uniform, headset around her neck', '“I always thought tech was for people who’ve been coding since they were twelve.”', 'Zero coding background'],
      ['H3 · Risk reversal', 'Phone screen: the guarantee section of the program page, her thumb scrolling', '“I almost didn’t apply. Then I read this part.”', 'Money-back guarantee*'],
      ['H4 · Job title', 'Close-up of a bug report: “Expected / Actual”, then cut to her face', '“This is a bug report. I write one in my head every shift.”', 'You already do this'],
      ['H5 · Manager', 'Mike in hi-vis, scanner in hand, deadpan to camera', '“My manager calls it attention to detail. Tech companies call it QA.”', 'Attention to detail = QA']
    ],
    script: [
      ['0–3 s', 'H1: Jasmine circles the double charge on a receipt and looks up at the camera', 'Spotting mistakes = a tech skill?', '“I catch about forty mistakes a shift. Turns out that’s a job in tech.”', 'Restaurant noise'],
      ['3–10 s', 'Fast montage, 2 s each: wrong order on the tray; menu board typo; the receipt with the same item twice', 'Bugs found: 1 · 2 · 3', '“Wrong order. Typo on the menu. A customer charged twice.”', 'Error sound on each bug'],
      ['10–18 s', 'Car after the shift. She takes off the headset and talks to camera.', 'In tech it’s called QA', '“My manager calls it attention to detail. In tech it’s called quality assurance, QA.”', 'Car door, quiet'],
      ['18–28 s', 'Screen insert: a bug report. Title, Steps, Expected, Actual. Zoom on Expected vs Actual.', 'QA engineers find bugs before users do', '“QA engineers test apps before you use them. Steps, what should happen, what actually happened. That’s my whole shift.”', 'Light beat starts'],
      ['28–40 s', 'Kitchen table at night, laptop open on the Careerist QA program page. She scrolls to the guarantee.', 'Money-back guarantee* · *Eligibility requirements apply', '“Careerist trains career changers for this. And if you don’t land a tech job within a year of graduating, you can get your tuition back. Read the terms.”', 'Beat continues'],
      ['40–48 s', 'Back to camera, half-smile. End card with button.', 'See if you qualify', '“So if you’re always the one who spots the mistake, check if you qualify. Link’s below.”', 'Beat ends on the button']
    ],
    copy: [
      ['Primary text', 'Wrong orders, typos, double charges: if you catch them all shift, you already think like a software tester. Careerist trains career changers for QA jobs, with a money-back guarantee (eligibility requirements apply).'],
      ['Headline', 'Spot mistakes? Test software.'],
      ['CTA button', 'Apply now']
    ],
    result: {
      stats: [['Cost per qualified lead', '$39.38', 'control $46'], ['Course ROAS', '2.86', 'average of 10 ads'], ['Qualified leads', '1,361', 'from 10 ads'], ['Spend', '$53,593', 'Q2 2022']],
      read: '• All 10 ads beat the $46 control (range $37.67–42.47)\n• The top ad brought 278 qualified leads at $37.67 with ROAS 3.00\n• ROAS stayed at 2.67–3.00 on every ad, so cheaper leads did not mean worse leads',
      next: '• Scale the six ads under $40 per qualified lead\n• Re-hook the four at $40–42 on the same body\n• Cast two more creators from other hourly jobs (nurse aide, cashier) for the winning hooks'
    }
  }
];
