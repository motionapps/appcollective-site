// Content for appcollective.dev.
// Source of truth: the App Collective wiki in Notion (Apps database, Vision & Manifesto,
// Governance & DAO, Marketing & Distribution). If this file and the wiki disagree, the wiki wins.
// Target keywords come from OpenSEO research (US / English, 2026-12-11).

export const SITE = {
  name: "App Collective",
  origin: "https://appcollective.dev",
  discord: "https://discord.gg/aQc9RDKyxM",
  tagline: "Real apps, opened up and run together.",
};

// Line icons, 24×24, stroke = currentColor (Solar-style linear treatment).
const ICON = {
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/><path d="M8 10.5h5M10.5 8v5" opacity=".5"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
  block: '<circle cx="12" cy="12" r="8.5"/><path d="m6 18 12-12"/>',
  bike: '<circle cx="6" cy="15.5" r="3.5"/><circle cx="18" cy="15.5" r="3.5"/><path d="M6 15.5 9.5 8h6l2.5 7.5M9.5 8 8.5 5.5H7M12 15.5l3.5-7.5"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 11.5h6M9 15h3"/>',
  chart: '<path d="M4 20h16"/><path d="M7 16v-4M12 16V7M17 16v-7"/>',
  map: '<path d="m3 6.5 6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
  play: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m10 9 5 3-5 3z"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/>',
  pencil: '<path d="m4 20 1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5z"/><path d="m13.5 7 3 3M4 20h6"/>',
};
export const icon = (name, size = 24) =>
  `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name]}</svg>`;

const SOURCE_STATUS = "Not public yet. Being prepared for release.";
const LICENCE = "To be decided (MIT or AGPL-3.0)";

// App Store screenshots, saved as 480px WebP in assets/apps/<slug>/<n>.webp (fetched 2026-12-11).
// Only apps with a store listing have them. Copy Quick uses its iPad shots: the iPhone shot shows an old UI.
// Sketch Bench's third store shot (a celebrity portrait) is left out on purpose.
// Each entry: [alt text, caption].
const SHOTS = {
  "speech-to-text": { w: 480, h: 1039, items: [
    ["SpeechToText record screen: a large microphone button, entry types such as Ideas and Meetings, and the latest transcription below", "Record. Pick an entry type and press once to start."],
    ["SpeechToText history: transcribed voice notes with dates, a search field and a copy button on each note", "History. Every transcript, searchable, one tap to copy."],
    ["SpeechToText chat screen inviting you to ask your notes anything, with an input field at the bottom", "Chat. Ask questions about your own notes."],
    ["SpeechToText settings: export all notes as CSV, JSON or TXT, and a short how-to list", "Export. Take every note out as CSV, JSON or TXT."],
  ] },
  "copy-quick": { w: 480, h: 640, items: [
    ["Copy Quick on iPad: a Quick Replies page with five saved replies, each marked tap to copy", "Tap a snippet once and it is on the clipboard."],
    ["Copy Quick on iPad: pages named Quick Replies, WiFi Passwords, Addresses and Codes & IDs", "One page for every list."],
  ] },
  "sketch-bench": { w: 480, h: 854, items: [
    ["Sketch Bench: a portrait turned into a pencil sketch, lying on the bench next to coffee beans and a glass", "A photo turned into a pencil sketch, set on the bench."],
    ["Sketch Bench in story format: a sketch on a wooden table with a pencil and an eraser, plus text, background, share and save tools", "Add props, text and a background, then share or save."],
    ["Sketch Bench painting mode: a photo turned into colourful painted artwork on the bench, with paint, palette and brush tools", "Painting mode turns a photo into colour artwork."],
  ] },
  "brand-lab": { w: 480, h: 854, items: [
    ["Brand Lab, then called Lo-op, showing its template picker with animated story templates for a party, a café and a climbing club", "Start from an animated template."],
    ["Brand Lab templates filtered by style, such as Corporate, Artistic and Playful, and by format: square, story or wide", "Filter by style and by format: square, story or wide."],
    ["Brand Lab previewing an animated Ocean Resort story video with a play button", "Preview the animation before you export it."],
    ["Brand Lab editor adjusting the text, font, colour and shadow of an animated logo slide", "Adjust text, font, colour and shadow."],
  ] },
  "borderland-map": { w: 480, h: 1040, items: [
    ["Borderland Map: a satellite map of The Borderland with neighbourhoods such as Highlands, Lowlands, Downtown and Swamp outlined, and a search bar for buildings, neighbourhoods and camps", "Search buildings, neighbourhoods and camps on a satellite map."],
  ] },
};

export const APPS = [
  {
    slug: "hita",
    name: "Hita",
    icon: "search",
    pitch: "Fast, local, search-first file finder for macOS.",
    platforms: ["macOS"],
    stack: ["Swift (SwiftPM)", "SQLite", "Local embeddings"],
    stage: "Working build",
    category: "UtilitiesApplication",
    os: "macOS",
    title: "Hita: Open Source Mac File Search App | App Collective",
    description: "Hita is a fast, local, search-first file finder for macOS. A Mac file search app built in Swift with SQLite and local embeddings, going open source.",
    h1: "Hita: fast, local Mac file search",
    lede: "A search-first file finder for macOS. Type, and the file you meant is there. The index stays on your Mac.",
    what: [
      "Hita is a file finder for macOS that puts search first. You open it, start typing, and it narrows your files down as you go.",
      "Mac file search usually means Spotlight. Hita covers the same job with a tool built only for finding files: its index lives in a local SQLite database, and local embeddings help match what you type to what you meant.",
    ],
    who: "People with a lot of files on a Mac who want a quick, keyboard-first way to find them, and Swift developers who want to see how local search and embeddings fit together in a native app.",
    faq: [
      ["Is Hita a Spotlight alternative?", "Hita does the file-finding part of Spotlight's job, as a dedicated, search-first app for macOS."],
      ["Does Hita send my files anywhere?", "Hita is built to be local: the search index is a SQLite database on your Mac and the embeddings are computed locally."],
      ["Is Hita open source?", "It is being prepared for release in the open. The licence (MIT or AGPL-3.0) is still being decided by the collective."],
      ["How can I help build Hita?", "Join the App Collective Discord. When the repository opens, issues will be labelled so new contributors can pick a first task."],
    ],
  },
  {
    slug: "speech-to-text",
    name: "SpeechToText",
    icon: "mic",
    pitch: "Record, transcribe and chat with your voice notes.",
    platforms: ["iOS", "Android"],
    stack: ["React Native", "Expo", "TypeScript", "Own API server", "OpenAI gpt-4o-transcribe", "In-app purchases"],
    stage: "Working build",
    category: "ProductivityApplication",
    os: "iOS, Android",
    title: "SpeechToText: Transcribe Voice Memos on iPhone & Android",
    description: "Record voice notes, transcribe voice memos to text and chat with what you said. SpeechToText is an iOS and Android app going open source.",
    h1: "SpeechToText: record, transcribe and chat with your voice notes",
    lede: "Speak, and get text back. Then ask questions about what you said.",
    what: [
      "SpeechToText records voice notes on your phone and turns them into text. It is a simple way to transcribe voice memos without copying audio between apps.",
      "Once a note is transcribed you can chat with it: ask for a summary, the to-dos, or the one thing you said about a meeting last week. Transcription runs through the app's own API server using OpenAI's gpt-4o-transcribe model.",
    ],
    who: "Anyone who thinks out loud: people who capture ideas on a walk, students recording notes, and React Native developers who want a real, shipped example of audio, transcription and in-app purchases with Expo.",
    faq: [
      ["Can SpeechToText transcribe voice memos on iPhone?", "Yes. You record the note in the app on iPhone or Android and it is transcribed to text."],
      ["Which speech-to-text model does it use?", "OpenAI's gpt-4o-transcribe, called through the app's own API server."],
      ["Is SpeechToText open source?", "It is being prepared for release in the open, together with the other App Collective apps. The licence is still being decided."],
      ["What does 'chat with your voice notes' mean?", "After transcription you can ask questions about your notes in plain language, for example for a summary or a list of tasks."],
    ],
  },
  {
    slug: "permanent-site-blocker",
    name: "Permanent Site Blocker",
    icon: "block",
    pitch: "Chrome extension that permanently blocks sites and filters explicit image search results.",
    platforms: ["Chrome extension"],
    stack: ["Chrome Manifest V3", "declarativeNetRequest", "Jev (TypeSafe) image check"],
    stage: "Working build",
    category: "BrowserApplication",
    os: "Google Chrome",
    title: "Block Websites on Chrome for Good: Permanent Site Blocker",
    description: "A Chrome extension that permanently blocks websites and filters explicit image search results. Built on Manifest V3 and going open source.",
    h1: "Permanent Site Blocker: block websites on Chrome, for good",
    lede: "Pick the sites that steal your time or your peace. They stay blocked. Explicit image results get filtered too.",
    what: [
      "Desktop Chrome has no built-in list for blocking sites, so if you want to block websites on Chrome you need an extension or managed policies. Permanent Site Blocker is that extension, made to keep blocks in place.",
      "It uses Chrome's Manifest V3 declarativeNetRequest API, so blocking rules run inside the browser instead of reading your traffic. A separate image check filters explicit results out of image search.",
    ],
    who: "People who want a distraction-free or porn-free browser, parents setting up a family computer, and extension developers who want a working Manifest V3 example.",
    faq: [
      ["How do I block websites on Chrome?", "Chrome on desktop has no built-in blocklist. Install a blocking extension such as Permanent Site Blocker, add the sites, and they are blocked in every tab."],
      ["Does it work with Manifest V3?", "Yes. It is built on Manifest V3 and uses the declarativeNetRequest API."],
      ["Can it block adult content in image search?", "Yes. Besides blocking whole sites, it filters explicit results out of image search."],
      ["Is Permanent Site Blocker open source?", "It is being prepared for release in the open, so anyone will be able to check exactly what it blocks and how."],
    ],
  },
  {
    slug: "snapbike",
    name: "SnapBike",
    icon: "bike",
    pitch: "Photo and voice note of a bike, turned into a priced repair job list.",
    platforms: ["iOS"],
    stack: ["React Native", "Expo", "OpenAI Whisper", "Claude tool use", "Supabase"],
    stage: "Working build",
    category: "BusinessApplication",
    os: "iOS",
    title: "SnapBike: Bike Repair Estimates from a Photo and Voice Note",
    description: "Snap a photo of a bike, say what is wrong, and SnapBike turns it into a priced bike repair job list. An iOS app for workshops, going open source.",
    h1: "SnapBike: priced bike repair jobs from a photo and a voice note",
    lede: "Take a photo, say what's wrong, get a priced job list. Built for the workshop counter.",
    what: [
      "SnapBike turns a quick check-in into a bike repair estimate. Take a photo of the bike, describe the problem out loud, and the app builds a list of repair jobs with prices.",
      "The voice note is transcribed with OpenAI Whisper, and Claude uses tool calls to turn what was said and seen into structured, priced jobs. Data is stored in Supabase.",
    ],
    who: "Bike shops and mobile mechanics who want faster, more consistent repair quotes, and developers interested in a real-world example of speech, vision and tool use in one React Native app.",
    faq: [
      ["How does SnapBike estimate bike repair costs?", "It combines a photo of the bike with your spoken description, then lists the repair jobs it finds and prices each one."],
      ["Who is SnapBike for?", "Bike workshops and mechanics who write repair quotes many times a day."],
      ["Which AI does it use?", "OpenAI Whisper for the voice note and Claude, with tool use, to build the priced job list."],
      ["Is SnapBike open source?", "It is being prepared for release in the open as part of App Collective."],
    ],
  },
  {
    slug: "bokio-automation",
    name: "Bokio Automation",
    icon: "receipt",
    pitch: "Receipts arrive by email, Claude proposes the journal entry, you approve, and it is booked in Bokio.",
    platforms: ["Node/CLI", "Web"],
    stack: ["Node.js", "TypeScript", "Fastify", "IMAP", "Claude", "SQLite", "React web UI"],
    stage: "Working build",
    category: "FinanceApplication",
    os: "Node.js, Web",
    title: "Bokio Automation: AI Bookkeeping for Receipts in Bokio",
    description: "Receipts arrive by email, Claude proposes the journal entry, you approve it, and it is booked in Bokio. Open-source AI bookkeeping automation.",
    h1: "Bokio Automation: receipts in, journal entries out",
    lede: "Forward a receipt. Approve the suggested entry. It's booked in Bokio.",
    what: [
      "Bokio Automation takes the dull part out of bookkeeping in Bokio. Receipts arrive in an email inbox, the service reads them over IMAP, and Claude proposes the journal entry.",
      "You stay in control: every entry waits in a small React web UI until you approve it. Only then is it booked in Bokio. A Fastify server and SQLite keep track of what has been handled.",
    ],
    who: "Small companies and freelancers who keep their books in Bokio, and developers who want a clear, human-in-the-loop example of AI bookkeeping. Not affiliated with Bokio.",
    faq: [
      ["Does Bokio Automation book entries without asking?", "No. Claude only proposes the journal entry. You approve it in the web UI before anything is booked in Bokio."],
      ["How do receipts get in?", "By email. The service reads a mailbox over IMAP and picks up new receipts."],
      ["Is this an official Bokio product?", "No. It is an independent open-source project that works with Bokio. It is not affiliated with Bokio."],
      ["Is Bokio Automation open source?", "It is being prepared for release in the open as part of App Collective."],
    ],
  },
  {
    slug: "meta-ads",
    name: "meta-ads",
    icon: "chart",
    pitch: "Create, export and review Meta ads from code, with a local analytics dashboard.",
    platforms: ["Node/CLI", "Web"],
    stack: ["TypeScript", "Meta Marketing API", "PostHog HogQL", "Vite", "React"],
    stage: "Working build",
    category: "DeveloperApplication",
    os: "Node.js, Web",
    title: "meta-ads: Meta Ads API Toolkit for Ads as Code",
    description: "Create, export and review Meta ads from code with a local analytics dashboard. A TypeScript toolkit on the Meta Ads API, going open source.",
    h1: "meta-ads: create and review Meta ads from code",
    lede: "Ads as code. Version them, export them, and see how they perform in a local dashboard.",
    what: [
      "meta-ads is a TypeScript toolkit for working with Meta ads from code instead of clicking through Ads Manager. Create campaigns and ads, export what is running, and review results.",
      "It talks to the Meta Ads API (the Marketing API) directly. A local Vite and React viewer shows performance next to product analytics pulled from PostHog with HogQL.",
    ],
    who: "Developers and technical marketers who run Facebook and Instagram ads and would rather keep them in a repository. Not affiliated with Meta.",
    faq: [
      ["What can meta-ads do with the Meta Ads API?", "Create ads, export existing ones and review their results, all from TypeScript."],
      ["Does it include a dashboard?", "Yes, a local analytics viewer built with Vite and React that can join ad data with PostHog analytics."],
      ["Is meta-ads an official Meta tool?", "No. It is an independent open-source project built on Meta's public Marketing API. It is not affiliated with Meta."],
      ["Is meta-ads open source?", "It is being prepared for release in the open as part of App Collective."],
    ],
  },
  {
    slug: "borderland-map",
    name: "Borderland Map",
    icon: "map",
    pitch: "Map app for The Borderland festival.",
    platforms: ["iOS", "Android", "Web"],
    stack: ["React Native", "Expo", "MapLibre", "GeoJSON"],
    stage: "Working build",
    category: "TravelApplication",
    os: "iOS, Android, Web",
    title: "Borderland Map: A Map App for The Borderland Festival",
    description: "A map app for The Borderland festival on iOS, Android and the web. Built with React Native, Expo and MapLibre, and going open source.",
    h1: "Borderland Map: find your way around The Borderland",
    lede: "A festival map for The Borderland, on your phone and in the browser.",
    what: [
      "Borderland Map is a map app for The Borderland festival. It puts the festival site on your phone so you can find your way around.",
      "It runs on iOS, Android and the web from one React Native and Expo codebase. The map is drawn with MapLibre from GeoJSON data, which makes the map data easy to read and update.",
    ],
    who: "People going to The Borderland, and developers who want an open example of a MapLibre map in an Expo app.",
    faq: [
      ["What is Borderland Map?", "A map app for The Borderland festival that runs on iOS, Android and the web."],
      ["How is the map built?", "With MapLibre, drawing the festival site from GeoJSON data, in a React Native and Expo app."],
      ["Can I help with the map data?", "Yes. When the repository opens, map fixes and new places will be welcome as contributions."],
      ["Is Borderland Map open source?", "It is being prepared for release in the open as part of App Collective."],
    ],
  },
  {
    slug: "brand-lab",
    name: "Brand Lab",
    icon: "play",
    pitch: "Create animated story videos and branded collages from photos, text and Lottie templates.",
    platforms: ["iOS"],
    stack: ["Native iOS", "Objective-C", "Swift", "Lottie", "GPUImage3", "Firebase", "Mixpanel", "Google Mobile Ads", "Subscriptions"],
    stage: "In store",
    category: "MultimediaApplication",
    os: "iOS",
    title: "Brand Lab: Story Video Maker and Brand Collage App for iOS",
    description: "Make animated story video and branded collages from photos, text and Lottie templates. Brand Lab (formerly Lo-op) is an iOS app going open source.",
    h1: "Brand Lab: animated story videos and branded collages",
    lede: "Photos, text and motion templates in, a branded story video out.",
    what: [
      "Brand Lab is an iOS story video maker. Pick photos, add your text, choose an animated Lottie template, and export a story video or a branded collage.",
      "It is a native iOS app written in Objective-C and Swift, with GPUImage3 for image processing and Lottie for animation. Brand Lab was first released as Lo-op and is live in the App Store.",
    ],
    who: "Small brands, creators and social media managers who post stories every day, and iOS developers who want to study a shipped Lottie and GPU image pipeline.",
    faq: [
      ["What is Brand Lab?", "An iOS app for making animated story videos and branded collages from photos, text and Lottie templates."],
      ["Is Brand Lab the same app as Lo-op?", "Yes. Lo-op was renamed Brand Lab."],
      ["Is Brand Lab available now?", "Yes, it is live in the App Store. The source code is being prepared for release in the open."],
      ["Which templates does it use?", "Animated Lottie templates, combined with your own photos and text."],
    ],
  },
  {
    slug: "copy-quick",
    name: "Copy Quick",
    icon: "copy",
    pitch: "Store short text snippets in named pages and copy any of them with one tap.",
    platforms: ["iOS", "Android", "macOS"],
    stack: ["Expo 54", "React Native 0.81", "react-native-macos", "EAS", "In-app purchases"],
    stage: "In store",
    category: "UtilitiesApplication",
    os: "iOS, Android, macOS",
    title: "Copy Quick: One-Tap Copy and Paste Snippets for iOS & Mac",
    description: "Store short text snippets in named pages and copy any of them with one tap. A copy and paste app for iOS, Android and macOS, going open source.",
    h1: "Copy Quick: one tap to copy and paste the text you reuse",
    lede: "Your addresses, replies and links, one tap away.",
    what: [
      "Copy Quick keeps the short texts you type again and again: addresses, standard replies, links, codes. Group them in named pages, tap one, and it is on the clipboard ready to copy and paste.",
      "One Expo and React Native codebase ships to iOS, Android and, through react-native-macos, the Mac. Builds go out with EAS. Copy Quick is live in the app stores.",
    ],
    who: "Anyone who pastes the same text many times a day: support staff, sellers, recruiters. Also React Native developers curious about shipping one app to phones and the Mac.",
    faq: [
      ["What is Copy Quick?", "A copy and paste app that stores short text snippets in named pages, so you can copy any of them with one tap."],
      ["Which platforms does Copy Quick run on?", "iOS, Android and macOS, from one Expo and React Native codebase."],
      ["Is Copy Quick available now?", "Yes, it is live in the app stores. The source code is being prepared for release in the open."],
      ["Is it a clipboard manager?", "It is simpler: instead of recording everything you copy, it keeps a curated set of snippets you choose."],
    ],
  },
  {
    slug: "sketch-bench",
    name: "Sketch Bench",
    icon: "pencil",
    pitch: "Turn any photo into a sketch or painting, then compose it on “the bench” with overlays and text.",
    platforms: ["iOS"],
    stack: ["Native iOS", "Objective-C", "Swift", "GPUImage", "SwiftyStoreKit", "AppLovin MAX", "Firebase", "NodleSDK"],
    stage: "In store",
    category: "PhotographyApplication",
    os: "iOS",
    title: "Sketch Bench: Photo to Sketch and Painting App for iPhone",
    description: "Turn any photo into a sketch or painting, then compose it on the bench with overlays and text. A photo to sketch app for iOS going open source.",
    h1: "Sketch Bench: turn a photo into a sketch or a painting",
    lede: "Photo to sketch in a tap, then set it on the bench with overlays and text.",
    what: [
      "Sketch Bench is a photo to sketch app for iPhone. Choose a photo and turn it into a pencil sketch or a painting with GPU filters.",
      "Then compose it on “the bench”: pick a table background, add overlays and text, and share the result. Sketch Bench is a native iOS app in Objective-C and Swift and is live in the App Store.",
    ],
    who: "Anyone who wants to turn a photo into a drawing for fun or a gift, and iOS developers who want to look inside a shipped GPUImage filter app.",
    faq: [
      ["How do I turn a photo into a sketch?", "Open the photo in Sketch Bench, pick a sketch or painting style, then add overlays and text on the bench."],
      ["Is Sketch Bench available now?", "Yes, it is live in the App Store. The source code is being prepared for release in the open."],
      ["What does 'the bench' mean?", "It is the composing surface: your sketch sits on a table background, where you can add overlays and text."],
      ["What must change before the code is public?", "Sketch Bench uses a private shared library that has to be replaced or opened first."],
    ],
  },
].map((a) => ({ ...a, source: SOURCE_STATUS, licence: LICENCE, shots: SHOTS[a.slug] || null }));



export const STEPS = [
  ["01", "Adopt", "A working app joins the collective. Not an idea or a whitepaper: software people can run today."],
  ["02", "Open", "The code is cleaned up, licensed and published, with a README and first issues for new contributors."],
  ["03", "Grow together", "Members maintain, market and improve the apps, and decide together where each one goes next."],
];

export const PRINCIPLES = [
  ["Open by default", "Code, roadmap and decisions are public."],
  ["Real apps, not promises", "We start with working software, not a whitepaper."],
  ["Contributors steer", "The people who build and use the apps decide where they go."],
  ["Useful before profitable", "Value to users first. Revenue, if any, funds the collective."],
  ["Progressive decentralisation", "Start with a founder steward, hand over power as the community grows."],
];
