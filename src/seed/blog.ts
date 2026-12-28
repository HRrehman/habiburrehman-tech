/**
 * Blog content (SEO rewrite, Dec 2026). Existing posts are matched by slug so URLs never change.
 * Markdown-ish: ## h2, ### h3, - bullets, 1. numbered, > quote, **bold**, [links](/url).
 */

export type BlogPost = {
  slug: string
  title: string
  category: string
  excerpt: string
  metaTitle: string
  metaDescription: string
  readTime: number
  featured?: boolean
  publishedAt: string
  cover: { file: string; alt: string; kicker: string; title: string; tone: 'forest' | 'orange' | 'cream' | 'pine'; icon: string }
  body: string
}

export const BLOG_POSTS: BlogPost[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'your-wordpress-site-is-slow-heres-my-5-minute-diagnosis',
    title: 'Why Is My WordPress Site Slow? My 5-Minute Diagnosis',
    category: 'Performance',
    excerpt:
      'Before touching a single plugin, I run the same five checks on every slow WordPress site. Here’s the exact checklist, what each result means and what to fix first.',
    metaTitle: 'Why Is My WordPress Site Slow? A 5-Minute Diagnosis',
    metaDescription:
      'A slow WordPress site loses visitors and sales. Use this 5-minute checklist to find the real cause: hosting, plugins, images, requests or your page builder.',
    readTime: 6,
    featured: true,
    publishedAt: '2026-10-14',
    cover: { file: 'blog-wordpress-slow.png', alt: 'Speedometer graphic for diagnosing a slow WordPress website', kicker: 'Performance', title: 'Why is my WordPress site slow?', tone: 'forest', icon: 'speed' },
    body: `
“My WordPress site is slow” is the message I get more than any other. After speeding up hundreds of sites, I can tell you something reassuring: in most cases the cause is one of the same five things, and you can find it in about five minutes.
Here is the exact diagnosis I run before I touch a single plugin.
## Step 1: Measure TTFB first, not the score
Open [PageSpeed Insights](https://pagespeed.web.dev/) or GTmetrix and ignore the big score for a moment. Look for **Time To First Byte (TTFB)**, the time your server takes to start answering.
- **Under 400 ms:** your hosting is fine, keep going.
- **400 to 800 ms:** borderline. Caching will help a lot.
- **Over 800 ms:** your hosting or database is the bottleneck. No image plugin will fix this.
Cheap shared hosting is the number-one reason I see slow TTFB. Moving to decent managed or cloud hosting often halves load time on its own.
## Step 2: Count your active plugins
Go to Plugins and count the active ones. The number itself matters less than what they load. Ask of every plugin:
- Does it load CSS or JavaScript on **every page**, even where it isn’t used?
- Is it doing something your theme or another plugin already does?
- Could one lightweight plugin replace three heavy ones?
Sliders, social-share buttons, “all-in-one” add-on packs and old page-builder extensions are the usual suspects. Deactivate one at a time on a staging copy and re-test.
## Step 3: Check your images
One un-optimised hero image can weigh more than your entire theme. Look at the largest files in the waterfall chart:
- Convert images to **WebP** (or AVIF).
- Serve the right size: a 4000 px photo in a 600 px box is pure waste.
- **Lazy-load** everything below the fold, but never the main hero image, which hurts Largest Contentful Paint (LCP).
## Step 4: Look at the number of requests
Over 80 HTTP requests on a homepage is death by a thousand cuts: font files, icon packs, tracking scripts, chat widgets and sliders. Remove what you don’t need, self-host fonts, and delay non-essential scripts (chat, analytics, pixels) until the user interacts.
## Step 5: Test without your page-builder add-ons
Elementor itself isn’t slow. The six add-on packs installed “just in case” are. Each one loads its own CSS and JavaScript on every page. If you only use one widget from a pack, rebuild that widget with core features and remove the pack.
> A fast, simple website outperforms a slow, beautiful one. Every time.
## What to fix first
Fix in this order: **hosting → caching → images → plugins → scripts**. Hosting and caching give the biggest wins for the least effort; plugin clean-ups take longer but keep the site fast for years.
If you would rather hand it over, my [speed optimisation service](/services/speed-core-web-vitals) covers all five steps, Core Web Vitals included. Or grab the free [speed diagnosis worksheet in my toolkit](/toolkit) and work through it yourself.
## FAQ
### What is a good load time for a WordPress site?
Aim for a Largest Contentful Paint under 2.5 seconds on mobile. That is Google’s “good” threshold for Core Web Vitals.
### Will a caching plugin fix a slow site?
It helps a lot when the server is fine, but it cannot fix very slow hosting or a page that loads 5 MB of images.
### Is Elementor bad for speed?
No. Elementor with containers and no add-on packs can be very fast. Bloat comes from how it is used.
`,
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'from-a-30-website-to-2000-projects-what-i-learned',
    title: '6 Years, 2,000+ Projects: What Freelancing Actually Taught Me',
    category: 'Dil Ki Baat',
    excerpt:
      'I started freelancing in 2020 with WordPress and no roadmap. Six years and 2,000+ projects later, these are the lessons I wish someone had told me on day one.',
    metaTitle: '6 Years & 2,000+ Projects: Freelance Web Developer Lessons',
    metaDescription:
      'Honest lessons from six years and 2,000+ web projects: shipping fast, communication, pricing, learning new skills in the AI era and building a career that lasts.',
    readTime: 6,
    featured: true,
    publishedAt: '2026-10-07',
    cover: { file: 'blog-lessons.png', alt: 'Graphic reading 6 years and 2,000 projects', kicker: 'Dil Ki Baat', title: '6 years. 2,000+ projects. The real lessons.', tone: 'orange', icon: 'heart' },
    body: `
I delivered my first paid WordPress website in **2020**. I didn’t have a mentor, a roadmap or a portfolio, just curiosity and a laptop. Six years later I have crossed **2,000 delivered projects** for **1,500+ clients**, and the job looks completely different.
I broke sites, missed deadlines and undercharged for years. Here’s what all of that taught me.
## 1. Speed beats perfection
Clients feel momentum. A good version shipped today beats a perfect version shipped next month. Ship a first version, get feedback, improve. Perfectionism mostly protects your ego, not your client.
## 2. Communication is half the job
Code is the other half. A two-line daily update (“Done today, next tomorrow, one question”) has saved more projects than any clever function I have written. Clients rarely leave because of a bug. They leave because they feel ignored.
## 3. Fast and boring wins
A fast, clear website beats a slow, flashy one every single time. Animations are seasoning, not the meal.
## 4. Price the outcome, not the hours
For two years I priced by guessing what the client could afford. When I started asking “what is this worth to your business?”, everything changed. I wrote about it in detail in [how I price web development projects](/blog/how-i-price-wordpress-projects-as-a-freelancer).
## 5. Never stop adding skills
I started with WordPress and went deep. Then AI arrived and the rules changed: nobody is “just” one thing anymore. So I learned **React, Next.js and Node.js** for [custom web apps](/services/custom-web-apps), and started building [AI automations](/services/ai-automation) for clients. WordPress is still a big part of my work, but it is now one of three tools, not the only one.
## 6. Teach what you learn
Teaching other developers made me better than any course did. Explaining something forces you to really understand it. That’s why I mentor, and why I write this blog.
## 7. Your reputation compounds
Most of my best projects came from referrals and repeat clients. Every project is a sales pitch for the next one. Do the small things right: reply on time, document your work, hand over properly.
> Dil ki baat: the skill that pays the bills today won’t be enough in two years. Keep learning, keep shipping.
If you are early in your freelance journey and want a shortcut through these mistakes, [book a mentorship call](/mentorship). And if you just want the stories, join the Dil Ki Baat letter at the bottom of this page.
`,
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'how-i-took-a-woocommerce-store-from-9s-to-18s-without-a-redesign',
    title: 'How to Speed Up a Slow WooCommerce Store Without a Redesign',
    category: 'WooCommerce',
    excerpt:
      'Most slow WooCommerce stores don’t need a new theme or a migration. These are the fixes I apply first, in order, and why they make checkout faster and sales higher.',
    metaTitle: 'How to Speed Up WooCommerce Without a Redesign',
    metaDescription:
      'A slow WooCommerce store loses sales at checkout. Learn the 7 fixes that speed it up without a redesign: hosting, caching, plugins, images, database and more.',
    readTime: 7,
    publishedAt: '2026-09-29',
    cover: { file: 'blog-woocommerce-speed.png', alt: 'Shopping cart with a speed arrow for WooCommerce performance', kicker: 'WooCommerce', title: 'Speed up WooCommerce without a redesign', tone: 'pine', icon: 'cart' },
    body: `
A slow store is an expensive store. Every extra second between “Add to cart” and “Order received” costs you customers, especially on mobile. The good news: most slow WooCommerce stores don’t need a redesign, a new theme or a migration. They need someone who knows where to look.
Here are the fixes I apply first, in this order.
## 1. Check hosting and PHP version
WooCommerce is heavier than a normal WordPress site because carts, sessions and checkout can’t be fully cached. You need:
- A current PHP version (8.2 or newer)
- Enough PHP workers for busy hours
- Server-level caching and, ideally, **object caching** (Redis)
If your Time To First Byte is above 800 ms, start here. See my [5-minute WordPress speed diagnosis](/blog/your-wordpress-site-is-slow-heres-my-5-minute-diagnosis) for how to measure it.
## 2. Cache correctly (and exclude the right pages)
Page caching makes product and category pages fly, but it must **exclude cart, checkout and my-account**. Wrong cache rules cause the worst bugs: empty carts and customers seeing each other’s details.
## 3. Replace heavy plugins
Stores collect plugins: wishlists, quick-view, filters, popups, reviews, upsells. Audit each one. Often two lightweight plugins can replace four heavy ones, and some features can be built with a few lines of code.
## 4. Optimise product images
Product galleries are the heaviest part of most stores. Convert to WebP, generate proper thumbnail sizes, and lazy-load gallery images that aren’t visible yet.
## 5. Clean the database
Years of expired transients, old orders’ session data, post revisions and plugin leftovers slow every query. A careful clean-up (with a backup first) can remove tens of thousands of junk rows.
## 6. Reduce cart fragments and AJAX calls
WooCommerce’s cart fragments script runs on every page to update the mini-cart. On many stores it can be disabled on pages without a cart icon, or replaced with a lighter approach.
## 7. Simplify checkout
Speed is also perceived speed. Remove unnecessary fields, enable guest checkout, and show trust signals and delivery info near the button. Fewer steps feel faster and convert better.
## What results to expect
Every store is different, but fixing hosting, caching, images and plugin bloat typically cuts load time dramatically, and bounce rate and abandoned carts follow. Measure before and after with PageSpeed Insights and your analytics so you can see the real impact.
Want this done for you? My [eCommerce service](/services/woocommerce-stores) and [speed optimisation service](/services/speed-core-web-vitals) cover everything above. Planning a new store instead? Use my [WooCommerce launch checklist](/blog/the-woocommerce-launch-checklist-i-use-for-every-store).
## FAQ
### Do I need a new theme to make WooCommerce faster?
Usually not. Hosting, caching, images and plugins cause most slowness. A new theme is the last resort, not the first.
### Is WooCommerce slower than Shopify?
Out of the box, a well-hosted WooCommerce store can be just as fast. The difference is that Shopify manages hosting for you, while WooCommerce needs it set up properly.
`,
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'elementor-sites-that-dont-look-like-elementor-sites',
    title: 'How to Build Elementor Sites That Look Custom (and Stay Fast)',
    category: 'Design',
    excerpt:
      'Page builders get a bad name because of how they are used. Here’s the system I follow to build Elementor websites that look hand-coded, load fast and stay easy to edit.',
    metaTitle: 'Elementor Design Tips: Custom-Looking, Fast Websites',
    metaDescription:
      'Make Elementor sites that look custom and load fast: start with a design system, use containers, skip add-on packs, design mobile-first and keep it editable.',
    readTime: 6,
    publishedAt: '2026-09-18',
    cover: { file: 'blog-elementor.png', alt: 'Layout grid illustration for custom Elementor website design', kicker: 'Design', title: 'Elementor sites that look custom', tone: 'cream', icon: 'design' },
    body: `
Elementor gets blamed for a lot of ugly, slow websites. The tool isn’t the problem. The defaults are, and so is the habit of installing an add-on pack for every widget. Here is the system I use to build Elementor sites that clients assume were hand-coded.
## 1. Start with a design system, not a template
Before building a single page, set up **Site Settings**: global colours, typography presets, button styles and spacing. Every section then inherits them, and the whole site stays consistent. Change one colour later and it updates everywhere.
## 2. Use containers, not nested sections
Flexbox containers produce far less HTML than the old section → column → widget structure. Less HTML means faster rendering and easier responsive layouts.
## 3. Say no to add-on packs
Each add-on pack loads its own CSS and JavaScript on every page. Most of what they offer can be done with core widgets, a container and a few lines of custom CSS. If you truly need one widget, consider building it once as a reusable template.
## 4. Design mobile-first
Most visitors are on a phone. Design and check the mobile layout first, then scale up. Watch font sizes, tap targets and section spacing; mobile is where “template-looking” sites fall apart.
## 5. Break the grid on purpose
Custom-looking sites use a few deliberate details: an overlapping image, an oversized heading, a consistent accent colour, generous white space. Pick two or three signature details and repeat them, instead of adding a new effect to every section.
## 6. Keep it editable
A beautiful site your client can’t update is a liability. Use global widgets and saved templates for repeated sections, name your containers, and record a short handover video.
> Good design is consistent design. Decide once, reuse everywhere.
## When Elementor isn’t the right tool
For complex logic, user accounts or dashboards, a page builder starts fighting you. That is when a [custom web app](/services/custom-web-apps) makes more sense. Not sure which one you need? Read [WordPress or a custom web app?](/blog/wordpress-or-custom-web-app).
Need an Elementor site that looks premium and loads fast? That’s exactly what my [WordPress website service](/services/custom-wordpress-development) delivers.
`,
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'how-i-price-wordpress-projects-as-a-freelancer',
    title: 'How to Price Web Development Projects as a Freelancer',
    category: 'Freelancing',
    excerpt:
      'Hourly, fixed or value-based? The pricing system I use for WordPress sites, web apps and automations, the mistakes I made early on and a simple formula you can steal.',
    metaTitle: 'How to Price Web Development Projects (Freelancer Guide)',
    metaDescription:
      'Stop guessing your rates. A practical guide to pricing web development projects: value-based pricing, three packages, deposits and when to raise your prices.',
    readTime: 7,
    publishedAt: '2026-09-05',
    cover: { file: 'blog-pricing.png', alt: 'Price tag graphic for freelance web development pricing', kicker: 'Freelancing', title: 'How to price web development projects', tone: 'orange', icon: 'wrench' },
    body: `
For my first two years, I priced projects by guessing what the client could afford. It was a terrible system: I undercharged good clients, overcharged nobody and burned out. Here’s the system I use today for WordPress sites, web apps and automations.
## Price the outcome, not the hours
A store that will make a client $10,000 a month is worth more than “30 hours of work”. Before talking numbers, ask:
- What should this project achieve: leads, sales, saved time?
- What is that worth to the business each month?
- What happens if they do nothing?
You still estimate your hours, but they set your **minimum**, not your price.
## A simple formula
1. Estimate the hours honestly, then add 25% for revisions and communication.
2. Multiply by your target hourly rate. This is your floor.
3. Compare with the value to the client. If the value is ten times your floor, price closer to the value.
## Offer three packages
Give a **basic**, a **recommended** and a **premium** option. Most people pick the middle one, so make it the one you actually want to sell. Packages turn “Is this too expensive?” into “Which option is right for us?”.
## Always take a deposit
50% up front for new clients. It filters out unserious buyers and protects your time. For larger projects, split payments into milestones.
## Price different work differently
- **WordPress websites:** fixed packages work well because the scope is predictable.
- **Custom web apps:** start with a paid discovery phase, then quote milestones.
- **Automations:** price by the hours they save the client each month.
- **Maintenance:** a monthly retainer gives you predictable income.
## Raise prices every ten projects
If nobody ever pushes back on your price, it’s too low. Raise it a little after every ten projects, and always for new clients first.
> Cheap clients are rarely easy clients. Price for the clients you want.
Want feedback on your own pricing, proposals or packages? That’s one of the most common topics in my [one-on-one mentorship calls](/mentorship). My free [toolkit](/toolkit) also includes the proposal template I use.
`,
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'the-woocommerce-launch-checklist-i-use-for-every-store',
    title: 'WooCommerce Launch Checklist: 25 Things to Check Before Going Live',
    category: 'WooCommerce',
    excerpt:
      'Payments, taxes, emails, speed, security and legal pages: the 25-point checklist I run on every WooCommerce store before launch, so launch day is boring in the best way.',
    metaTitle: 'WooCommerce Launch Checklist: 25 Pre-Launch Checks',
    metaDescription:
      'Launching a WooCommerce store? Use this 25-point checklist covering payments, shipping, tax, emails, speed, SEO, security and legal pages before you go live.',
    readTime: 6,
    publishedAt: '2026-08-22',
    cover: { file: 'blog-woocommerce-checklist.png', alt: 'Checklist graphic for launching a WooCommerce store', kicker: 'WooCommerce', title: 'The WooCommerce launch checklist', tone: 'forest', icon: 'check' },
    body: `
Launch day should be boring. If something breaks on launch day, it is usually something that could have been checked the week before. Here is the checklist I run on every WooCommerce store before it goes live.
## Payments and checkout
1. Place a **real, low-value order** with every payment gateway.
2. Test a failed payment and a refund.
3. Enable guest checkout (unless you truly need accounts).
4. Remove checkout fields you don’t need.
5. Check the order-received page and the thank-you message.
## Products, shipping and tax
6. Every product has a price, stock status, images and a short description.
7. Variable products show the right price for each variation.
8. Shipping zones and rates are correct for every region.
9. Tax rules match the countries you sell to.
10. Coupons work and can’t be stacked by mistake.
## Emails
11. Customise order confirmation, processing and shipped emails with your brand.
12. Send email through **SMTP**, not PHP mail, so it doesn’t land in spam.
13. Make sure admin notifications reach the right inbox.
## Speed and SEO
14. Page caching on, with cart, checkout and my-account **excluded**.
15. Product images converted to WebP and sized properly.
16. Unique titles and meta descriptions for key pages.
17. An XML sitemap submitted to Google Search Console.
18. Analytics and conversion tracking tested with a test order.
## Security and backups
19. Daily off-site backups, and one restore actually tested.
20. A firewall and login protection enabled.
21. All plugins and the theme updated; unused ones removed.
22. Admin accounts use strong passwords and two-factor login.
## Legal and trust
23. Privacy policy, refund policy and terms linked in the footer.
24. Contact details and delivery information easy to find.
25. Cookie consent configured where your customers need it.
> Test like a customer, on a phone, with a real card. That’s the only test that matters.
Store already live but slow? Read [how to speed up WooCommerce without a redesign](/blog/how-i-took-a-woocommerce-store-from-9s-to-18s-without-a-redesign). Want the full checklist as a printable PDF? It’s in my free [toolkit](/toolkit), or let me build and launch the store for you with my [eCommerce service](/services/woocommerce-stores).
`,
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'wordpress-or-custom-web-app',
    title: 'WordPress or a Custom Web App? How to Choose for Your Business',
    category: 'Web Apps',
    excerpt:
      'WordPress is perfect for most business websites, but not for everything. Here’s a simple way to decide between WordPress and a custom React / Next.js web app, with real examples.',
    metaTitle: 'WordPress vs Custom Web App: Which Does Your Business Need?',
    metaDescription:
      'Should you build on WordPress or a custom web app? Compare cost, speed, flexibility and maintenance, and learn which one fits your business with real examples.',
    readTime: 7,
    publishedAt: '2026-11-18',
    cover: { file: 'blog-wordpress-vs-web-app.png', alt: 'WordPress versus custom web app comparison graphic', kicker: 'Web Apps', title: 'WordPress or a custom web app?', tone: 'pine', icon: 'app' },
    body: `
I have built 2,000+ projects on WordPress, and these days I also build custom web apps with React, Next.js and Node.js. So I get this question a lot: “Which one do I need?” The honest answer depends on one thing: **is your project mainly content, or mainly logic?**
## When WordPress is the right choice
WordPress is ideal when your website is mainly **content your team needs to update**:
- Business and service websites
- Blogs, news and portfolio sites
- Online stores with WooCommerce
- Course and membership sites
You launch faster, the cost is lower, thousands of plugins exist for common features, and your team can edit everything without a developer. See my [WordPress website service](/services/custom-wordpress-development).
## When a custom web app is the right choice
A custom app makes sense when your project is mainly **logic and data**:
- Users log in and see their own information (client portals)
- Your team manages orders, bookings or tasks in a dashboard
- You need custom workflows, roles and permissions
- You are building a SaaS product or marketplace
- You need to connect several systems through APIs
Forcing this into WordPress usually ends in a pile of plugins that fight each other. A custom app built with React and Next.js is faster, more secure and does exactly what you need. See my [custom web app service](/services/custom-web-apps).
## Quick comparison
- **Launch time:** WordPress in days or weeks; a custom app in weeks to months.
- **Upfront cost:** WordPress is lower; a custom app is higher but has no plugin licence creep.
- **Flexibility:** WordPress is flexible within plugins; a custom app has no limits.
- **Editing content:** WordPress is excellent; a custom app needs a CMS or admin panel.
- **Performance:** both can be fast; a custom app is easier to keep fast at scale.
## The best of both
Many of my clients use **both**: a WordPress marketing site that ranks on Google and is easy to edit, plus a custom app for logged-in users or internal operations. The two share data through APIs.
## A simple test
Write down the five things your users must be able to do. If most of them are “read”, “browse” or “buy”, start with WordPress. If most are “log in”, “manage”, “track” or “approve”, you probably need a custom app.
Still not sure? [Send me your idea](/contact) and I’ll tell you honestly which route fits your budget and goals.
## FAQ
### Is a custom web app more expensive than WordPress?
Upfront, yes. Over time it can be cheaper because you avoid premium plugin licences and workarounds, and it does exactly what you need.
### Can I start on WordPress and move to a custom app later?
Yes. Many businesses validate the idea on WordPress first, then build a custom app once they know exactly what they need.
`,
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'ai-automations-for-small-business',
    title: '7 AI Automations Every Small Business Can Set Up This Month',
    category: 'AI & Automation',
    excerpt:
      'You don’t need a big budget to save hours every week. These seven practical AI automations handle leads, support, follow-ups and reporting for small businesses.',
    metaTitle: '7 AI Automations for Small Businesses (Practical Examples)',
    metaDescription:
      'Save hours every week with 7 practical AI automations for small businesses: lead capture, chatbots, follow-ups, reviews, reports and more, using n8n, Make or Zapier.',
    readTime: 7,
    publishedAt: '2026-12-02',
    cover: { file: 'blog-ai-automations.png', alt: 'AI sparkle and workflow graphic for small business automation', kicker: 'AI & Automation', title: '7 AI automations for small businesses', tone: 'forest', icon: 'ai' },
    body: `
Most small teams lose **hours every week** to copy-paste work: moving leads into a spreadsheet, answering the same questions, sending reminders, building reports. AI and automation tools are now cheap enough to take that work off your plate. Here are seven automations I set up most often.
## 1. Instant lead capture and follow-up
A new website form entry is added to your CRM or Google Sheet, tagged by service, and the lead gets a personalised reply within a minute. AI drafts the reply based on what they wrote; you approve or let it send.
## 2. A website chatbot trained on your content
A chatbot that knows your services, prices, FAQs and policies answers visitors 24/7 and hands over to you when it should. It turns late-night visitors into booked calls.
## 3. Appointment reminders on WhatsApp or email
Bookings trigger automatic reminders a day and an hour before the appointment. No-shows drop, and nobody on your team has to remember to send them.
## 4. Review requests after every job
When an order is completed, the customer automatically gets a friendly review request. Happy customers leave reviews; unhappy ones reach you first so you can fix it.
## 5. Inbox triage
AI reads incoming emails, labels them (sales, support, invoices, spam) and drafts replies for the common ones. You start the day with a sorted inbox instead of a full one.
## 6. Weekly reports, written for you
Sales, traffic and leads from different tools are pulled together every Monday into one short summary: what went up, what went down, what to look at.
## 7. Content repurposing
One blog post or video becomes social captions, a newsletter draft and short clips’ text. You review and post instead of starting from a blank page.
## Which tools to use?
- **n8n:** powerful, can be self-hosted, great value for complex flows.
- **Make:** visual and flexible, good for most small businesses.
- **Zapier:** the easiest to start with, more expensive at scale.
- **OpenAI or Claude APIs:** for the AI steps: drafting, summarising, classifying.
For anything these tools can’t do, a small custom integration fills the gap.
## How to start
Pick **one** repetitive task that eats at least two hours a week. Automate it, measure the time saved, then move to the next. Small wins compound quickly.
> The goal isn’t to replace people. It’s to stop paying people to copy and paste.
Want these set up for your business? My [AI automation service](/services/ai-automation) starts with a free audit of the tasks worth automating. Or [tell me about your workflow](/contact) and I’ll suggest where to start.
## FAQ
### Is AI automation expensive?
Most small-business automations cost a few dollars to a few tens of dollars a month in tool fees. The setup is a one-time cost.
### Is my customer data safe?
Use business APIs that don’t train on your data, keep accounts in your name, and only send each step the information it needs.
`,
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'how-much-does-a-website-cost',
    title: 'How Much Does a Website Cost in 2027? An Honest Breakdown',
    category: 'WordPress',
    excerpt:
      'Two quotes for the same website can be ten times apart. Here is what you are really paying for, what I charge as a starting point, and how to compare quotes without getting burned.',
    metaTitle: 'How Much Does a Website Cost in 2027? Honest Guide',
    metaDescription:
      'What a business website, online store or web app really costs in 2027: starting prices, the yearly costs people forget, and how to compare two quotes fairly.',
    readTime: 6,
    publishedAt: '2026-12-28T04:00:00Z',
    cover: { file: 'blog-website-cost.png', alt: 'Price tag graphic for a guide to website costs in 2027', kicker: 'Pricing', title: 'What does a website really cost?', tone: 'orange', icon: 'tag' },
    body: `
Ask three developers for a price and you can get three numbers that look like they belong to different projects. Usually nobody is lying. They are pricing **different things** and calling all of them “a website”.
Here is how I break it down for clients, with my own starting prices, so you can plan a budget before you talk to anyone.
## The short answer
These are the prices my own projects start from. Bigger scope costs more, and other developers will be higher or lower, but they give you a real reference point:
- **WordPress business website:** from $299
- **WooCommerce or Shopify store:** from $499
- **AI automation or integration:** from $399
- **Custom web app or dashboard:** from $1,200
The full list, with what is included in each, is on my [services page](/services).
## What actually changes the price
### 1. The number of different page designs
Ten service pages that share one layout are quick. Five pages that each need their own design are not. Count **layouts**, not pages.
### 2. Who writes the content
Waiting for text and photos is the most common reason a website runs late. If the developer has to write and source everything, that is extra work, and it should be in the quote.
### 3. What the site has to do
Reading is cheap. Doing is expensive. Bookings, payments, logins, memberships, multiple languages and connections to other software each add setup and testing.
### 4. Moving from an old site
Keeping your Google rankings during a move means mapping every old address to a new one. It is careful work, and skipping it is how businesses lose traffic.
## The yearly costs people forget
The build is a one-time cost. Running the site is not. Ask about these before you sign anything:
- **Domain name:** renewed every year.
- **Hosting:** monthly or yearly. The cheapest plan is often the reason a site is slow.
- **Premium plugins or themes:** many are yearly licences.
- **Maintenance:** updates, backups and security, done by you or by someone you pay.
> Always ask: “What will this website cost me in its second year?” The answer tells you a lot about the person quoting.
## How to compare two quotes fairly
Put them side by side and check that both answer these questions:
1. How many layouts are being designed, and how many rounds of changes are included?
2. Is the mobile version designed, or just “responsive”?
3. Are speed, basic SEO and tracking included?
4. Who owns the domain, the hosting account and the files? It should be **you**.
5. What happens in the first 30 days after launch if something breaks?
A cheap quote that skips three of these is not cheaper. You will pay for the missing parts later.
## How to spend less without getting less
- **Launch smaller.** A strong home page, one page per main service and a contact page beats fifteen thin pages.
- **Have your text and photos ready** before the project starts.
- **Choose WordPress if your site is mainly content.** You only need custom code when your users have to log in and do things. This guide helps you decide: [WordPress or a custom web app](/blog/wordpress-or-custom-web-app).
- **Ask for a fixed price** with a written scope, so there are no surprises.
## Get a number for your project
Send me two or three lines about your business and what the website should achieve, and I’ll reply with a fixed quote and an honest opinion on what you can leave out for now. [Tell me about your project](/contact).
## FAQ
### Why do some developers charge ten times more for the same website?
Often it is not the same website. Strategy, custom design, copywriting, testing and support after launch take time, and some quotes include them while others leave them out.
### Is a free website builder good enough?
For testing an idea, yes. Once customers find you through Google or you need your own features, the limits usually cost more than a proper site would have.
### How long does a business website take?
Most of my WordPress business websites take 5 to 14 days once the content is ready.
`,
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'why-your-website-is-not-getting-customers',
    title: 'Why Your Website Isn’t Getting Customers (and What to Fix First)',
    category: 'WordPress',
    excerpt:
      'A website with no enquiries has one of two problems: nobody is coming, or people come and leave. Find out which one you have in ten minutes, then fix the right thing.',
    metaTitle: 'Website Not Getting Customers? What to Fix First',
    metaDescription:
      'Your website looks fine but brings no enquiries? Work out whether you have a traffic problem or a trust problem, then fix these seven things in the right order.',
    readTime: 6,
    publishedAt: '2027-01-04T04:00:00Z',
    cover: { file: 'blog-no-customers.png', alt: 'Magnet graphic for a guide on turning website visitors into customers', kicker: 'Growth', title: 'Why your website gets no customers', tone: 'forest', icon: 'magnet' },
    body: `
Think of your website as a net and your visitors as the water. A perfect net in an empty pond catches nothing. A net full of holes in a busy river catches nothing either. The result looks the same, but the fix is completely different.
So before you redesign anything, find out **which problem you have**.
## Step 1: Traffic problem or website problem?
Open your analytics and look at the last 30 days. If you have no analytics, install it today; without it you are guessing.
- **Very few visitors:** you have a traffic problem. A new design will not help yet.
- **Plenty of visitors, hardly any enquiries:** you have a website problem. More ads will only waste money.
As a rough guide, if a few hundred people who could really buy from you visited and nobody contacted you, look at the website first.
## If visitors come but don’t contact you
### 1. The first screen doesn’t say what you do
A stranger should understand three things without scrolling: what you do, who it is for and what to do next. “Welcome to our website” says none of them.
### 2. There are too many choices
Five buttons give people five reasons to do nothing. Pick **one main action** for each page: call, book, or ask for a quote.
### 3. There is no reason to trust you
Show real reviews with names, real photos, real work and a clear way to reach you. One true, specific result is stronger than a paragraph of “quality solutions”.
### 4. The page is slow on a phone
Test it on mobile data, not on your office Wi-Fi. If it takes more than a few seconds, people leave before they read a word. My [5-minute speed diagnosis](/blog/your-wordpress-site-is-slow-heres-my-5-minute-diagnosis) shows you where the time goes.
### 5. The form asks for too much, or doesn’t work
Name, contact and one question are enough to start. And test it: send yourself a message today. I regularly find forms whose emails have been going to spam for months.
## If hardly anyone visits
### 6. Google has no page to show
If you offer six services on one page, Google has nothing specific to rank. Give every main service **its own page**, written in the words your customers type. Then answer their common questions in short articles.
### 7. You aren’t sending anyone
A new website does not bring traffic on its own. Start with what is free: a complete Google Business Profile if you serve a local area, your link on every social profile, and useful posts where your customers already spend time. Add ads once the page is proven to convert.
> Fix the holes first, then add water.
## What to fix first
If you only have one afternoon, do it in this order:
1. Send a test message through your own form.
2. Rewrite the first screen so it says what you do and for whom.
3. Keep one main button.
4. Add your two best reviews near that button.
5. Check the page on a phone, on mobile data.
None of that needs a redesign.
## Want a second pair of eyes?
Send me your link and I’ll tell you the first thing I would fix. If the site needs more than small changes, my [WordPress website service](/services/custom-wordpress-development) covers the structure, design, speed and SEO basics in one fixed price. [Send me your website](/contact).
## FAQ
### How long until a new website brings customers?
From ads or your existing audience, it can be the same week. From Google search, expect months, not days, and steady work on useful pages.
### Do I need a new website or just changes?
If the site is editable, loads reasonably fast and works on mobile, changes are usually enough. If every small edit is a struggle, a rebuild pays off.
### How many enquiries should my website bring?
It depends on your price and your market. Measure your own number this month, improve one thing, and compare it next month.
`,
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'woocommerce-vs-shopify',
    title: 'WooCommerce vs Shopify: Which One Is Right for Your Store?',
    category: 'WooCommerce',
    excerpt:
      'I build on both, so I have no side to defend. Here is how WooCommerce and Shopify really compare on cost, control, upkeep and SEO, and a simple way to choose.',
    metaTitle: 'WooCommerce vs Shopify: How to Choose for Your Store',
    metaDescription:
      'WooCommerce or Shopify? A fair comparison of cost, control, maintenance, payments and SEO from a developer who builds on both, plus a two-minute way to decide.',
    readTime: 6,
    publishedAt: '2027-01-11T04:00:00Z',
    cover: { file: 'blog-woo-vs-shopify.png', alt: 'Shopping cart graphic comparing WooCommerce and Shopify', kicker: 'WooCommerce', title: 'WooCommerce or Shopify?', tone: 'pine', icon: 'cart' },
    body: `
Most comparisons of WooCommerce and Shopify are written by someone who earns a commission from one of them. I build stores on both, so here is the version I give clients on a call.
**The short version:** Shopify is a shop you rent. WooCommerce is a shop you own. Renting is easier. Owning gives you more control, and more responsibility.
## Cost
Shopify charges a monthly fee, and depending on how you take payments it can also charge a fee on each sale. Paid apps are usually monthly too, and they add up quietly.
WooCommerce itself is free. You pay for hosting, your domain, and any premium extensions, and those are often yearly licences. You also need someone to keep it updated.
- **Small, simple store:** the total is often similar. Shopify is more predictable.
- **Store with many special features:** WooCommerce is often cheaper to run, because you aren’t renting every feature monthly.
Prices change, so compare today’s plans on both sites with **your** list of features, not with a generic table.
## Control
WooCommerce lets you change almost anything: the checkout, product options, pricing rules, how orders flow into your other systems. Your data sits in your own database.
Shopify is flexible inside its own rules. For most shops those rules are fine. When they aren’t, you are waiting for an app or paying for a higher plan.
## Upkeep
This is where Shopify wins clearly. Hosting, security and updates are handled for you.
With WooCommerce, updates, backups and security are your job, or the job of someone you pay. A neglected WooCommerce store gets slow and risky. If nobody will look after it, choose Shopify or get a [care plan](/services/care-security-maintenance).
## Speed
Both can be fast, and both can be ruined by too many add-ons. Shopify’s hosting is good by default. WooCommerce depends on yours. If your store is already slow, start with these [WooCommerce speed fixes](/blog/how-i-took-a-woocommerce-store-from-9s-to-18s-without-a-redesign).
## SEO and content
Both can rank well. WordPress has the edge if content is a big part of how you sell: guides, comparisons, recipes, lookbooks. Shopify’s blog does the job but is basic.
## Payments
Check this one before anything else. Not every payment option is available in every country, and it can decide the question for you. WooCommerce has more freedom to connect local gateways and cash on delivery.
## Choose Shopify if
- You want to launch quickly and never think about hosting
- You sell a normal product range with normal options
- Nobody on your team is technical
- A fixed monthly bill suits you
## Choose WooCommerce if
- You already have a WordPress site that brings traffic
- You need custom product options, pricing rules or integrations
- Content is a big part of your marketing
- You want to own the whole system
> The best platform is the one your team will actually keep up to date.
## Still unsure?
Tell me what you sell, where you sell it and roughly how many products you have, and I’ll tell you which one I would pick and why. My [store development service](/services/woocommerce-stores) covers both. [Ask me about your store](/contact).
And whichever you pick, go through this [launch checklist](/blog/the-woocommerce-launch-checklist-i-use-for-every-store) before you open the doors.
## FAQ
### Can I move from Shopify to WooCommerce later, or the other way?
Yes. Products, customers and orders can be moved in both directions. Plan the redirects properly so you keep your Google rankings.
### Is WooCommerce secure?
Yes, if it is kept updated, runs on good hosting and has backups. Most problems come from old plugins, not from WooCommerce itself.
### Which is better for a very small shop?
If you want zero maintenance, Shopify. If you already have a WordPress website, adding WooCommerce is usually the simplest step.
`,
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'redesign-website-without-losing-seo',
    title: 'How to Redesign Your Website Without Losing Your Google Rankings',
    category: 'WordPress',
    excerpt:
      'A redesign can wipe out years of Google traffic in one afternoon. It almost always comes down to a few skipped steps. Here is the checklist to follow before, during and after launch.',
    metaTitle: 'Website Redesign Without Losing SEO: A Checklist',
    metaDescription:
      'Redesigning your website? Keep your Google rankings with this checklist: record your best pages, keep URLs, set up 301 redirects and check the right things after launch.',
    readTime: 6,
    publishedAt: '2027-01-18T04:00:00Z',
    cover: { file: 'blog-redesign-seo.png', alt: 'Checklist graphic for redesigning a website without losing SEO', kicker: 'SEO', title: 'Redesign without losing rankings', tone: 'cream', icon: 'check' },
    body: `
The new site looks great. A month later the phone is quiet, because half the pages Google used to send people to no longer exist.
It is one of the most avoidable problems in web development. Google doesn’t punish a new design. It loses track of you when **addresses change, content disappears or the new site is accidentally hidden**. Here is how to prevent all three.
## Before you design anything
### 1. Write down what works today
Open Google Search Console and export your pages by clicks for the last 12 months. Usually a small number of pages bring most of the traffic. Those are the pages you **protect**.
### 2. Make a full list of your current addresses
Crawl the site or export the sitemap. Every address on that list needs an answer: keep it, improve it, or redirect it.
### 3. Take a full backup
Files and database, stored somewhere other than the server. You want a way back.
## While you build
### 4. Keep the same addresses where you can
If /services/web-design works, leave it alone. A “cleaner” address is almost never worth the risk.
### 5. Keep the content that ranks
You can rewrite and improve it. Don’t cut an 800-word page to two lines and a big photo because it looks modern. The words are why it ranks.
### 6. Carry over titles and descriptions
Page titles, meta descriptions, headings and image alt text are easy to forget when moving to a new theme.
### 7. Build on a private copy
Work on a staging site that search engines are told not to index. Then write in large letters on your launch list: **remove that setting**.
## On launch day
### 8. Add 301 redirects for every changed address
A 301 tells Google the page moved for good. Point each old page to its **closest match**, not to the home page. Sending everything to the home page is treated much like a missing page.
### 9. Make sure the site can be found
In WordPress, check Settings → Reading and confirm that “Discourage search engines” is **off**. This one checkbox has cost businesses more traffic than any algorithm update I know of.
### 10. Submit the new sitemap
Add it in Search Console, then test your five most important pages with the URL inspection tool.
## After launch
- **Day 1:** click through your top 20 old addresses and confirm each one lands in the right place.
- **Week 1:** check Search Console for “Not found” pages and add the redirects you missed.
- **Weeks 2 to 6:** compare clicks with the same weeks before. Small movement is normal while Google re-reads the site.
- **After that:** if an important page is still down, compare the old and new versions. Something was removed.
> A redesign should change how your site looks, not what Google knows about you.
## Do you even need a redesign?
If the site is slow, fix the speed first; it is cheaper and safer. Start with [this 5-minute diagnosis](/blog/your-wordpress-site-is-slow-heres-my-5-minute-diagnosis). If it brings visitors but no enquiries, a clearer first screen and one main button may be enough.
If you do need one, my [WordPress website service](/services/custom-wordpress-development) includes the redirect plan and the checks above. [Send me your current site](/contact) and I’ll tell you which pages to protect.
## FAQ
### How long does it take Google to accept a redesign?
Expect some movement for a few weeks. If redirects are right and the content is still there, rankings normally settle.
### Will changing my domain name hurt SEO?
It is riskier than a redesign alone. Do it only with a good reason, redirect every page, and use the Change of Address tool in Search Console.
### Can I recover traffic after a bad redesign?
Often, yes. Restore the missing content and add the missing redirects, the sooner the better. An old backup or the Wayback Machine helps you find what was there.
`,
  },
]
