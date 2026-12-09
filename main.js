{
/* =====================================================================
   HOW TO ADD YOUR OWN CONTENT
   Everything below in CONTENT is plain lists. To add something, copy
   one line, paste it underneath and change the words and file names.
   - Images live in assets/images/ and videos in assets/videos/.
     Write the path, e.g. 'assets/images/my-photo.webp', or just the
     file name with img('my-photo.webp') / vid('my-reel.mp4').
   - TESTIMONIALS stays empty until you have a real quote (with permission).
   ===================================================================== */
const img=f=>f.includes('/')?f:'assets/images/'+f, vid=f=>f.includes('/')?f:'assets/videos/'+f;

/* Your own photos and work (files in assets/images/) */
const CAROUSEL=['assets/images/cecii-mocktail-carousel-01.webp','assets/images/cecii-mocktail-carousel-02.webp','assets/images/cecii-mocktail-carousel-03.webp','assets/images/cecii-mocktail-carousel-04.webp','assets/images/cecii-mocktail-carousel-05.webp'];
const DUMP=['assets/images/cecii-dumplings-carousel-01.webp','assets/images/cecii-dumplings-carousel-02.webp','assets/images/cecii-dumplings-carousel-03.webp','assets/images/cecii-dumplings-carousel-04.webp','assets/images/cecii-dumplings-carousel-05.webp','assets/images/cecii-dumplings-carousel-06.webp'];
const CAROUSELS=[
 {slides:DUMP,name:'Gut Friendly Dumplings',caption:'Gut friendly dumplings 🥟 A simple recipe for homemade chive & egg dumplings. Save it and tag us when you make it!',
  intro:'A 6-slide recipe carousel for Cecii Health, designed from scratch by me and published as animated slides.',
  steps:[['Hook','“Gut Friendly Dumplings” over a hero dish, with the Chinese name (韭菜鸡蛋饺) nodding to the founder’s roots.'],['Why it’s good','Ingredients plus a simple “why is this good for your gut?”, with founder Cecilia cooking.'],['Three steps','Prep, wrap, cook & serve, with labelled ingredients, so it’s worth saving.'],['Payoff + CTA','“Save this recipe & tag us”, then “Finish the ritual with a Cecii shot”, which ties the recipe back to the product.']]},
 {slides:CAROUSEL,name:'1-min Fermented Gut Mocktail',caption:'1-min fermented gut mocktail 🍋 Save this recipe and tag us when you make it!',
  intro:'A 5-slide recipe carousel for Cecii Health’s Instagram, designed by me in Canva.',
  steps:[['Hook','“1-min fermented gut mocktail”, a quick win you can take in at a glance.'],['Recipe','Labelled ingredients, so it’s worth saving.'],['Payoff','The finished drink, with a line that turns a recipe into a daily habit.'],['Product reason','Why fermented, not just juiced.'],['CTA','“Save this recipe & tag us”, with the founder on the last slide, to drive saves and community content.']]},
 {slides:['assets/images/vaidya-subscribe-carousel-01.webp','assets/images/vaidya-subscribe-carousel-02.webp','assets/images/vaidya-subscribe-carousel-03.webp','assets/images/vaidya-subscribe-carousel-04.webp'],name:'Subscriber conversion carousel',ratio:'1587/2245',acct:'vaidya.nssagar',av:'V',sub:'Designed by Srishti',caption:'वैद्य जी के ख़ास परिवार से जुड़िए 🌿 Subscribe for subscriber-only videos, live Q&A and a subscriber badge.',
  intro:'A 4-slide Hindi carousel I designed for an Ayurveda & lifestyle creator’s Instagram, walking followers through subscribing step by step. There’s an animated version in the Videos tab too.',
  steps:[['Hook','“Join Vaidya ji’s special family”, which sells belonging rather than a paywall, with the subscriber perks listed up front.'],['Show, don’t tell','Real profile screenshots for each step: open the profile, then tap Subscribe, circled so nobody misses it.'],['Price clarity','₹119 a month, with the discount from ₹240 shown, so the cost is clear before anyone taps through.'],['Easy payment','Ends on UPI, a familiar way to pay for this audience, to remove the last bit of friction.'],['Written in Hindi','Most of this audience is in smaller cities and towns, so the carousel speaks their language.']]}
];
const PERSONAL_CAROUSELS=[
 {slides:['assets/images/dash-lime-spec-ad.webp'],name:'DASH flavour series: Lime',acct:'Personal project',av:'S',sub:'Spec ad · not commissioned by DASH Water',caption:'DASH Lime sparkling water, a static spec ad from my DASH flavour series',
  intro:'A spec ad I made for practice, not commissioned by or affiliated with DASH Water. It pairs with my DASH Cherry motion ad in the Videos tab.',
  steps:[['Hero','The can sits centre stage with a water splash, so the product is the first thing you see.'],['Flavour cue','Whole limes on a lime-green background tell you the flavour before you read a word.'],['Series system','Same layout as the Cherry ad with the colours swapped, so each flavour feels part of one family.']]},
 {slides:['assets/images/personal-london-christmas-carousel-02c.webp'],name:'Random whimsical things that bring me joy lately',acct:'Personal project',av:'S',sub:'Made by Srishti',caption:'random whimsical things that bring me joy lately 💫',
  intro:'A London lifestyle carousel I made for my own Instagram, from photos I took around the city at Christmas.',
  steps:[['Hook','A soft, relatable line in a desktop-style pop-up window, sitting over the photos so it reads first.'],['Story','Hyde Park Winter Wonderland and the Oxford Street lights, shot on my phone at night.'],['Design','A four-photo grid joined with binder rings and emoji stickers, so it feels like a personal scrapbook rather than an ad.']]},
 {slides:['assets/images/personal-ragebait-carousel-01.webp'],name:'Gets ragebaited vs Ragebaiter',acct:'Personal project',av:'S',sub:'Made by Srishti',caption:'Gets ragebaited ➝ Ragebaiter',
  intro:'A meme-format carousel I made for my own Instagram, putting a personal spin on the “gets ragebaited vs ragebaiter” trend.',
  steps:[['Trend','Picked up a format people already recognise, so the joke lands in a second.'],['Design','Cut-out photos with white outlines on a hand-drawn stripe background, with handwritten type and a doodled arrow.'],['Tone','Playful and personal, the kind of post people tag their friends in.']]}
];
const WORKFLOW=[
 ['Building the mood',['Pinterest','Cosmos','Coverjunkie'],'M4 5h16v14H4z M4 15l5-5 4 4 3-3 4 4',
  ['Before I design anything, I spend time on Pinterest, Cosmos and Coverjunkie collecting references: colours, textures, layouts, magazine covers, anything that captures how a brand should feel.','It’s the part that looks most like scrolling, but it saves me hours later. By the time I open Canva, I already know what I’m making.']],
 ['Catching the moment',['X','Instagram','TikTok'],'M12 3v4 M12 17v4 M3 12h4 M17 12h4 M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6',
  ['Most of my ideas start the same way: I’m scrolling X or Instagram and something makes me stop.','Then I go to TikTok to see if it’s actually moving: the sounds, the formats, the hooks people are copying. If it is, I’m already thinking about how the brand would say it.']],
 ['Checking the fit',['Claude','My notes app'],'M5 12l4 4 10-10',
  ['Before I run with a trend, I ask myself one thing: would this brand actually say this? If the answer is no, I let it go, even if it’s everywhere. A joke that doesn’t sound like the brand does more harm than staying quiet.','If it fits, I brainstorm and write the first draft myself, because that’s where the voice comes from. Then I talk it through with Claude, almost like a creative partner. I ask whether the hook is strong enough, or whether there’s a more honest or funnier way to say it.']],
 ['Making it real',['Canva','CapCut','Edits'],'M4 7h11v10H4z M15 10l5-3v10l-5-3',
  ['This is where the idea becomes something people can see. I design carousels and brand assets in Canva, and I shoot and edit short-form video in CapCut and Edits, usually with just my phone.','That’s how I’ve made short-form videos, carousels and UGC-style content for a wellness brand. It’s also how trend-led reels on my own account have reached over a million views.']],
 ['Giving AI a clear brief',['Claude','Gemini','ChatGPT','Canva AI'],'M6 4h9l3 3v13H6z M9 11h6 M9 15h6',
  ['When I use AI for visuals, I treat it the way I’d brief a creative team. For my portfolio, I wrote my own art direction guides in Claude, covering lighting, camera, colour and composition for each brand world. Then I create the visuals in Gemini, ChatGPT and Canva’s AI tools.','I also gave it rules. It never shows a real product, never makes up a result, and every AI visual is clearly labelled as conceptual. The real work always comes first.']],
 ['Learning from every post',['Social Champ','In-app analytics','Excel'],'M4 20V10 M10 20V4 M16 20v-7 M22 20H2',
  ['Once content is scheduled in Social Champ, I keep a close eye on the in-app analytics: what people saved, shared, watched to the end or scrolled past.','I bring those numbers into Excel to compare posts and spot patterns, and that’s what shapes my next content plan. Every post teaches me something about the audience.']]
];
const OLIVOUR_DECK=['assets/images/olivour-case-study-page-01.webp','assets/images/olivour-case-study-page-02.webp','assets/images/olivour-case-study-page-03.webp','assets/images/olivour-case-study-page-04.webp','assets/images/olivour-case-study-page-05.webp','assets/images/olivour-case-study-page-06.webp','assets/images/olivour-case-study-page-07.webp','assets/images/olivour-case-study-page-08.webp','assets/images/olivour-case-study-page-09.webp','assets/images/olivour-case-study-page-10.webp','assets/images/olivour-case-study-page-11.webp','assets/images/olivour-case-study-page-12.webp'];
const OLIV={feed:[['assets/images/olivour-feed-01.webp','Feed post · The table is a stage.'],['assets/images/olivour-feed-02.webp','Feed post · Shaped by hand.'],['assets/images/olivour-feed-03.webp','Feed post · Dressed for the table.'],['assets/images/olivour-feed-04.webp','Feed post · Poured with care.'],['assets/images/olivour-feed-05.webp','Feed ad · Dressed for the table.']],
 carousel:['assets/images/olivour-carousel-01.webp','assets/images/olivour-carousel-02.webp','assets/images/olivour-carousel-03.webp','assets/images/olivour-carousel-04.webp','assets/images/olivour-carousel-05.webp'],story:'assets/images/olivour-story.webp'};
const VIDS={dash:'assets/videos/dash-cherry-spec-ad.mp4',event:'assets/videos/event-promotion.mp4',thisorthat:'assets/videos/this-or-that.mp4',product:'assets/videos/product-promotion.mp4',trend:'assets/videos/trend-reel.mp4',vaidya:'assets/videos/vaidya-subscribe-reel.mp4'};
const SHOOT={product:'assets/images/cecii-mocktail-product-shoot.webp',setup:'assets/images/cecii-event-setup.webp',pilates:'assets/images/cecii-pilates-event.webp'};
const MINE={headshot:'assets/images/srishti-headshot.webp',aadnevik:'assets/images/poster-aadnevik.webp',unilever:'assets/images/poster-unilever.webp',editorial:'assets/images/srishti-editorial.webp',candid:'assets/images/srishti-candid.webp',workshop:'assets/images/cecii-workshop.webp'};

const ABOUT_PHOTO='assets/images/srishti-about.webp';
const CONTENT={
  heroPhoto:MINE.headshot,
  aboutPhoto:ABOUT_PHOTO,
  contactPhoto:MINE.headshot,
  stopVideo:'assets/videos/trend-reel.mp4',

  services:[
    ['Short-form video','Ideas, scripts and edits for TikTok and Reels, built to win the first seconds.'],
    ['Script writing','Hook, body and CTA scripts for founder-led and product-led content.'],
    ['UGC & creator content','Natural, on-camera content and outreach to creators who fit the brand.'],
    ['Content planning','Calendars, content pillars and visual competitor research.'],
    ['Performance reporting','Weekly reports that turn views and skip rates into next week’s plan.'],
    ['Brand & design','Positioning, identity and Canva carousels: strategy to shelf to feed.']],

  stats:[[450,'+','%','TikTok views vs previous 60 days'],[61,'','%','of Instagram views from Reels'],[58,'','%','of Instagram views from non-followers'],[91,'','%','of TikTok views from the For You feed']],

  photos:[
    [SHOOT.product,'Cecii Health · Mocktail product shoot'],
    [SHOOT.setup,'Cecii Health · Event table set-up'],
    [SHOOT.pilates,'Cecii Health · Product in context, pilates event'],
    [MINE.workshop,'Cecii Health · Wellness workshop'],
    [DUMP[0],'Cecii Health · Dumplings carousel'],
    [CAROUSEL[0],'Cecii Health · Mocktail carousel'],
    [OLIV.feed[0][0],'OLIVOUR · Campaign poster'],
    [OLIV.feed[1][0],'OLIVOUR · Shaped by hand'],
    [OLIV.feed[2][0],'OLIVOUR · Dressed for the table'],
    [OLIV.feed[3][0],'OLIVOUR · Poured with care'],
    [OLIV.carousel[1],'OLIVOUR · Unboxing, the box'],
    [MINE.unilever,'Unilever · MBA campaign poster'],
    [MINE.aadnevik,'AADNEVIK · MBA campaign poster'],
    [MINE.headshot,'Me · Headshot'],
    [MINE.candid,'Me · Off duty'],
    [MINE.editorial,'Me · Editorial']],

  videos:[
    [VIDS.trend,'Trend-based reel','Cecii Health'],
    [VIDS.product,'Product promotion video','Cecii Health'],
    [VIDS.event,'Event promotion reel','Cecii Health · on camera'],
    [VIDS.thisorthat,'“This or that” trend reel','Cecii Health · education pillar'],
    [VIDS.vaidya,'Subscriber conversion carousel, animated','@vaidya.nssagar · Ayurveda & lifestyle creator'],
    [VIDS.dash,'DASH flavour series: Cherry','Personal spec ad · not commissioned by DASH Water']],

  credentials:[
    ['assets/images/cert-hubspot.jpg','HubSpot','Social Media Marketing','#892325'],
    ['assets/images/cert-cmi-level7.jpg','CMI Level 7','Strategic Management & Leadership','#250202'],
    ['assets/images/cert-inside-lvmh.jpg','Inside LVMH','In progress','#892325',true],
    ['assets/images/cert-course-rep.jpg','Course Representative','Coventry University London','#250202']],

  testimonials:[ /* e.g. ['Cecilia Wu','Founder, Cecii Health','Her quote here, word for word.'] */ ],

  projects:[
   {id:'cecii',group:'brand',title:'Cecii Health',kick:'Internship · Summer 2026',line:'Short-form content, weekly reporting and pop-up events for a London gut-wellness brand',
    cover:'assets/images/cecii-gut-shot-packaging.webp',
    meta:[['Role','Digital Marketing Intern'],['Brand','Cecii Health, gut wellness'],['Channels','Instagram · TikTok'],['Tools','Insights · TikTok Analytics · Canva · CapCut']],
    body:`<h3>The challenge</h3><p>A small team with young Instagram and TikTok accounts needed to learn fast which topics and formats were worth repeating, and stop spending time on content that didn’t land.</p>
<h3>My approach: a weekly test-and-learn loop</h3><div class="loop"><div><b>Diagnose</b><p>Logged every post weekly (views, likes, skip rate) and found the pattern behind what performed.</p></div><div><b>Script & create</b><p>Wrote hook, body and CTA scripts and designed Canva carousels built around what the data showed.</p></div><div><b>Publish & track</b><p>Posted to a weekly cadence and recorded planned against actual output, even in weeks we missed target.</p></div><div><b>Report & recommend</b><p>Turned each week’s findings into clear recommendations for the next week.</p></div></div>
<h3>What didn’t work, and what I learned</h3><p>One office-humour skit, “When you work with a GenZ intern”, lost <b>69% of viewers in the first seconds</b> (from my 15 August report). It taught me to script the hook before anything else.</p>
<h3>Beyond organic: TikTok Shop ad test plan <span class="flag">Proposed, not launched</span></h3><p>I benchmarked competitor ads and wrote a paid test plan covering creative concepts, a test budget of £15–25 per day per creative, and the KPIs that would decide which ad to scale.</p>
<h3>Offline: pop-ups and community events</h3><p>I worked the Cecii stand at pop-ups, sampling the juice shots, talking people through the range and inviting them into the brand’s community, and supported wellness workshops like a studio pilates session. Seeing how people reacted in person fed straight back into what we posted.</p>
<h3>What the brand’s accounts did during my internship</h3><p>58% of Instagram views came from non-followers and 61% from Reels. TikTok post views rose 450% against the previous 60 days, from a low base, with 91% coming through the For You feed.</p>`,
    shots:[SHOOT.product,SHOOT.setup,SHOOT.pilates,MINE.workshop,...DUMP,...CAROUSEL]},
   {id:'creator',group:'brand',title:'Independent creator account',kick:'Audience CRM & partnerships · 2 years',line:'Running the audience side of a creator account with 1.9M Facebook and 300K Instagram followers',
    coverHtml:`<div class="ncov"><div class="big">1.9M <span style="opacity:.55">+</span> 300K<small>FACEBOOK · INSTAGRAM FOLLOWERS</small></div><div class="nt"><i style="background:#250202">✉</i><span><b>Messages</b>New DMs to reply to</span></div><div class="nt"><i style="background:#F10222">★</i><span><b>Subscriptions</b>New subscriber</span></div><div class="nt"><i style="background:#FFF9F2">◆</i><span><b>Partnerships</b>Brand collaboration enquiry</span></div></div>`,
    meta:[['Role','Audience CRM & partnerships'],['Scale','1.9M Facebook · 300K Instagram followers'],['Duration','2 years'],['Tools','Facebook · Instagram · Gmail']],
    body:`<h3>What I handled</h3><p>For two years I ran the audience side of an independent creator’s account. The content itself was the creator’s own and fully organic. My job was everything around it, so the community felt looked after.</p>
<ul><li><b>Inbox and DMs:</b> replying to messages and comments from followers.</li><li><b>Facebook subscriptions:</b> managing the account’s subscribers.</li><li><b>Email:</b> sending bulk emails to the audience through Gmail.</li><li><b>Thumbnails:</b> designing thumbnails for the account’s posts.</li><li><b>Brand partnerships:</b> reaching out to brands for collaborations.</li></ul>
<h3>What I learned about the audience</h3><p>Most of the audience came from tier-3 cities and towns. That taught me something I now bring to every brand: polish isn’t always the point. Adding more structure to the creator’s organic content would have made it feel less relatable, so the CRM side was about responding quickly and warmly, not changing the voice.</p>
<p class="quote">Community is built in the replies, not just the posts.</p>`,
    shots:[]},
   {id:'olivour',poster:true,group:'self',deck:OLIVOUR_DECK,campaign:OLIV,title:'OLIVOUR',kick:'Self-initiated brand · Strategy to shelf to feed',line:'A premium olive-oil brand I built from nothing, with a 12-page case study',
    cover:OLIV.feed[0][0],
    meta:[['Type','Conceptual portfolio project'],['Market','UK city hosts'],['Tools','Canva · AI image tools · LinkedIn']],
    body:`<p>I set myself a brief: launch a premium olive-oil brand from nothing. Competitors sell origin and taste, so I positioned OLIVOUR on the moment the oil reaches the table, and made the glass pourer a table piece people keep and refill.</p>
<h3>What I built</h3><ul><li>Positioning and audience insight: UK city hosts who buy objects, not condiments</li><li>Name, wordmark, palette, typography and a full packaging system</li><li>AI art direction: every visual briefed, reviewed and held to one written spec</li><li>Launch campaign: feed posts, an ad, a story and a short-video concept, each with an objective and the metric I’d judge it by</li><li>A LinkedIn carousel that tells the whole story</li></ul>
<p class="quote">I can find the gap, make the brand decisions and ship the content myself, with a commercial reason behind every choice.</p><p class="fine" style="text-align:left">Conceptual project; visuals AI-generated under my art direction.</p>`,
    shots:['assets/images/olivour-packaging.jpg','assets/images/olivour-gift-box.jpg','assets/images/olivour-cultured-host.jpg','assets/images/olivour-tray.jpg','assets/images/olivour-the-pour.jpg']},
   {id:'unilever',poster:true,group:'mba',title:'Unilever',kick:'MBA · ★ Distinction · Leadership, Strategy & Change',line:'Protecting purpose-led trust while budgets move to social',
    cover:MINE.unilever,
    meta:[['Scope','Global FMCG · 3.4bn consumers · 190+ countries'],['Grade','Distinction'],['Poster','Conceptual, designed by me for the MBA'],['Skills','Strategic analysis · Balanced Scorecard']],
    body:`<h3>The challenge</h3><p>A new CEO is moving half the ad budget to social media and scaling up influencer marketing 20x. The risk: losing the purpose-led trust that makes brands like Dove work.</p>
<h3>My strategy</h3><p>Two CEO-level proposals: make sustainability a measured driver of brand performance (purpose-led brands grow 1.5x faster), and build a Global Marketing Intelligence Academy to turn AI marketing into a lasting skill across the business.</p>
<h3>Skills</h3><p>Strategic analysis · Change leadership · AI in marketing · Balanced Scorecard</p>`,shots:[]},
   {id:'aadnevik',poster:true,group:'mba',title:'AADNEVIK',kick:'MBA · ★ Distinction · Digital Marketing Communication & Analytics',line:'Making a London couture label as findable as it is famous',
    cover:MINE.aadnevik,
    meta:[['Brand','London luxury couture label'],['Grade','Distinction'],['Poster','Conceptual, designed by me for the MBA'],['Plan','12 months']],
    body:`<h3>The challenge</h3><p>3M+ Instagram followers and A-list celebrity clients, but a website few people find.</p>
<h3>My strategy</h3><p>A 12-month digital plan: SEO plus GEO (getting the brand cited in ChatGPT and Google AI answers), tiered influencers, TikTok storytelling and a VIP membership. It grows reach without diluting exclusivity.</p>
<h3>Targets</h3><p>+40% website traffic · +25% customer retention</p>`,shots:[]}
  ]
};

/* ===================================================================== */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const im=(src,alt='',cls='')=>`<img src="${esc(src)}" alt="${esc(alt)}" ${cls?`class="${cls}"`:''} loading="lazy">`;

/* fill static photos */
$('#heroPh').innerHTML=im(CONTENT.heroPhoto,'Srishti Sagar');
$('#aboutPh').innerHTML=im(CONTENT.aboutPhoto,'Srishti');
$('#cph').innerHTML=im(CONTENT.contactPhoto,'Srishti in London');
$('#msgAv').innerHTML=im(CONTENT.heroPhoto,'');
$('#stopVid').src=CONTENT.stopVideo;

/* services */
$('#svc').innerHTML=CONTENT.services.map(([t,p],i)=>`<div class="s rv d${i%3}"><div class="tl"><i></i><i></i><i></i></div><h3>${esc(t)}</h3><p>${esc(p)}</p></div>`).join('');
/* stats */
$('#stats').innerHTML=CONTENT.stats.map(([n,pre,suf,l],i)=>`<div class="st rv d${i}"><b data-to="${n}" data-pre="${pre}" data-suf="${suf}">${pre}0${suf}</b><span>${esc(l)}</span></div>`).join('');
/* works */
const GROUPS=[['brand','Brand work','Real roles, real brands'],['self','Self-initiated','A brand I built from scratch'],['mba','Selected MBA work','★ Distinction projects, Coventry University London']];
let wn=0;const tsrc=p=>p.cover;const thumb=p=>p.cover?`<span class="th">${im(img(tsrc(p)),'')}</span>`:`<span class="th tx">1.9M</span>`;
const HEADS={cecii:['How I helped Cecii’s TikTok views grow 450%','Weekly test-and-learn reels, from a low base · 91% of views via For You'],
 creator:['How I looked after a 1.9M-follower community','DMs, Facebook subscriptions, bulk email and brand outreach, for 2 years'],
 olivour:['How I built a premium olive-oil brand from zero','Positioning, identity, packaging and a launch campaign · conceptual project'],
 unilever:['How Unilever can go social without losing trust','★ Distinction · two CEO-level proposals for a shift to social and influencers'],
 aadnevik:['How I’d make a couture label as findable as it is famous','★ Distinction · a 12-month SEO, GEO and TikTok plan targeting +40% traffic']};
const workCard=p=>{wn++;const [h,l]=HEADS[p.id]||[p.title,p.line];return `<button class="wrow" data-p="${p.id}"><span class="n">${String(wn).padStart(2,'0')}</span>${thumb(p)}<span><span class="br">${esc(p.title)} <i>·</i> ${esc(p.kick.split(' · ')[0])}</span><b>${esc(h)}</b><span class="ln">${esc(l)}</span></span><span class="ar" aria-hidden="true">→</span></button>`};
$('#works').innerHTML=GROUPS.map(([g,t,sub])=>{const ps=CONTENT.projects.filter(p=>p.group===g);return ps.length?`<div class="widx rv"><div class="wh"><h3>${esc(t)}</h3><span>${esc(sub)}</span></div>${ps.map(workCard).join('')}</div>`:''}).join('');
/* hover preview follows the cursor */
{const pv=$('#wprev');let px=0,py=0,lx=0;
 $$('.wrow').forEach(r=>{const p=CONTENT.projects.find(q=>q.id===r.dataset.p);
  r.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;pv.innerHTML=p.cover?im(img(tsrc(p)),''):'<div class="tx">1.9M<br>+ 300K</div>';pv.classList.add('on')});
  r.addEventListener('pointerleave',()=>pv.classList.remove('on'));
  r.addEventListener('pointermove',e=>{const v=Math.max(-12,Math.min(12,(e.clientX-lx)*.6));lx=e.clientX;pv.style.transform=`translate(${e.clientX+28}px,${e.clientY-140}px) rotate(${v}deg)`})})}

/* photos */
$('#pgrid').innerHTML=CONTENT.photos.map(([f,c],i)=>`<button class="pg" data-i="${i}" aria-label="Open ${esc(c)}">${im(img(f),c)}<span>${esc(c)}</span></button>`).join('');
/* videos */
$('#vids').innerHTML=CONTENT.videos.map(([f,t,b],i)=>`<div class="v rv d${i%4}"><div class="ph"><video muted loop playsinline preload="metadata" src="${esc(vid(f))}"></video><button class="snd" aria-label="Unmute">🔇</button></div><b>${esc(t)}</b><small>${esc(b)}</small></div>`).join('');
/* wallet */
$('#walletBox').innerHTML=CONTENT.credentials.map(([f,t,s,c,prog])=>`<button class="pass${prog?' prog':''}" style="background:${esc(c)}"><span class="h"><b>${esc(t)}</b><small>${esc(s)}</small></span><span class="img">${im(img(f),t+(prog?' course, in progress':' certificate'))}${prog?'<span class="stamp">In progress<small>Certificate on completion</small></span>':''}</span></button>`).join('');
/* testimonials */
if(CONTENT.testimonials.length){$('#kind').hidden=false;
  $('#tst').innerHTML=CONTENT.testimonials.map(([n,r,q])=>`<div class="card rv"><div class="bar"><span class="back">‹ ${esc(n)}, ${esc(r)}</span><span class="circ">•••</span></div><p>${esc(q)}</p></div>`).join('')}

/* feed tiles for intro */
const feedImgs=CONTENT.photos.map(p=>img(p[0]));
$('#feed').innerHTML=[0,1,2,3,4].map(c=>`<div class="col">${Array.from({length:7},(_,k)=>`<div class="tile">${im(feedImgs[(c*3+k)%feedImgs.length])}</div>`).join('')}</div>`).join('');

/* ---------- intro scroll story ---------- */
const lays=$$('.lay');
$('#boardCv').innerHTML=[DUMP[0],DUMP[2],DUMP[5]].map(u=>`<img src="${u}" alt="">`).join('');
const intro=$('#intro'),stage=$('#stage'),feed=$('#feed'),lines=$$('.lines p'),stop=$('#stop'),hero=$('#hero'),hint=$('#hint'),cols=$$('.col',feed),stopVid=$('#stopVid');
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
let lastScene=-2;
const story=()=>{
  const r=intro.getBoundingClientRect(),len=intro.offsetHeight-innerHeight,p=clamp(-r.top/len);
  stage.style.setProperty('--p',p.toFixed(3));
  cols.forEach((c,i)=>c.style.transform=`translateY(${-(p*55+(i%2?8:0))*(i%2?.8:1.1)}%)`);
  const scene=p<.03?-1:p<.17?0:p<.33?1:p<.49?2:p<.65?3:p<.81?4:5;
  feed.classList.toggle('blur',scene>=1);feed.classList.toggle('gone',scene>=3);
  lines.forEach((l,i)=>l.classList.toggle('on',i===scene));
  lays.forEach(l=>l.classList.toggle('on',+l.dataset.s===scene));
  const sp=clamp((p-.49)/.08);
  stop.style.setProperty('--s',(.5+sp*.5).toFixed(3));stop.style.setProperty('--rot',(8-sp*8).toFixed(2)+'deg');
  stop.style.setProperty('--o',scene===3?1:0);
  if(scene!==lastScene){ if(scene===3)stopVid.play().catch(()=>{});else stopVid.pause(); lastScene=scene }
  hero.classList.toggle('on',scene===5);
  hint.style.opacity=p<.05?1:0;
};
if(calm){intro.style.height='100svh';hero.classList.add('on');feed.classList.add('gone');$$('.lines').forEach(l=>l.remove());$('#hint').remove();$('#skip').remove()}
else{addEventListener('scroll',story,{passive:true});addEventListener('resize',story);story()}
$('#skip')?.addEventListener('click',()=>scrollTo({top:intro.offsetTop+intro.offsetHeight-innerHeight,behavior:'smooth'}));

/* live London clock */
const tick=()=>{try{$('#clock').textContent='London · '+new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',hour:'2-digit',minute:'2-digit'}).format(new Date())}catch{}};
tick();setInterval(tick,30000);

/* nav */
const nav=$('#nav'),navLinks=$$('nav .links a');
addEventListener('scroll',()=>nav.classList.toggle('solid',scrollY>intro.offsetHeight-200),{passive:true});
const secIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)navLinks.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$$('main section[id]').forEach(s=>secIO.observe(s));

/* reveal */
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(el=>rio.observe(el));

/* count-up */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const el=e.target,to=+el.dataset.to,pre=el.dataset.pre,suf=el.dataset.suf;
  if(calm){el.textContent=pre+to+suf;return}const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/1500);el.textContent=pre+Math.round(to*(1-(1-k)**3))+suf;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.6});
$$('[data-to]').forEach(el=>cio.observe(el));

/* videos */
const vio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.play().catch(()=>{});else e.target.pause()}),{threshold:.35});
$$('.v video').forEach(v=>vio.observe(v));
$$('.snd').forEach(b=>b.addEventListener('click',()=>{const v=b.parentElement.querySelector('video');const was=v.muted;
  $$('.v video').forEach(o=>o.muted=true);$$('.snd').forEach(o=>{o.textContent='🔇';o.setAttribute('aria-label','Unmute')});
  v.muted=!was;if(!v.muted){b.textContent='🔊';b.setAttribute('aria-label','Mute')}v.play().catch(()=>{})}));
const tilt=(el,a)=>{if(calm)return;el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`rotateY(${x*a}deg) rotateX(${-y*a}deg)`});el.addEventListener('pointerleave',()=>el.style.transform='')};
$$('.v .ph').forEach(p=>tilt(p,16));tilt($('#aboutPh'),10);

/* wallet */
$$('.pass').forEach((p,i)=>p.addEventListener('click',()=>show(i,CONTENT.credentials.map(([f,t,s])=>[f,t+' · '+s]))));

/* lightbox */
const lb=$('#lb'),lbImg=$('img',lb),lbCap=$('.cap',lb);let li=0;
let lbList=CONTENT.photos;const show=(i,list)=>{if(list)lbList=list;else if(i!==li+1&&i!==li-1)lbList=CONTENT.photos;li=(i+lbList.length)%lbList.length;const [f,c]=lbList[li];lbImg.src=img(f);lbImg.alt=c;lbCap.textContent=c;lb.classList.add('show')};
$$('.pg').forEach(b=>b.addEventListener('click',()=>show(+b.dataset.i,CONTENT.photos)));
/* visual peek: two moving rows of real work */
{const A=[[SHOOT.product,'Cecii Health · Mocktail product shoot'],...DUMP.map((f,i)=>[f,'Cecii Health · Dumplings carousel, slide '+(i+1)]),[MINE.unilever,'Unilever · MBA campaign poster'],...OLIV.feed.map(([f,c])=>[f,'OLIVOUR · '+c]),[SHOOT.pilates,'Cecii Health · Pilates event']];
 const B=[...CAROUSEL.map((f,i)=>[f,'Cecii Health · Mocktail carousel, slide '+(i+1)]),[MINE.aadnevik,'AADNEVIK · MBA campaign poster'],...OLIV.carousel.map((f,i)=>[f,'OLIVOUR · Carousel, slide '+(i+1)]),[SHOOT.setup,'Cecii Health · Event table set-up'],...OLIVOUR_DECK.slice(0,4).map((f,i)=>[f,'OLIVOUR · Case study, page '+(i+1)])];
 const row=(el,L)=>{el.innerHTML=[...L,...L].map(([f,c],i)=>`<button data-i="${i%L.length}" aria-label="Open ${esc(c)}"${i>=L.length?' tabindex="-1" aria-hidden="true"':''}>${im(img(f),c)}</button>`).join('');$$('button',el).forEach(b=>b.addEventListener('click',()=>show(+b.dataset.i,L)))};
 row($('#mq1'),A);row($('#mq2'),B)}

$('.pv',lb).addEventListener('click',e=>{e.stopPropagation();show(li-1,lbList)});$('.nx',lb).addEventListener('click',e=>{e.stopPropagation();show(li+1,lbList)});
$('.x',lb).addEventListener('click',()=>lb.classList.remove('show'));lb.addEventListener('click',e=>{if(e.target===lb)lb.classList.remove('show')});

/* project sheets */
const sheet=$('#sheet'),panel=$('#panel');let lastFocus;
const openP=id=>{const p=CONTENT.projects.find(x=>x.id===id);if(!p)return;lastFocus=document.activeElement;
  $('#sheetT').textContent=p.title;
  $('#sheetC').innerHTML=`<div class="cover${p.poster?' pc':''}">${p.coverHtml||(p.poster?`<span class="bg" style="background-image:url('${img(p.cover)}')"></span>${im(img(p.cover),p.title)}`:im(img(p.cover),p.title))}</div><div class="kick">${esc(p.kick)}</div><h2>${esc(p.title)}</h2><p style="font-size:18px">${esc(p.line)}</p>
   <div class="meta">${p.meta.map(([k,v])=>`<div><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join('')}</div>${p.deck?`<div class="deckwrap"><h3 style="margin-top:0">The full case study · ${p.deck.length} pages</h3><div class="deck" tabindex="0" aria-label="Case study pages, use arrow keys">${p.deck.map((u,i)=>`<img src="${u}" alt="${esc(p.title)} case study, page ${i+1} of ${p.deck.length}" loading="lazy">`).join('')}</div><div class="decknav"><button class="dp" aria-label="Previous page">‹</button><span class="pg2">1 / ${p.deck.length}</span><span class="bar2"><i></i></span><button class="dn" aria-label="Next page">›</button></div></div>`:''}${p.campaign?`<h3>The launch campaign · built in Canva</h3><p>Four feed posts, a five-slide unboxing carousel, a feed ad and a story. All are concept work: no media was bought and nothing ran.</p><div class="camp"><div class="cgrid">${p.campaign.feed.map(([u,c],i)=>`<button class="ct" data-ci="${i}" aria-label="Open ${esc(c)}"><img src="${u}" alt="${esc(c)}" loading="lazy"></button>`).join('')}</div><div class="cside"><div class="cphone"><img src="${p.campaign.story}" alt="OLIVOUR story ad" loading="lazy"></div><small>Story ad · 9:16</small></div></div><h3>Unboxing carousel · “An unboxing in four beats”</h3><div class="deckwrap" style="max-width:460px"><div class="deck p45" tabindex="0" aria-label="Unboxing carousel slides">${p.campaign.carousel.map((u,i)=>`<img src="${u}" alt="Unboxing carousel slide ${i+1} of ${p.campaign.carousel.length}" loading="lazy">`).join('')}</div><div class="decknav"><button class="dp" aria-label="Previous slide">‹</button><span class="pg2">1 / ${p.campaign.carousel.length}</span><span class="bar2"><i></i></span><button class="dn" aria-label="Next slide">›</button></div></div>`:''}${p.body}
   ${p.shots.length?`<h3>Gallery</h3><div class="shots">${p.shots.map(s=>im(img(s),p.title)).join('')}</div>`:''}`;
  $$('#sheetC .deckwrap').forEach(w=>{const dk=$('.deck',w),n=dk.children.length,pg=$('.pg2',w),bar=$('.bar2 i',w),cur=()=>Math.round(dk.scrollLeft/Math.max(1,dk.clientWidth)),
    sync=()=>{const i=cur();pg.textContent=`${i+1} / ${n}`;bar.style.width=((i+1)/n*100)+'%'},go=i=>dk.scrollTo({left:Math.max(0,Math.min(n-1,i))*dk.clientWidth,behavior:calm?'auto':'smooth'});
    dk.addEventListener('scroll',sync,{passive:true});$('.dp',w).addEventListener('click',()=>go(cur()-1));$('.dn',w).addEventListener('click',()=>go(cur()+1));
    dk.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();e.stopPropagation();go(cur()+1)}if(e.key==='ArrowLeft'){e.preventDefault();e.stopPropagation();go(cur()-1)}});setTimeout(sync,50)});
  $$('#sheetC .ct').forEach(b=>b.addEventListener('click',()=>show(+b.dataset.ci,p.campaign.feed)));
  sheet.classList.add('show');panel.scrollTop=0;document.body.style.overflow='hidden';
  requestAnimationFrame(()=>requestAnimationFrame(()=>sheet.classList.add('up')));$('#sheetX').focus();
  try{history.replaceState(null,'','#'+id)}catch{}};
const closeP=()=>{sheet.classList.remove('up');document.body.style.overflow='';setTimeout(()=>sheet.classList.remove('show'),500);lastFocus?.focus();try{history.replaceState(null,'','#work')}catch{}};
$$('[data-p]').forEach(b=>b.addEventListener('click',()=>openP(b.dataset.p)));
$('#sheetX').addEventListener('click',closeP);$('.scrim',sheet).addEventListener('click',closeP);
if(CONTENT.projects.some(p=>'#'+p.id===location.hash))setTimeout(()=>openP(location.hash.slice(1)),300);

/* spotlight search */
const spot=$('#spot'),spIn=$('#spotIn'),spList=$('#spotList');
const items=[...navLinks.map(a=>({t:a.textContent,k:'Section',go:()=>location.hash=a.getAttribute('href')})),
  ...['Carousels','Videos','Photos'].map(t=>({t,k:'Work',go:()=>showTab(t.toLowerCase())})),
  ...CONTENT.projects.map(p=>({t:p.title,k:'Project',go:()=>openP(p.id)})),
  {t:'Copy my email',k:'Action',go:()=>copy('srishti.sagarconnect@gmail.com')}];
let hits=[],hi=0;
const render=()=>{const q=spIn.value.trim().toLowerCase();hits=items.filter(x=>!q||x.t.toLowerCase().includes(q)||x.k.toLowerCase().includes(q));hi=0;
  spList.innerHTML=hits.map((x,i)=>`<li><button data-h="${i}" class="${i===0?'hi':''}">${esc(x.t)}<small>${esc(x.k)}</small></button></li>`).join('')||'<li style="padding:14px">No results</li>'};
const openS=()=>{spot.classList.add('show');spIn.value='';render();spIn.focus()},closeS=()=>spot.classList.remove('show');
$('#spotBtn').addEventListener('click',openS);
spot.addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(b){closeS();hits[+b.dataset.h].go()}else if(e.target===spot)closeS()});
spIn.addEventListener('input',render);
spIn.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();hi=clamp(hi+(e.key==='ArrowDown'?1:-1),0,hits.length-1);$$('[data-h]').forEach((b,i)=>b.classList.toggle('hi',i===hi))}
  if(e.key==='Enter'&&hits[hi]){closeS();hits[hi].go()}});
addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openS()}
  if(e.key==='Escape'){closeS();lb.classList.remove('show');if(sheet.classList.contains('show'))closeP()}
  if(lb.classList.contains('show')){if(e.key==='ArrowRight')show(li+1,lbList);if(e.key==='ArrowLeft')show(li-1,lbList)}});

/* messages */
const toast=$('#toast');let tt;
const say=m=>{toast.textContent=m;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('show'),2400)};
const copy=async t=>{try{await navigator.clipboard.writeText(t);say('Email copied ✦')}catch{say(t)}};
$$('[data-copy]').forEach(b=>b.addEventListener('click',()=>copy(b.dataset.copy)));
$$('[data-q]').forEach(b=>b.addEventListener('click',()=>{$('#msg').value=b.dataset.q;$('#msg').focus()}));
const thread=$('#thread'),typing=$('#typing');
const bubs=$$('.bub',thread);
const tio=new IntersectionObserver((es,o)=>es.forEach(e=>{if(!e.isIntersecting)return;o.disconnect();
  bubs.forEach((b,i)=>setTimeout(()=>b.classList.add('in'),calm?0:300+i*650))}),{threshold:.4});
tio.observe(thread);
$('#compose').addEventListener('submit',e=>{e.preventDefault();const t=$('#msg').value.trim();if(!t)return;
  const me=document.createElement('div');me.className='bub me in';me.textContent=t;thread.insertBefore(me,typing);$('#msg').value='';
  typing.classList.add('on');
  setTimeout(()=>{typing.classList.remove('on');const r=document.createElement('div');r.className='bub them in';
    r.innerHTML='Thank you! Opening your email app so it reaches me. If it doesn’t open, write to <a href="mailto:srishti.sagarconnect@gmail.com">srishti.sagarconnect@gmail.com</a>';
    thread.insertBefore(r,typing);
    location.href='mailto:srishti.sagarconnect@gmail.com?subject='+encodeURIComponent('Hello from your portfolio')+'&body='+encodeURIComponent(t)},1300)});
/* ---------- instagram carousels ---------- */
const igRow=(c,k)=>`<div class="igrow ${k%2?'alt':''}">
 <div class="card ig rv" data-ig="${k}">
  <div class="hd"><span class="av"><b>${esc(c.av||'C')}</b></span><span><strong>${esc(c.acct||'ceciihealth')}</strong><small>${esc(c.sub||'Designed by Srishti')}</small></span><span class="circ">•••</span></div>
  <div class="stage2"><div class="slides"${c.ratio?` style="aspect-ratio:${c.ratio}"`:''} tabindex="0" aria-label="${esc(c.name)} slides, use arrow keys">${c.slides.map((u,i)=>`<img src="${u}" alt="${esc(c.name)}, slide ${i+1} of ${c.slides.length}" draggable="false">`).join('')}</div>
   <span class="cnt">1/${c.slides.length}</span><button class="nv2 pv2" aria-label="Previous slide">‹</button><button class="nv2 nx2" aria-label="Next slide">›</button><span class="burst">♥</span></div>
  <div class="acts2"><button class="lk" aria-label="Like">♡</button><button aria-label="Comment">💬</button><button aria-label="Share">➤</button><span class="dots2">${c.slides.map(()=>'<i></i>').join('')}</span><button class="sv" aria-label="Save">🔖</button></div>
  <div class="cap"><b>${esc(c.acct||'ceciihealth')}</b> ${esc(c.caption)}</div>
 </div>
 <div class="card why rv d1"><div class="bar"><span class="back">‹ Notes</span><span class="circ">•••</span></div>
  <div class="body"><h3>Behind the carousel</h3><p><b>${esc(c.name)}.</b> ${esc(c.intro)}</p>
   <ol>${c.steps.map(([a,b])=>`<li><b>${esc(a)}:</b> ${esc(b)}</li>`).join('')}</ol>
   <p class="fine" style="margin:0;text-align:left">${c.slides.length>1?'Swipe, use the arrows, or double-tap a slide.':'Double-tap the post to like it.'}</p></div></div>
</div>`;
$('#igList').innerHTML=CAROUSELS.map(igRow).join('')+'<div class="wh rv" style="padding:0"><h3>Personal projects</h3><span>Made for my own Instagram</span></div>'+PERSONAL_CAROUSELS.map((c,k)=>igRow(c,k+CAROUSELS.length)).join('');
$$('[data-ig]').forEach(card=>{const sl=$('.slides',card),cnt=$('.cnt',card),dots=$$('.dots2 i',card),pv=$('.pv2',card),nx=$('.nx2',card),n=dots.length,like=$('.lk',card),burst=$('.burst',card);
 const cur=()=>Math.round(sl.scrollLeft/sl.clientWidth);
 const sync=()=>{const i=cur();cnt.textContent=`${i+1}/${n}`;dots.forEach((d,j)=>d.classList.toggle('on',j===i));pv.disabled=i===0;nx.disabled=i===n-1};
 const go=i=>sl.scrollTo({left:Math.max(0,Math.min(n-1,i))*sl.clientWidth,behavior:calm?'auto':'smooth'});
 sl.addEventListener('scroll',sync,{passive:true});sync();
 pv.addEventListener('click',()=>go(cur()-1));nx.addEventListener('click',()=>go(cur()+1));
 sl.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(cur()+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(cur()-1)}});
 const setLike=v=>{like.classList.toggle('on',v);like.textContent=v?'♥':'♡'};
 const pop=()=>{setLike(true);burst.classList.remove('go');void burst.offsetWidth;burst.classList.add('go')};
 like.addEventListener('click',()=>setLike(!like.classList.contains('on')));
 sl.addEventListener('dblclick',pop);let lt=0;sl.addEventListener('touchend',()=>{const t=Date.now();if(t-lt<300)pop();lt=t});
 $('.sv',card).addEventListener('click',()=>say(+card.dataset.ig<CAROUSELS.length?'Saved 🔖 that’s the whole point of a recipe carousel':'Saved 🔖'))});
$$('#igList .rv').forEach(el=>rio.observe(el));

/* ---------- AI workflow ---------- */
{const flow=$('#flow'),fill=$('#flowFill');
 flow.insertAdjacentHTML('beforeend',WORKFLOW.map(([t,tools,d,ps],i)=>`<div class="blk c${i%7} rv" data-i="${i}">
  <div class="top"><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg></span>
   <div><h4>${esc(t)}</h4><div class="tools">${tools.map(x=>`<span>${esc(x)}</span>`).join('')}</div></div><span class="done" aria-hidden="true">✓</span></div>
  ${ps.map(x=>`<p>${esc(x)}</p>`).join('')}</div>`).join(''));
 const blks=$$('.blk',flow);blks.forEach(b=>rio.observe(b));
 const prog=()=>{const r=flow.getBoundingClientRect(),mid=innerHeight*.55;
   const h=Math.max(0,Math.min(r.height-20,mid-r.top));fill.style.height=h+'px';
   blks.forEach(b=>b.classList.toggle('lit',b.getBoundingClientRect().top<mid))};
 addEventListener('scroll',prog,{passive:true});prog();
 const btn=$('#runFlow');
 btn.addEventListener('click',()=>{btn.disabled=true;btn.textContent='Running…';blks.forEach(b=>b.classList.remove('ok'));
   blks.forEach((b,i)=>setTimeout(()=>{b.classList.remove('pulse');void b.offsetWidth;b.classList.add('pulse','ok');
     if(i===blks.length-1)setTimeout(()=>{btn.disabled=false;btn.textContent='▶ Run it again';say('Workflow complete ✦ noticed → made → learned')},700)},calm?0:i*650))});}

/* ---------- work tabs ---------- */
const TABS=['projects','carousels','videos','photos'];
const showTab=(id,scroll=true)=>{if(!TABS.includes(id))return;
  $$('.seg [role=tab]').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===id));
  TABS.forEach(t=>{const p=$('#'+t);p.hidden=t!==id});
  const p=$('#'+id);$$('.rv',p).forEach(el=>el.classList.add('in'));
  if(id==='carousels')$$('#igList .slides').forEach(sl=>sl.dispatchEvent(new Event('scroll')));
  if(id==='videos'){try{window.instgrm&&instgrm.Embeds.process()}catch{}}
  if(scroll)$('#work').scrollIntoView({behavior:calm?'auto':'smooth'})};
$$('.seg [role=tab]').forEach(b=>b.addEventListener('click',()=>showTab(b.dataset.tab,false)));
$('.seg').addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;const bs=$$('.seg [role=tab]'),i=bs.findIndex(b=>b.getAttribute('aria-selected')==='true'),n=(i+(e.key==='ArrowRight'?1:-1)+bs.length)%bs.length;bs[n].focus();showTab(bs[n].dataset.tab,false)});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&TABS.includes(a.getAttribute('href').slice(1))){e.preventDefault();showTab(a.getAttribute('href').slice(1))}});
if(TABS.includes(location.hash.slice(1)))setTimeout(()=>showTab(location.hash.slice(1)),300);

}
