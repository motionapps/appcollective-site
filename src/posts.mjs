// Blog posts for appcollective.dev: one per app.
// Target keywords come from OpenSEO research (US / English, 2026-12-11):
// each post aims at an informational query near its app, and links back to the app page.
// Body strings are trusted HTML (we write them); everything else is escaped by the build.
// Keep facts honest to the app repos and the wiki: no store links, no "open source today" claims.

const DATE = "2026-12-11";

export const POSTS = [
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
          "Pick a clipboard manager if you often need something you copied a while ago and did not plan to keep. Pick Text Replacement for a handful of short phrases. Pick a snippet app if most of what you paste is the same set of texts every day. Copy Quick also runs on the Mac, built from the same codebase as the phone app.",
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
