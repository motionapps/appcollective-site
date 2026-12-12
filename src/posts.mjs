// Blog posts for appcollective.dev: one per app.
// Target keywords come from OpenSEO research (US / English, 2026-12-11):
// each post aims at an informational query near its app, and links back to the app page.
// Body strings are trusted HTML (we write them); everything else is escaped by the build.
// Keep facts honest to the app repos and the wiki: no store links, no "open source today" claims.

const DATE = "2026-12-11";

export const POSTS = [
  // ------------------------------------------------------------------ Hita
  {
    app: "hita",
    slug: "how-to-find-files-on-mac",
    keyword: "find files on mac",
    keywords: ["find files on mac", "search for files on mac", "spotlight alternative", "mac file search"],
    date: DATE,
    title: "How to Find Files on Mac: 6 Fast Ways (2026 Guide)",
    description: "Six fast ways to find files on Mac: Spotlight, Finder search, smart folders, Recents, Terminal and a search-first file finder, with shortcuts for each.",
    h1: "How to find files on Mac: six fast ways",
    lede: "You know the file exists. You just can't remember where you put it. Here are six ways to find files on Mac, from the built-in tools to a dedicated file finder, with the shortcuts that make each one quick.",
    sections: [
      {
        h2: "1. Spotlight: the quickest way to find files on Mac",
        body: [
          "Press <strong>Command–Space</strong>, start typing part of the file name, and Spotlight lists matching files, apps and folders as you type. Press Return to open the top hit, or <strong>Command–Return</strong> to show it in Finder instead of opening it.",
          "Spotlight also searches inside documents, which is useful when you remember a phrase but not the name. The downside is noise: apps, web suggestions, mail and settings all compete with your files. If you only want files, the next options are more precise.",
        ],
      },
      {
        h2: "2. Finder search with filters",
        body: [
          "Open a Finder window and press <strong>Command–F</strong>. Choose <em>This Mac</em> or the current folder at the top, then click the plus button to add rules such as <em>Kind is PDF</em>, <em>Last opened date is within the last week</em> or <em>Name contains invoice</em>.",
          "Combining two or three rules narrows thousands of results to a handful. It is slower to set up than Spotlight, but it is the best built-in way to answer questions like “which spreadsheets did I change last month?”.",
        ],
      },
      {
        h2: "3. Smart folders for searches you repeat",
        body: [
          "Any Finder search can be saved. Set up the rules, click <strong>Save</strong>, and you get a smart folder that always shows the current matches. Put it in the Finder sidebar and you have a live list of, for example, every screenshot from this week or every file tagged <em>Client</em>.",
        ],
      },
      {
        h2: "4. Recents, Downloads and the Desktop",
        body: [
          "A surprising number of lost files were simply the last thing you saved or downloaded. Finder’s <strong>Recents</strong> view (Shift–Command–F) lists recently used files, sorted newest first. Downloads and the Desktop are the next places to check.",
        ],
      },
      {
        h2: "5. Search for files on Mac from Terminal",
        body: [
          "If you are comfortable in Terminal, <code>mdfind</code> queries the same index Spotlight uses: <code>mdfind -name budget</code> lists every file with “budget” in its name. <code>find ~ -iname \"*budget*\"</code> walks the folders directly. It is slower, but it works even when the Spotlight index is broken.",
          "When Spotlight stops finding files you know exist, the index may need rebuilding. In System Settings, open Spotlight’s privacy list, add the affected drive, then remove it again. macOS reindexes it from scratch.",
        ],
      },
      {
        h2: "6. A search-first file finder for Mac",
        body: [
          "The built-in tools each do part of the job. A dedicated file finder does only one thing: you press a shortcut, type, and your files narrow down on every keystroke. That is what <a href=\"/apps/hita/\">Hita</a> is built for.",
          "Hita lives in the menu bar and opens a search panel with <strong>Option–Space</strong>. It keeps a local index of file names in SQLite, held in memory and searched in parallel across all cores. In the project’s own benchmark on an M1 Pro with a synthetic index of 500,000 files, a search took 2.9 ms per keystroke at the median.",
          "Results are ranked the way people actually type: exact names first, then names that start with what you typed, then word starts, then matches anywhere, then words split across the folder path and the name, then fuzzy matches. Within each tier, recently changed files, shorter names and folders come first.",
          "Above the search bar, Hita shows the five files and folders you used most recently, plus the latest items in Desktop and Downloads. Filter chips (Command–1 to Command–6) limit results to folders, images, videos, documents or code. An early <strong>Semantic</strong> filter uses local embeddings to match what a file is about, not just its name.",
          "Everything stays on the Mac: the index lives in a local SQLite database and macOS file events keep it up to date. Hita is a working build that App Collective is preparing to release as open source.",
        ],
      },
      {
        h2: "Which way to find files on Mac should you use?",
        body: [
          {
            ul: [
              "<strong>You remember the name:</strong> Spotlight or a file finder like Hita.",
              "<strong>You remember the type or date:</strong> Finder search with filters.",
              "<strong>You run the same search every week:</strong> a smart folder.",
              "<strong>You just saved or downloaded it:</strong> Recents, Downloads or the Desktop.",
              "<strong>Spotlight is broken or you are scripting:</strong> <code>mdfind</code> or <code>find</code> in Terminal.",
            ],
          },
          "Most people use two of these: a quick search for the daily “where is that file” moment, and Finder filters for the occasional deep search. If the quick search is the one you use fifty times a day, it is worth making it as fast as possible.",
        ],
      },
    ],
    faq: [
      ["What is the fastest way to find files on Mac?", "Press Command–Space and type part of the file name in Spotlight, or use a dedicated file finder such as Hita, which searches file names on every keystroke."],
      ["How do I search for a file by date on Mac?", "In Finder press Command–F, click the plus button and add a rule such as Last opened date or Created date."],
      ["Why can't Spotlight find my files?", "The Spotlight index may be out of date. Add the drive to Spotlight's privacy list in System Settings, then remove it to force a reindex."],
      ["Is there a Spotlight alternative just for files?", "Yes. Hita is a search-first file finder for macOS that only searches your files and keeps its index local."],
    ],
  },

  // ------------------------------------------------------------------ SpeechToText
  {
    app: "speech-to-text",
    slug: "how-to-transcribe-voice-memos",
    keyword: "transcribe voice memos",
    keywords: ["transcribe voice memos", "transcribe voice memos iphone", "voice memo to text", "how to transcribe audio to text"],
    date: DATE,
    title: "How to Transcribe Voice Memos on iPhone (3 Ways)",
    description: "How to transcribe voice memos on iPhone: Apple's built-in transcripts, dictation, and a voice notes app that turns speech into searchable text.",
    h1: "How to transcribe voice memos on iPhone",
    lede: "Voice memos are the fastest way to capture an idea, and the slowest way to find it again. Here is how to transcribe voice memos into text you can search, copy and share, with Apple’s own tools and with a dedicated app.",
    sections: [
      {
        h2: "Why transcribe voice memos at all?",
        body: [
          "Audio is easy to record and hard to use. You cannot skim a two-minute recording, search across fifty of them, or paste one into an email. Text fixes all three. Once a memo is text, you can find it by a word you said, copy the useful sentence, and hand it to other tools.",
        ],
      },
      {
        h2: "Option 1: Transcripts in Apple’s Voice Memos app",
        body: [
          "Recent versions of iOS can show a transcript for a recording in the Voice Memos app, for supported languages. Open a recording, tap the options button and look for the transcript view. You can search inside it and copy text from it.",
          "This is the right choice when you already record in Voice Memos and only need the occasional transcript. It is less useful when you want every note transcribed, sorted and searchable in one place, or when your language is not yet supported.",
        ],
      },
      {
        h2: "Option 2: Dictate instead of recording",
        body: [
          "If you do not need the audio, skip the memo. Tap the microphone on the iPhone keyboard in Notes and speak; the text appears as you talk. Dictation is great for short notes. It is less great for long, rambling thoughts, because you have to stay in the app, keep an eye on the text and fix mistakes as you go.",
        ],
      },
      {
        h2: "Option 3: A voice notes app that transcribes voice memos for you",
        body: [
          "A dedicated app turns the habit around: you record, and the text is simply there. <a href=\"/apps/speech-to-text/\">SpeechToText</a> is built for that. Press the big microphone button, talk, and the transcript appears in your history a moment later, ready to copy.",
          "Transcription runs through the app’s own API server using OpenAI’s gpt-4o-transcribe model, which copes well with natural, unscripted speech. In the app the flow has three tabs:",
          {
            ul: [
              "<strong>Record:</strong> pick an entry type such as Ideas, Meetings or Running, then press once to record.",
              "<strong>History:</strong> every transcript with its date, a search field across all of them, and a copy button on each.",
              "<strong>Chat:</strong> ask your notes questions in plain language, such as “list the three best ideas I added”.",
            ],
          },
          "Entry types act like templates. A running entry can pull out distance, duration and route from what you said; a meeting entry keeps the decisions. When you want your notes somewhere else, Settings exports everything as CSV, JSON or TXT.",
          "Your entries are stored on the phone. Audio is sent to the transcription provider only to be turned into text, and the app tells you that up front. SpeechToText runs on iPhone and Android and is one of the apps App Collective is preparing to release as open source.",
        ],
      },
      {
        h2: "Tips for better voice memo transcripts",
        body: [
          {
            ol: [
              "<strong>Hold the phone 10–20 cm from your mouth</strong> and avoid wind. Most errors come from bad audio, not bad models.",
              "<strong>Say the context first:</strong> “Meeting with the design team about onboarding.” It makes the transcript easier to search later.",
              "<strong>Speak in full sentences</strong> and pause between thoughts. Transcription models punctuate better when you do.",
              "<strong>Spell out names once</strong> if they are unusual, so you can search for them later.",
              "<strong>Review the important ones</strong> straight away, while you still remember what you meant.",
            ],
          },
        ],
      },
      {
        h2: "What to do with your transcripts",
        body: [
          "A transcript is a starting point. Paste the useful part into an email or a task list, turn a meeting note into a short summary, or collect a week of ideas and ask which ones keep coming back. The value of transcribing voice memos is that the words stop being trapped in audio and start moving into the places where you actually work.",
        ],
      },
      {
        h2: "Which way to transcribe voice memos is right for you?",
        body: [
          "If you record now and then and already use Voice Memos, try Apple’s built-in transcripts first. If you mostly want text and not audio, dictate straight into Notes. If you think out loud every day and want every memo transcribed, searchable and ready to ask questions about, use an app made for that job.",
          "Whichever you pick, the goal is the same: spend your time on the idea, not on finding the recording.",
        ],
      },
    ],
    faq: [
      ["Can iPhone transcribe voice memos automatically?", "Recent iOS versions can show a transcript in Voice Memos for supported languages. Apps such as SpeechToText transcribe every recording automatically."],
      ["How do I turn a voice memo into text?", "Open the recording's transcript in Voice Memos, or record in a transcription app that saves the text for you to copy or export."],
      ["Is transcription accurate for casual speech?", "Modern models such as gpt-4o-transcribe handle natural speech well. Clear audio and full sentences improve results most."],
      ["Can I export my transcripts?", "In SpeechToText you can export all entries as CSV, JSON or TXT from Settings."],
    ],
  },

  // ------------------------------------------------------------------ Permanent Site Blocker
  {
    app: "permanent-site-blocker",
    slug: "how-to-block-websites-on-chrome",
    keyword: "how to block websites on chrome",
    keywords: ["how to block websites on chrome", "block websites chrome extension", "how to block adult content on chrome", "block websites on chrome permanently"],
    date: DATE,
    title: "How to Block Websites on Chrome (and Keep Them Blocked)",
    description: "How to block websites on Chrome: extensions, Chrome policies, the hosts file and DNS filters, plus how to block adult content and make blocks stick.",
    h1: "How to block websites on Chrome, and keep them blocked",
    lede: "Desktop Chrome has no built-in blocklist, so learning how to block websites on Chrome means picking one of four tools. Here is what each one does, how hard it is to undo, and which to use when.",
    sections: [
      {
        h2: "Why Chrome has no block button",
        body: [
          "Chrome’s settings let you block things a site can do, such as notifications, pop-ups or the camera. They do not let you block the site itself. To stop a website from loading you need something outside the normal settings: an extension, a managed policy, the operating system or the network.",
        ],
      },
      {
        h2: "Method 1: Block websites on Chrome with an extension",
        body: [
          "An extension is the easiest route. Install a site blocker, add the domains, and they stop loading in every tab. Modern extensions use Chrome’s Manifest V3 <code>declarativeNetRequest</code> API: you give Chrome a list of rules, and Chrome itself blocks matching requests, so the extension does not need to read your browsing.",
          "The weakness is that most blockers are easy to switch off. If the goal is to stop a habit, a one-click “pause” is the first thing you reach for at 11 pm.",
        ],
      },
      {
        h2: "Method 2: Chrome policies (URLBlocklist)",
        body: [
          "Chrome supports enterprise policies, and one of them, <code>URLBlocklist</code>, blocks URL patterns. Schools and companies push it through device management, and you can set it on your own computer with a configuration profile on macOS or the registry or Group Policy on Windows. It is robust, but fiddly, and anyone with admin rights can remove it.",
        ],
      },
      {
        h2: "Method 3: The hosts file",
        body: [
          "Every operating system has a hosts file (<code>/etc/hosts</code> on macOS and Linux, <code>C:\\Windows\\System32\\drivers\\etc\\hosts</code> on Windows). Adding a line such as <code>0.0.0.0 example.com</code> sends that domain nowhere, in every browser. You must list each subdomain separately, and the browser’s secure DNS setting can bypass it.",
        ],
      },
      {
        h2: "Method 4: DNS filters and your router",
        body: [
          "A filtering DNS service, set on the router or the device, blocks categories of sites for everything on the network. It is the best tool for a whole household. It is also blunt: it cannot tell one Google Images search from another.",
        ],
      },
      {
        h2: "How to block adult content on Chrome",
        body: [
          "Turning on SafeSearch is the first step, but it is a setting anyone can turn off, and it only covers Google. Blocking known adult sites with any of the methods above covers the rest. The gap in between is image search: explicit images can show up in results without ever visiting a blocked site.",
        ],
      },
      {
        h2: "A blocker built to stay on: Permanent Site Blocker",
        body: [
          "<a href=\"/apps/permanent-site-blocker/\">Permanent Site Blocker</a> is a Chrome extension made for people who want the block to hold. You add a domain in the popup, optionally with all its subdomains, and Chrome blocks it with declarativeNetRequest rules. The point is in the name: there is no quick pause button to tempt you.",
          "It also covers the image search gap. On Google Images and Facebook search it filters out results for sexual search words, and an image check (built on Jev from TypeSafe) hides explicit images in the results. Blocked pages show a calm “blocked” screen instead of the site.",
          "Permanent Site Blocker is a working build that App Collective is preparing to release as open source, so anyone will be able to read exactly what it blocks and how.",
        ],
      },
      {
        h2: "Blocking websites on phones",
        body: [
          "Chrome on Android and iPhone does not support extensions, so mobile blocking happens at the system level. On iPhone, Screen Time’s content restrictions can limit adult websites and list sites that are never allowed. On Android, supervised accounts managed with Google Family Link can block sites in Chrome. A DNS filter on the home network covers phones too.",
        ],
      },
      {
        h2: "Which method to use",
        body: [
          {
            ul: [
              "<strong>Stopping your own distractions:</strong> an extension that is hard to switch off.",
              "<strong>Filtering adult content:</strong> SafeSearch plus a blocker that also filters image search.",
              "<strong>A family or shared computer:</strong> a DNS filter on the router, plus an extension on the browsers people actually use.",
              "<strong>A company or school:</strong> Chrome’s URLBlocklist policy through device management.",
            ],
          },
          "Layering two methods is common and sensible. The best blocker is the one you will not quietly turn off.",
        ],
      },
    ],
    faq: [
      ["Can you block websites on Chrome without an extension?", "Yes, with Chrome's URLBlocklist policy, the hosts file or a DNS filter. Chrome's normal settings have no site blocklist."],
      ["How do I block a website permanently on Chrome?", "Use a method that is hard to undo: a managed policy, or an extension like Permanent Site Blocker that has no quick pause."],
      ["Does blocking a site also block its subdomains?", "It depends on the tool. Permanent Site Blocker can block a domain together with all its subdomains."],
      ["Does Permanent Site Blocker work with Manifest V3?", "Yes. It is built on Manifest V3 and uses the declarativeNetRequest API."],
    ],
  },

  // ------------------------------------------------------------------ SnapBike
  {
    app: "snapbike",
    slug: "bike-repair-cost",
    keyword: "bike repair cost",
    keywords: ["bike repair cost", "how much does a bike tune up cost", "bike repair price list", "bike repair estimate", "bike shop software"],
    date: DATE,
    title: "Bike Repair Cost: What Shapes the Price of a Bike Repair",
    description: "What decides bike repair cost: labour, parts, the type of bike and the shop's price list. How to read a quote, and how shops can price repairs faster.",
    h1: "Bike repair cost: what actually shapes the price",
    lede: "Two shops can quote very different prices for what sounds like the same job. Bike repair cost comes down to a few things you can understand and ask about: labour, parts, the kind of bike, and the price list the shop works from.",
    sections: [
      {
        h2: "The two parts of every bike repair cost",
        body: [
          "Almost every repair quote is labour plus parts. Labour is the mechanic’s time, usually priced per job from a fixed list (“adjust gears”, “true wheel”) rather than by the minute. Parts are what gets replaced: cables, brake pads, a chain, a tyre, a derailleur hanger.",
          "When a quote surprises you, ask which part is large. A high labour line often means a fiddly job; a high parts line often means a quality component, or several worn parts that wear together, like a chain and cassette.",
        ],
      },
      {
        h2: "What makes a bike repair more expensive",
        body: [
          {
            ul: [
              "<strong>The type of bike.</strong> E-bikes, hydraulic disc brakes, suspension and internal-gear hubs take more time and more specialised parts than a simple city bike.",
              "<strong>Its condition.</strong> Rust, seized bolts and dirt turn a ten-minute adjustment into a forty-minute one.",
              "<strong>Linked wear.</strong> A worn chain wears the cassette and chainrings. Replacing only the chain may not fix the skipping.",
              "<strong>Part quality.</strong> The same job can be quoted with a budget part or a premium one.",
              "<strong>Where you live.</strong> Workshop rates follow local wages and rents.",
            ],
          },
        ],
      },
      {
        h2: "Tune-up, service or overhaul?",
        body: [
          "Most shops sell service in tiers. A <strong>basic tune-up</strong> adjusts gears and brakes, checks bolts and inflates tyres. A <strong>full service</strong> adds cleaning, wheel truing and more adjustments. An <strong>overhaul</strong> takes the bike apart, cleans and regreases bearings, and replaces cables and housing. When you ask “how much does a bike tune-up cost”, check what that shop’s tune-up actually includes, because the names are not standard.",
        ],
      },
      {
        h2: "How to read a bike repair estimate",
        body: [
          {
            ol: [
              "<strong>Ask for a line per job</strong>, not one total, so you can see what each fix costs.",
              "<strong>Ask which jobs are urgent</strong> (brakes, a cracked rim) and which can wait.",
              "<strong>Ask whether parts are included</strong> in each line, or added on top.",
              "<strong>Ask to be called</strong> if the mechanic finds more once work starts.",
            ],
          },
          "A clear, itemised estimate is good for both sides: you know what you are paying for, and the shop avoids awkward conversations at pickup.",
        ],
      },
      {
        h2: "How to keep your bike repair cost down",
        body: [
          { ul: [
            "<strong>Clean and lube the chain</strong> regularly. A clean drivetrain lasts much longer.",
            "<strong>Check chain wear</strong> with a chain checker and replace the chain before it wears out the cassette.",
            "<strong>Keep tyres at the right pressure</strong> to avoid pinch flats and rim damage.",
            "<strong>Replace brake pads early.</strong> Worn-through pads damage rotors and rims, which cost far more.",
            "<strong>Fix small noises quickly.</strong> A creak or a rub is cheap to adjust and expensive to ignore.",
          ] },
        ],
      },
      {
        h2: "Why bike shops find quoting slow",
        body: [
          "For a workshop, the estimate is often the slowest part of check-in. The mechanic looks at the bike, talks to the customer, then types jobs into a system or onto paper and looks up prices. Doing it fast and consistently, with the right price from the list every time, is harder than it sounds on a busy Saturday.",
        ],
      },
      {
        h2: "A priced job list from a photo and a voice note",
        body: [
          "<a href=\"/apps/snapbike/\">SnapBike</a> is a mobile app built to make that step quick. The mechanic takes a photo of the bike and describes the work out loud, the way they would to a colleague. The app turns that into a list of repair jobs, each priced from the workshop’s own price list.",
          "Under the hood, OpenAI Whisper transcribes the voice note. Claude then reads the transcript together with the price list and returns a structured job list through a tool call, using exact prices from the list and suggesting products for each job. The mechanic can remove jobs, add more from a searchable list, and adjust the products; the total updates as they go. The photo and the job list are saved to Supabase.",
          "Because the prices come from the shop’s own list, the bike repair cost on the estimate is the shop’s real price, not a guess. SnapBike started as a tool for a Swedish workshop and is one of the apps App Collective is preparing to release as open source.",
        ],
      },
    ],
    faq: [
      ["What decides bike repair cost?", "Mostly labour and parts, shaped by the type of bike, its condition, the quality of parts and the shop's price list."],
      ["Why do bike repair quotes differ between shops?", "Shops use different price lists, labour rates and parts, and their service tiers include different jobs."],
      ["What is the difference between a tune-up and a service?", "A tune-up usually adjusts gears and brakes; a service or overhaul adds cleaning, truing and replacing worn parts. Names vary by shop."],
      ["How does SnapBike price a repair?", "It matches the jobs from your photo and voice note against the workshop's own price list and lists each job with its price."],
    ],
  },

  // ------------------------------------------------------------------ Bokio Automation
  {
    app: "bokio-automation",
    slug: "automate-bookkeeping-bokio",
    keyword: "automate bookkeeping",
    keywords: ["automate bookkeeping", "ai bookkeeping", "bokio", "receipt automation", "bokio api"],
    date: DATE,
    title: "How to Automate Bookkeeping in Bokio with AI, Safely",
    description: "How to automate bookkeeping in Bokio: receipts by email, AI-proposed journal entries and a human approval step before anything is booked.",
    h1: "How to automate bookkeeping in Bokio, safely",
    lede: "Receipts are the dullest part of running a small company. You can automate bookkeeping for most of them, as long as a person still says yes before anything reaches the ledger. Here is how that works in Bokio.",
    sections: [
      {
        h2: "What you can automate in bookkeeping, and what you shouldn’t",
        body: [
          "The repetitive part is easy to describe: a receipt arrives, someone reads the supplier, date, amount and VAT, picks the right accounts, writes the journal entry and attaches the receipt. That is exactly the kind of work AI bookkeeping tools do well.",
          "What you should not automate away is the decision. A booked entry is a legal record. The safe pattern is: let software do the reading and the proposing, and keep a person on the approve button.",
        ],
      },
      {
        h2: "Why the approval step must come first in Bokio",
        body: [
          "Two properties of the Bokio API shape any automation built on it. First, <strong>journal entries have no draft state</strong>: creating one immediately gives it a number. It can be reversed, but not deleted. Second, <strong>uploads are immutable</strong>: a receipt can only be linked to a journal entry at the moment it is uploaded.",
          "Together these mean the approval has to happen <em>before</em> anything is written. An automation that books first and asks later leaves counter-bookings behind every mistake. The API also has no idempotency keys, so the automation itself must make sure the same receipt is never booked twice.",
        ],
      },
      {
        h2: "How to automate bookkeeping for receipts, step by step",
        body: [
          {
            ol: [
              "<strong>Collect.</strong> Give receipts a dedicated email address. Suppliers and colleagues send or forward receipts there.",
              "<strong>Read.</strong> A service polls the mailbox over IMAP and picks up new messages, including HTML-only receipts, which it renders to PDF.",
              "<strong>Propose.</strong> An AI model reads each receipt and proposes a complete journal entry: date, supplier, accounts, amounts and VAT.",
              "<strong>Approve.</strong> Each proposal waits in a queue. You check it, change it if needed, and approve it.",
              "<strong>Book.</strong> Only then is the journal entry created in Bokio, and the receipt uploaded and attached to it, in that order.",
            ],
          },
        ],
      },
      {
        h2: "Bokio Automation: receipts in, journal entries out",
        body: [
          "<a href=\"/apps/bokio-automation/\">Bokio Automation</a> implements exactly that flow. It is a Node.js and TypeScript service with a Fastify server, a SQLite database that remembers which receipts have been handled, and a small React web UI that is the approval queue. Claude does the reading and proposing.",
          "Nothing reaches Bokio before you approve. The receipt file is held locally until then, so it can be uploaded with the right journal entry attached. Writing to a real company’s ledger needs several deliberate settings, and a separate test company is the default, so you can try the whole flow without touching your books.",
          "To use it you need a Bokio plan with API access (Plus, Premium or Business) and a private integration token from Bokio’s settings. It is an independent project, not affiliated with Bokio, and App Collective is preparing it for release as open source.",
        ],
      },
      {
        h2: "The awkward receipts",
        body: [
          "Not every receipt is a tidy PDF. Some arrive as HTML emails with no attachment; Bokio Automation renders those to PDF so there is always a file to attach. The same receipt is often sent twice, by the supplier and by a colleague forwarding it, so every message is fingerprinted and checked before it can enter the queue.",
        ],
      },
      {
        h2: "Is AI bookkeeping accurate enough?",
        body: [
          "For routine receipts from regular suppliers, a good model gets the supplier, date, totals and VAT right most of the time, and the account choice right for the familiar cases. Unusual purchases, foreign currencies and mixed VAT rates are where a human check matters most. That is the reason for the queue: you spend your time on the few odd ones, not on typing in the obvious ones.",
        ],
      },
      {
        h2: "Checklist before you automate bookkeeping",
        body: [
          {
            ul: [
              "A dedicated receipts inbox, so nothing else ends up in the books.",
              "A test company or sandbox to try the flow first.",
              "An approval step before any write, and a clear log of what was booked.",
              "Deduplication, so a forwarded receipt is not booked twice.",
              "Your accountant’s blessing for the account mappings you use most.",
            ],
          },
        ],
      },
    ],
    faq: [
      ["Can you automate bookkeeping in Bokio?", "Yes. With a Bokio plan that has API access, a service can read receipts, propose journal entries and book them after you approve."],
      ["Does Bokio Automation book entries without asking?", "No. Every proposed entry waits for your approval in the web UI before anything is written to Bokio."],
      ["Which Bokio plans have API access?", "Plus, Premium and Business. The Basic plan returns an error on company endpoints."],
      ["Is Bokio Automation an official Bokio product?", "No. It is an independent project that uses the Bokio API and is not affiliated with Bokio."],
    ],
  },

  // ------------------------------------------------------------------ meta-ads
  {
    app: "meta-ads",
    slug: "meta-marketing-api-guide",
    keyword: "meta marketing api",
    keywords: ["meta marketing api", "meta ads api", "facebook ads automation", "facebook ads api"],
    date: DATE,
    title: "Meta Marketing API: A Practical Guide to Ads as Code",
    description: "A practical guide to the Meta Marketing API: tokens, the campaign hierarchy, safe defaults and exporting results, with a TypeScript toolkit for ads as code.",
    h1: "The Meta Marketing API: a practical guide to ads as code",
    lede: "Ads Manager is fine for one campaign. When you run many, the Meta Marketing API lets you create, change and review ads from code. This guide covers what you need to get started, and the safety rails worth adding before you touch a live account.",
    sections: [
      {
        h2: "What the Meta Marketing API is",
        body: [
          "The Meta Marketing API (often called the Meta Ads API or Facebook Ads API) is the part of the Graph API that manages ads on Facebook and Instagram. Anything you can click in Ads Manager, such as creating a campaign, changing a budget or reading insights, you can also do with an HTTP request.",
        ],
      },
      {
        h2: "The object hierarchy",
        body: [
          {
            ul: [
              "<strong>Ad account:</strong> where spend and billing live.",
              "<strong>Campaign:</strong> the objective, such as traffic or sales.",
              "<strong>Ad set:</strong> budget, schedule, audience and placements.",
              "<strong>Ad:</strong> what people see, pointing at an <strong>ad creative</strong> with the image or video, text and link.",
            ],
          },
          "Insights (impressions, clicks, spend, results) can be read at every level. Most scripts walk this tree top-down to create, and bottom-up to report.",
        ],
      },
      {
        h2: "Access: apps, system users and tokens",
        body: [
          "You need a Meta app and a token with the right permissions. For automation, a <strong>system user</strong> in Business Manager is better than a personal token: it does not expire when someone logs out and is not tied to one person. Typical scopes are <code>ads_management</code>, <code>ads_read</code> and <code>business_management</code>, plus page permissions if you post or read Page content.",
          "Pin an API version. The Graph API is versioned and older versions are retired on a schedule, so your code should say which version it speaks and you should upgrade on purpose.",
        ],
      },
      {
        h2: "Safety rails for any Meta Marketing API project",
        body: [
          "There is no sandbox that behaves like a real ad account, so mistakes cost money. A few rules prevent most of them:",
          {
            ol: [
              "<strong>Create everything paused.</strong> Review it in Ads Manager, then switch it on.",
              "<strong>Make edits dry runs by default.</strong> A script prints what it would change and only applies it with an explicit flag.",
              "<strong>Keep secrets out of the repo.</strong> Tokens and app secrets in an ignored <code>.env</code>; object IDs such as ad account and pixel IDs are not secret and can be committed.",
              "<strong>Export before you edit.</strong> A local copy of every ad is your undo history.",
            ],
          },
        ],
      },
      {
        h2: "Facebook ads automation with meta-ads",
        body: [
          "<a href=\"/apps/meta-ads/\">meta-ads</a> is a TypeScript toolkit that puts those rules into practice. A thin, fully typed client wraps the Marketing API endpoints; scripts create, update, export and check the status of ads; and a multi-customer layer says which ad account, Page and pixel each run targets.",
          "Everything it creates is paused by default, and every editing script is a dry run unless you pass <code>--apply</code>. The export writes one folder per ad with the ad’s definition, its analytics and its assets, so your ads live in a repository you can diff and review.",
        ],
      },
      {
        h2: "A typical workflow",
        body: [
          "In practice, working with ads as code looks like this: export what is live, change a budget or a headline in the repository, run the update script to see a dry-run diff, and apply it when it looks right. New ads are created from a definition file, start paused, and get switched on after a final look in Ads Manager.",
          "The same repository can hold the rest of the pipeline. meta-ads also exports finished ad images from a Figma template, creates YouTube Demand Gen video campaigns through Google Ads, and uploads organic posts to Facebook, Instagram and YouTube, so one place holds the history of everything you published.",
        ],
      },
      {
        h2: "Reviewing results: ads next to product analytics",
        body: [
          "Ad platforms report clicks and their own conversions. What you usually want to know is what those people did in your product. meta-ads folds Meta insights together with product analytics from PostHog, queried with HogQL, into one report per ad. A local Vite and React viewer turns the exports into a browsable dashboard with spend and funnel data side by side.",
          "meta-ads is an independent project, not affiliated with Meta, that App Collective is preparing to release as open source.",
        ],
      },
    ],
    faq: [
      ["Is the Meta Marketing API the same as the Facebook Ads API?", "Yes. Meta Marketing API is the current name for the Graph API endpoints that manage Facebook and Instagram ads."],
      ["What token should I use for Meta ads automation?", "A system user token from Business Manager with ads_management and ads_read, so automation is not tied to one person's login."],
      ["Is there a sandbox for the Meta Marketing API?", "Not one that behaves like a live account, which is why creating ads paused and using dry runs is important."],
      ["Is meta-ads an official Meta tool?", "No. It is an independent toolkit built on the public Marketing API and is not affiliated with Meta."],
    ],
  },

  // ------------------------------------------------------------------ Borderland Map
  {
    app: "borderland-map",
    slug: "borderland-festival-map",
    keyword: "borderland festival",
    keywords: ["borderland festival", "the borderland", "borderland map", "borderland sweden"],
    date: DATE,
    title: "Borderland Festival Map: Finding Your Way Around",
    description: "A guide to the Borderland festival map: neighbourhoods, camps and landmarks, and how to find your way around The Borderland with a map app on your phone.",
    h1: "The Borderland festival map: finding your way around",
    lede: "The Borderland festival is a participatory event in Sweden where the people who come also build it. Camps, art and neighbourhoods appear in a forest and on fields, and a good map is how you find the one you are looking for.",
    sections: [
      {
        h2: "What makes the Borderland festival hard to navigate",
        body: [
          "There is no stage plan or numbered grid to memorise. The site is shaped by the land: forest, fields and a lake shore, with paths between them. On top of that, participants create camps and projects that change from year to year. Directions like “past the big field, then left into the forest” work well, until it is dark, your phone battery is low and the friend who knew the way is somewhere else.",
        ],
      },
      {
        h2: "Neighbourhoods and landmarks on the Borderland map",
        body: [
          "The site is divided into named neighbourhoods. On the current map you will find areas such as <strong>Highlands</strong>, <strong>Lowlands</strong>, <strong>Downtown</strong>, <strong>Swamp</strong>, <strong>Bison North</strong> and <strong>Bison South</strong>, along with landmarks like <strong>Power Hill</strong>, <strong>Forest Cave</strong>, <strong>The Villa</strong> and the open field called <strong>Missing Piece</strong>. Alversjö caravan park sits at the southern edge.",
          "Learning the neighbourhood names is the single most useful thing you can do before you arrive. Almost every “where is it?” answer starts with one of them. The open fields and the lake shore are the easiest landmarks to spot, even at night.",
        ],
      },
      {
        h2: "A map app for the Borderland festival",
        body: [
          "<a href=\"/apps/borderland-map/\">Borderland Map</a> puts the festival site on your phone. It draws the neighbourhoods, buildings and paths on top of satellite imagery, so what you see on the screen matches the trees and fields around you.",
          "At the top is a search bar for <strong>buildings, neighbourhoods and camps</strong>. Type the name you were given, and the map jumps to it. A location button shows where you are, which is the fastest way to answer the question “am I in Lowlands or Swamp?”.",
          "The app runs on iPhone, Android and the web from one React Native and Expo codebase. The map is drawn with MapLibre from GeoJSON data, a plain, readable format, which makes it easy to fix a path or add a new place.",
        ],
      },
      {
        h2: "Tips for finding your way at The Borderland",
        body: [
          {
            ol: [
              "<strong>Open the map before you arrive</strong> and look at the neighbourhoods while you still have good signal.",
              "<strong>Save your own camp’s location</strong> in your head by neighbourhood and the nearest landmark.",
              "<strong>Agree on meeting points</strong> with friends at landmarks, not at camps that may move.",
              "<strong>Bring a light.</strong> Forest paths look very different at night.",
              "<strong>Ask people.</strong> Everyone there is a participant, and most are happy to point the way.",
            ],
          },
        ],
      },
      {
        h2: "How the Borderland map is built",
        body: [
          "The map has three layers. At the bottom are satellite tiles, so trees, fields and the lake look the way they do from above. On top, neighbourhoods and buildings are drawn as GeoJSON polygons, and paths as lines. MapLibre, an open-source map renderer, draws it all and keeps it smooth when you pinch and zoom.",
          "Because one React Native and Expo codebase builds the iPhone app, the Android app and the web version, a fix to the map data shows up everywhere at once. Names on the map come from the same data, which is also what the search bar looks through.",
        ],
      },
      {
        h2: "Help improve the Borderland map",
        body: [
          "Camps and places change, and the people on site know first. Because the map data is GeoJSON, corrections are small, reviewable changes. When the repository opens as part of App Collective, fixes to paths, new camps and better names will be welcome as contributions from anyone who has walked the site.",
          "Borderland Map is an independent, community-built map. For official information about the event itself, such as dates, tickets and rules, follow The Borderland’s own channels.",
        ],
      },
      {
        h2: "Why an open map suits the Borderland festival",
        body: [
          "An event built by its participants deserves a map its participants can improve. Keeping the code and the data open means the map does not depend on one person: next year’s builders can pick up where this year’s left off, and anyone curious about how a MapLibre map works in an Expo app can read the whole thing.",
        ],
      },
    ],
    faq: [
      ["What is the Borderland festival?", "The Borderland is a participatory event in Sweden where the people who attend also build the camps, art and activities."],
      ["Is there a map of The Borderland?", "Yes. Borderland Map shows the site's neighbourhoods, buildings and camps on satellite imagery, on iPhone, Android and the web."],
      ["Can I search for a camp on the map?", "Yes. The search bar finds buildings, neighbourhoods and camps by name."],
      ["Is Borderland Map the official event app?", "It is an independent, community-built map. Check the event's own channels for official information."],
    ],
  },

  // ------------------------------------------------------------------ Brand Lab
  {
    app: "brand-lab",
    slug: "story-video-maker-guide",
    keyword: "story video maker",
    keywords: ["story video maker", "instagram story video", "animated logo video", "promo video maker app"],
    date: DATE,
    title: "Story Video Maker Guide: Animated Stories for Your Brand",
    description: "How to use a story video maker to turn photos, text and your logo into animated story videos for Instagram and Snapchat, with tips that make them stand out.",
    h1: "How to make animated brand stories with a story video maker",
    lede: "A story video maker turns a few photos, a line of text and your logo into a short animated video sized for Instagram or Snapchat stories. Here is how to make one that looks designed rather than thrown together.",
    sections: [
      {
        h2: "Why animated stories work for small brands",
        body: [
          "Stories sit at the top of the app, fill the whole screen and disappear in a day, so people expect them to be quick and a little informal. Motion catches the eye as someone taps through. A short animated sequence, with your logo at the start or the end, does more than a still photo without needing a video shoot.",
        ],
      },
      {
        h2: "What a good story video maker should do",
        body: [
          {
            ul: [
              "<strong>Templates</strong> that already move well, so you only bring the content.",
              "<strong>The right formats:</strong> vertical story size, plus square and wide for feeds and other channels.",
              "<strong>Your brand:</strong> your logo as intro or outro, your fonts and colours.",
              "<strong>Music</strong> from a library, or your own track.",
              "<strong>Fast export</strong> straight to the apps you post in.",
            ],
          },
        ],
      },
      {
        h2: "Step by step with the Brand Lab story video maker",
        body: [
          "<a href=\"/apps/brand-lab/\">Brand Lab</a> (first released as Lo-op) is an iOS story video maker built around animated templates. A typical video takes a few minutes:",
          {
            ol: [
              "<strong>Pick a template.</strong> Filter by style, such as corporate, artistic, quick or playful, and by format: square, story or wide.",
              "<strong>Add one to six images</strong> and the text you want to show. Add an intro and outro logo if you have one.",
              "<strong>Adjust the style.</strong> Change text, font, colour and shadow until it looks like your brand.",
              "<strong>Choose music</strong> from the built-in list or use your own.",
              "<strong>Preview and share</strong> to Instagram, Snapchat or any other app.",
            ],
          },
          "The animations are Lottie templates, and images run through a GPU pipeline, so previews play smoothly on the phone. Brand Lab is free in the App Store, and App Collective is preparing its code for release as open source.",
        ],
      },
      {
        h2: "Design tips for story videos",
        body: [
          {
            ol: [
              "<strong>Lead with the message.</strong> The first second decides whether people tap past.",
              "<strong>One idea per slide.</strong> Short text, large type, high contrast.",
              "<strong>Keep text away from the edges.</strong> The top and bottom of a story are covered by the app’s own buttons.",
              "<strong>Use your own photos.</strong> A real product shot beats a stock image, even if it is less polished.",
              "<strong>End with one action:</strong> visit, book, reply. Not three.",
            ],
          },
        ],
      },
      {
        h2: "Planning a week of story videos",
        body: [
          "Posting regularly matters more than posting something perfect. Pick three or four recurring themes, such as a product of the week, a behind-the-scenes photo, a customer quote and an upcoming event, and give each one its own template. Then a week of stories is a matter of swapping photos and text, not designing from scratch.",
          "Keep your brand consistent across all of them: the same logo intro or outro, the same two fonts and the same colours. After a few weeks, people recognise your stories before they read them. That recognition is the real payoff of using a story video maker instead of posting plain photos.",
        ],
      },
      {
        h2: "Common story video mistakes",
        body: [
          { ol: [
            "<strong>Too much text.</strong> If it takes longer to read than the slide is shown, people skip it.",
            "<strong>Too many photos.</strong> Three strong images beat six average ones.",
            "<strong>Music that fights the message.</strong> Many people watch stories muted, so the video must work without sound too.",
            "<strong>No logo or name.</strong> Someone tapping through should know who posted it without looking at the corner.",
          ] },
        ],
      },
      {
        h2: "Choosing a format: story, square or wide",
        body: [
          "Story format is vertical (9:16) and fills a phone screen. Square works in feeds and many ad placements. Wide suits websites and presentations. Making the same animation in all three from one set of photos is one of the main time savings of a template-based story video maker.",
        ],
      },
      {
        h2: "Who a story video maker is for",
        body: [
          "Cafés announcing a new menu, a climbing club promoting an evening session, a shop showing new stock, a freelancer sharing a portfolio piece: anyone who posts often and does not have a designer on call. If you are an iOS developer, Brand Lab is also an interesting codebase to study, with Lottie animation and a GPU image pipeline in a shipped app.",
        ],
      },
    ],
    faq: [
      ["What is a story video maker?", "An app that turns photos, text and a logo into a short animated video sized for Instagram or Snapchat stories."],
      ["What size is a story video?", "Stories are vertical, 9:16, filling the phone screen. Brand Lab also exports square and wide formats."],
      ["Is Brand Lab the same as Lo-op?", "Yes. Lo-op was renamed Brand Lab."],
      ["Can I add my own music?", "Yes. Brand Lab has a built-in list of tunes and also lets you use your own music."],
    ],
  },

  // ------------------------------------------------------------------ Copy Quick
  {
    app: "copy-quick",
    slug: "clipboard-manager-iphone",
    keyword: "clipboard manager",
    keywords: ["clipboard manager iphone", "text snippets iphone", "copy and paste iphone", "text replacement iphone"],
    date: DATE,
    title: "Clipboard Manager for iPhone, or a Snippet App?",
    description: "iPhone has no clipboard history. Compare a clipboard manager, Text Replacement and a snippet app for pasting the text you reuse, from addresses to replies.",
    h1: "Clipboard manager for iPhone, or a snippet app?",
    lede: "If you paste the same text many times a day, you have probably looked for a clipboard manager for iPhone. Before you install one, it helps to know what iOS can and cannot do, and whether a snippet app fits better.",
    sections: [
      {
        h2: "What the iPhone clipboard can do",
        body: [
          "The iPhone clipboard holds exactly one thing: whatever you copied last. There is no built-in history. With Universal Clipboard, something you copy on a Mac can be pasted on a nearby iPhone or iPad signed in to the same Apple Account, and the other way round. And when an app reads your clipboard, iOS can ask you or show a notice, which is good for privacy but limits what background apps can do.",
        ],
      },
      {
        h2: "What a clipboard manager does, and why it’s limited on iPhone",
        body: [
          "On a Mac, a clipboard manager quietly records everything you copy so you can paste something from an hour ago. On iPhone, apps cannot watch the clipboard in the background. Clipboard managers on iOS work around this with keyboards, share sheets or by asking you to open them after copying. They help, but they are rarely as seamless as on a computer.",
          "There is also a privacy question. A history of everything you copy includes passwords, codes and private messages. Many people do not actually want that history; they want quick access to a few texts they choose.",
        ],
      },
      {
        h2: "The built-in alternative: Text Replacement",
        body: [
          "iOS has a feature many people forget: <strong>Settings → General → Keyboard → Text Replacement</strong>. Add a phrase and a shortcut, such as <code>@@</code> for your email address, and typing the shortcut expands it. It syncs across your Apple devices.",
          "It is great for short, fixed phrases you remember the shortcut for. It is awkward for longer text, for a dozen different replies, or for things like account numbers you only paste now and then.",
        ],
      },
      {
        h2: "A snippet app instead of a clipboard manager",
        body: [
          "A snippet app keeps a curated set of texts you saved on purpose. You open it, tap the one you need, and it is on the clipboard. <a href=\"/apps/copy-quick/\">Copy Quick</a> works this way:",
          {
            ul: [
              "<strong>One tap copies</strong> a snippet to the clipboard, ready to paste anywhere.",
              "<strong>Pages</strong> group snippets, such as Quick Replies, Addresses, Wi-Fi passwords or Codes and IDs, with Previous and Next to move between them.",
              "<strong>Names and colours</strong> help you spot the right card; the name is shown but never copied.",
              "<strong>Search</strong> covers every snippet on every page, by text or name.",
              "<strong>Everything stays on your device.</strong>",
            ],
          },
          "Copy Quick is free with one page of up to five snippets. A one-time purchase removes both limits, with no subscription, and unlocks it on iPhone, iPad and Mac. It is built with Expo and React Native, and App Collective is preparing its code for release as open source.",
        ],
      },
      {
        h2: "What to keep as snippets",
        body: [
          {
            ul: [
              "Email addresses, phone numbers and postal addresses, yours and the ones you send often.",
              "Standard replies: “Running five minutes late”, “Thanks, talk soon”.",
              "Bank account and reference numbers you paste into payments.",
              "Links you share: booking page, portfolio, price list.",
              "Support macros if you answer customers from your phone.",
            ],
          },
          "Be careful with passwords. A password manager is the right home for those.",
        ],
      },
      {
        h2: "Copy Quick on iPad and Mac",
        body: [
          "The same snippets are useful on every screen you work on. Copy Quick runs on iPhone, iPad and Mac, and one purchase unlocks all of them. On the iPad it shows your pages as a grid of cards, so a busy list of replies stays readable.",
        ],
      },
      {
        h2: "Clipboard manager or snippet app: which should you pick?",
        body: [
          "Pick a clipboard manager if you often need something you copied a while ago and did not plan to keep. Pick Text Replacement for a handful of short phrases. Pick a snippet app if most of what you paste is the same set of texts every day. On a Mac, the same idea goes further: the App Collective file finder <a href=\"/apps/hita/\">Hita</a> includes a Copy tool, built from Copy Quick, that can paste your first ten snippets with keyboard shortcuts.",
        ],
      },
    ],
    faq: [
      ["Does iPhone have a clipboard manager?", "No. The iPhone clipboard holds only the last thing you copied. Clipboard history needs a separate app."],
      ["What is the difference between a clipboard manager and a snippet app?", "A clipboard manager records what you copy; a snippet app keeps a set of texts you choose to save and copy again."],
      ["Can I use Text Replacement instead?", "Yes, for short fixed phrases. Snippet apps are easier for longer text and many different replies."],
      ["Is Copy Quick free?", "Yes, with one page of up to five snippets. A one-time purchase removes the limits on iPhone, iPad and Mac."],
    ],
  },

  // ------------------------------------------------------------------ Sketch Bench
  {
    app: "sketch-bench",
    slug: "turn-photo-into-sketch",
    keyword: "turn a photo into a sketch",
    keywords: ["turn photo into sketch", "photo to sketch", "photo to pencil drawing app", "turn photo into painting app"],
    date: DATE,
    title: "How to Turn a Photo Into a Sketch on iPhone",
    description: "How to turn a photo into a sketch or painting on iPhone: choose the right photo, pick a filter, fine-tune it and present it on a desk for a hand-drawn look.",
    h1: "How to turn a photo into a sketch on iPhone",
    lede: "You can turn a photo into a sketch in a few taps, but the results range from flat and grey to something that looks hand-drawn. The difference is mostly the photo you start with and what you do after the filter.",
    sections: [
      {
        h2: "Start with a photo that makes a good sketch",
        body: [
          "A sketch filter finds edges and shading. Give it clear edges and it has something to draw. The best photos have:",
          {
            ul: [
              "<strong>One clear subject</strong>, such as a face, a pet or a building.",
              "<strong>Good, directional light</strong> that creates shadows. Flat light makes flat sketches.",
              "<strong>A simple background.</strong> Busy backgrounds become scribbles.",
              "<strong>Sharp focus</strong> on the subject. Blur turns into smudge.",
            ],
          },
          "Crop before you filter. A tight crop on a face nearly always sketches better than a full-body shot, and a straight-on view of a building sketches better than a steep angle.",
        ],
      },
      {
        h2: "Pencil sketch, ink or painting?",
        body: [
          "Pencil styles keep soft shading and suit portraits. Ink and line styles keep only strong edges and suit buildings and objects. Painting styles keep colour and add brush texture, which flatters landscapes and colourful scenes. Try two or three on the same photo; it takes seconds and the differences are bigger than you expect.",
        ],
      },
      {
        h2: "How to turn a photo into a sketch with Sketch Bench",
        body: [
          "<a href=\"/apps/sketch-bench/\">Sketch Bench</a> is an iPhone app built for this. The flow is short:",
          {
            ol: [
              "<strong>Choose a photo</strong> from your library.",
              "<strong>Add a filter.</strong> Pick one of the realistic sketch and painting filters, in colour or black and white.",
              "<strong>Go advanced</strong> if you want: Advanced Mode lets you combine and fine-tune your own look.",
              "<strong>Take it to the bench.</strong> Your artwork is laid on a table, where you can draw or paint it in with the pen or paint bucket and move the picture to get a hand-made feel.",
              "<strong>Add stuff, text and a background</strong>, then save or share, including in story format.",
            ],
          },
          "The filters run on the GPU, so you see changes straight away. Sketch Bench is a native iOS app, live in the App Store, and one of the apps App Collective is preparing to release as open source.",
        ],
      },
      {
        h2: "Why “the bench” makes a sketch look real",
        body: [
          "A filtered photo on its own still looks like a photo with a filter. Photograph a real drawing and you see paper, a desk, a pencil lying next to it. Sketch Bench recreates that: your sketch lies on a wooden table, with props such as a pencil, an eraser, coffee beans or a glass. That context is what makes people ask “did you draw that?”.",
        ],
      },
      {
        h2: "Tips to turn a photo into a sketch that looks hand-drawn",
        body: [
          {
            ol: [
              "<strong>Raise contrast slightly</strong> before filtering, so edges are clearer.",
              "<strong>Prefer black and white</strong> for portraits; save colour for painting styles.",
              "<strong>Leave some empty paper.</strong> Real sketches rarely fill every corner.",
              "<strong>Add one or two props</strong>, not ten. A pencil and an eraser are enough.",
              "<strong>Mind the rights.</strong> Use your own photos, or photos of people who have agreed.",
            ],
          },
        ],
      },
      {
        h2: "Sharing and printing your sketch",
        body: [
          "For social media, save the bench in story format so it fills the screen, or save the sketch on its own for a square post. For printing, start from the highest-resolution photo you have and print on matte paper: glossy paper makes a pencil sketch look like a photograph again.",
          "If the sketch is a gift, a plain white frame with a wide mount suits pencil styles, while painting styles hold up well in a darker wooden frame. Either way, keep the original photo: you may want to try another style later.",
        ],
      },
      {
        h2: "Ideas for photo sketches",
        body: [
          "Sketched portraits make personal cards and gifts. A sketch of a house or a favourite café makes a good print. Pets are a classic, especially close-ups where the fur catches the light. And a sketched photo in story format is an easy way to make a post stand out from the usual feed of photos.",
        ],
      },
    ],
    faq: [
      ["How do I turn a photo into a sketch on iPhone?", "Open the photo in a sketch app such as Sketch Bench, choose a sketch filter, adjust it, then save or share the result."],
      ["Which photos make the best sketches?", "Photos with one clear subject, directional light, a simple background and sharp focus."],
      ["Can I turn a photo into a painting too?", "Yes. Sketch Bench has painting styles as well as pencil sketch styles."],
      ["What is the bench in Sketch Bench?", "A table background where your sketch lies with props and text, so it looks like a real drawing on a desk."],
    ],
  },
];
