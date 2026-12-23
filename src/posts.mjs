// Blog posts for appcollective.dev: guides per app (`app`), plus posts about the collective itself (`about`: the page they point to).
// Target keywords come from OpenSEO research (US / English, 2026-12-11):
// each post aims at an informational query near its app, and links back to the app page.
// Body strings are trusted HTML (we write them); everything else is escaped by the build.
// Keep facts honest to the app repos and the wiki: no store links, no "open source today" claims.

const DATE = "2026-12-11";
const DATE2 = "2026-12-12";
const DATE3 = "2026-12-15";

export const POSTS = [
  // Raven’s Record. Editorial queries, no search volume estimates.
  {
    app: "ravens-record",
    slug: "game-of-thrones-character-guide",
    keyword: "game of thrones character guide",
    keywords: ["game of thrones character guide", "tracking characters by episode", "avoiding spoilers"],
    date: "2026-12-22",
    title: "Game of Thrones Character Guide for First-Time Viewers",
    description: "Build a Game of Thrones character guide as you watch. Keep names, titles and shared scenes straight without looking up anyone’s fate.",
    h1: "A Game of Thrones character guide you can start on episode one",
    lede: "The most useful Game of Thrones character guide fits on a single screen. Write down what someone was called, who spoke to them and the last place you saw them. Leave the rest blank until you need it.",
    sections: [
      { h2: "Start your character guide with the face you forgot", body: [
        "You recognize the man at the table. You remember him outdoors in a much heavier coat. You have no idea why everyone in the room seems to know him. What would help right now is a glimpse of that earlier conversation. A biography that starts with his final title could ruin the evening.",
        "Here’s a way to get that glimpse using just your player and a note on your phone. You can start halfway through a season. You only need an entry for someone you’ve already had to look up twice.",
        "Pause when the scene ends. Turn on captions and replay the few seconds around the greeting. Listen for how the other person addresses the newcomer. If all you hear is a title, use that for now. Add a detail that would help you recognize the speaker in a different room.",
      ] },
      { h2: "Use a name you can search for later", body: [
        "Take Eddard Stark. If the name that sticks in your head is Ned, put both on the same line once you’ve heard them. Otherwise you can wind up with two perfectly good sets of notes about the same person. This is the only character example you need for the format.",
        { ul: [
          "<strong>Name I heard</strong> — Ned. Also filed under Eddard Stark.",
          "<strong>Where to look</strong> — the season and episode number, plus a time from your own player.",
          "<strong>Memory cue</strong> — the person doing the talking and the question they were asking.",
          "<strong>Still wondering</strong> — one question to leave for the show to answer.",
        ] },
        "Use the same spelling for the name every time you add an entry. If you type one version and the captions use another, keep both in the heading. Searching a short list on your phone is much easier than trying to remember which spelling you chose three Sundays ago.",
      ] },
      { h2: "Keep one note for the conversation", body: [
        "Suppose you remember a messenger delivering a letter but can’t place the person who received it. Give the meeting a line of its own. Write “messenger handed over a sealed letter” and list both people underneath. This invented example works even when you know neither name yet.",
        "A week later you might remember only the letter. Search for that word and you’ll find both people and the time to jump back to. If you had filed the scene under a family name alone, you’d have to remember the answer before you could ask the question.",
        "Keep what you saw separate from what you guessed. “They spoke alone” is an observation. “They trust each other” is a theory. Put a question mark after the second one. A surprisingly enjoyable part of a first watch is going back to see which guesses held up.",
      ] },
      { h2: "Ask a friend for a rewind", body: [
        "A friend who has finished the series can often find the moment faster than you can. Give them a precise stopping point and ask for an episode number. Try “I’ve finished season one, episode two. Where did I last see the person by the door? Just send me the time.”",
        "If you’re watching together, agree on a rule for answering questions before you start. One person can ask for a name and get just a name. Even a cheerful “remember that face” can tell a new viewer which background detail will matter later.",
        "When you miss an entire stretch of conversation, go back to the start of the scene. The first wide shot often tells you who came in together and who was already waiting. That can settle a question the dialogue never addresses directly.",
      ] },
      { h2: "What an episode filter changes", body: [
        "In the local prototype of <a href='/apps/ravens-record/'>Raven’s Record</a>, you choose the last scene you finished before looking someone up. Search by a name you already know, open a shared scene and check who else was present. A bookmark gives you a short list for next time.",
        "The tricky part is deciding when a name belongs in a search result. Imagine finding out in episode five that two names refer to one person. A viewer on episode three could learn the connection just by typing a few letters into a search box. That’s why the reader filters what the server sends, including aliases.",
        "The prototype assumes you’ve seen the pilot. Written entries still need checking, and other viewers can put spoilers in comments. If you want complete control on a first watch, keep your own notes. When the confusing part is the distance between two scenes, try our <a href='/blog/game-of-thrones-map-by-episode/'>episode map exercise</a>.",
      ] },
    ],
    faq: [
      ["Do I need a family tree?", "Start with a pair of people you saw together. Add a family connection only after the show establishes it. A finished tree can reveal relationships early."],
      ["What if I only remember an actor?", "Look at the credits of the episode you finished. A full-series cast page may give away how long someone appears."],
      ["Can I download the reader?", "Raven’s Record is still a local prototype. The note format in this guide works in any notes app."],
    ],
  },
  {
    app: "ravens-record",
    slug: "game-of-thrones-map-by-episode",
    keyword: "game of thrones map by episode",
    keywords: ["game of thrones map by episode", "character journeys", "tracking locations"],
    date: "2026-12-22",
    title: "How to Read a Game of Thrones Map by Episode",
    description: "Follow a Game of Thrones map by episode with a simple route log. Separate confirmed stops, repeated visits and gaps without seeing future destinations.",
    h1: "How to follow a Game of Thrones map by episode",
    lede: "To follow a Game of Thrones map by episode, pick one person and mark the last place you actually saw them. Draw a line only when you have a second confirmed stop. Leave the next destination off the page.",
    sections: [
      { h2: "Read the map by episode, one journey at a time", body: [
        "A complete route can spoil a story with a single dot. You might be trying to work out how far someone has come when you notice that their line ends at a place you thought they’d never reach. Even covering the labels leaves the shape of the trip in view.",
        "You can make a useful map with an index card. Put the first place near the middle, write the episode number underneath and give the character a small initial. There’s no need to draw a coastline. The question this sketch answers is which places you’ve seen together in one person’s story.",
        "If you already know a place like Winterfell, use it as an anchor. Write a new place above it only when you have a reason to think it lies to the north. When direction is unclear, put the new name in the margin. You can still follow the sequence.",
      ] },
      { h2: "Try a three-stop route with a return trip", body: [
        "Here’s a made-up journey you can sketch before you start the series. A courier leaves a harbor, appears at a hilltop inn and eventually turns up at the harbor again. Between those scenes the camera visits a market. You never see the courier there.",
        { ol: [
          "<strong>First episode.</strong> Label the harbor A. The courier appears twice on the same pier. Write both scene times under A and keep a single dot.",
          "<strong>Second episode.</strong> Label the inn B. Connect A to B with a dotted line. The dots remind you that you haven’t seen the road. Leave the market out of this route.",
          "<strong>Third episode.</strong> Draw a second arrow back to A. Mark the arrival with a new episode number so you can tell the two harbor visits apart.",
        ] },
        "Now cover the third line of your log. At the end of episode two, the last place you could put the courier was the inn. A list of unique places would look identical after episode three, despite the return trip. That’s why a journey needs a sequence of visits.",
      ] },
      { h2: "Give uncertain locations a place on the page", body: [
        "You’ll sometimes recognize a room long before anyone names the town. Give it a temporary label such as “hall with the long windows” and write down the episode. If a later conversation settles the question, add the town beside the label with the episode in which you learned it.",
        "Those two dates matter when you share a map. A friend who is a few episodes behind can safely use the earlier description. Sending the updated label might answer a question they’re still supposed to be wondering about.",
        "Treat announcements of travel the same way. Someone may say they’re heading to a port. Put the port in pencil beside the scene where they say it. Move it onto the route when you see them arrive. Plans can change between scenes.",
      ] },
      { h2: "Check who was last seen nearby", body: [
        "Take two character cards and lay them side by side. Find the most recent visit on each before your stopping point. If both cards say “harbor,” compare the times. One person may have appeared there this episode and the other three episodes ago.",
        "That distinction matters for a map that groups people by location. A marker with two names can be a useful prompt to revisit the harbor. To establish that the people met, look for a scene they shared. Our <a href='/blog/game-of-thrones-character-guide/'>character guide</a> shows how to index those conversations.",
        "Distance is another easy trap. A long line between scenes gives you no reliable travel time. The show can cut away for an unknown interval, and a sketch can spread a short road across half a page.",
      ] },
      { h2: "How the Raven’s Record map handles a rewind", body: [
        "We’re building a version of this exercise into <a href='/apps/ravens-record/'>Raven’s Record</a>, an unofficial fan project currently running locally. The map places a route over an illustration. You can follow the stops in order or select a stop from a list. The positions are approximate.",
        "The most useful test is to play a journey, move your viewing progress back and open the same character again. In the courier example the return arrow should disappear. The last sighting should move to the inn, even though the harbor is still a perfectly valid place to show.",
        "Try that test on your paper version before sharing it with a friend. Make a fresh copy ending at their last completed episode. Check the arrows, the labels and the little notes in the margin. The easiest spoiler to miss is often a question you wrote to yourself about what comes next.",
      ] },
    ],
    faq: [
      ["Where is the interactive map?", "The interactive reader is in development. This guide gives you a paper version you can use while watching."],
      ["Does a line show the road a character took?", "It connects sightings. Unless the journey itself appears on screen, several roads could fit the same two stops."],
      ["Can I use the map to plan a trip?", "It follows fictional places in the series. For a real trip, use a filming location guide and a current local map."],
    ],
  },
  {
    app: "ravens-record",
    slug: "friends-season-one-characters",
    keyword: "friends season one characters",
    keywords: ["friends season one characters", "friends roommates", "friends pilot cast"],
    date: "2026-12-22",
    title: "Friends Season One Characters | Who Lives Across the Hall?",
    description: "Meet the six Friends season one characters through their roommates, jobs and oldest connections. A first-watch guide with no plot details beyond the pilot.",
    h1: "Friends season one characters and how they know each other",
    lede: "The easiest way to place the six Friends season one characters is to picture two apartments across a hallway. Monica and Rachel live on one side, Joey and Chandler on the other. Ross and Phoebe each have a reason to walk straight in.",
    sections: [
      { h2: "Meet the season one characters through two front doors", body: [
        "This guide assumes you’ve finished the pilot. It gives you the relationships you need to follow the opening conversations and leaves everything after that first episode alone. If you’re coming back after a long break, start with the two pairs of roommates.",
        "On one side, Monica Geller has a home in New York and a friend from school who suddenly needs one. Rachel Green arrives with very little practice at looking after herself. They share an address by the end of the pilot, but they’ve spent much of their recent lives apart.",
        "Across the hall, Chandler Bing and Joey Tribbiani already have a routine. Listen to the way they offer advice. Joey tends to see a practical next step. Chandler tends to find the part of the situation that sounds ridiculous when you say it out loud. Both responses make sense when you remember how often they hear each other’s problems.",
      ] },
      { h2: "The two Gellers are siblings", body: [
        "Ross is Monica’s older brother. That gives him two connections to the apartment. He can turn up to talk to his sister, and he already knows her new roommate from years ago. Rachel’s entrance means something different to him than it does to the two men across the hall.",
        "When you’re trying to place an old story, ask whose childhood it belongs to. An anecdote about growing up in the Geller household can involve both Ross and Monica. A memory about school might tell you more about Monica and Rachel. The same person can be a younger sister in one exchange and the friend with all the answers in the next.",
        "Try watching the pilot’s introductions a second time with the sound down. Notice who needs an introduction, who looks surprised and who seems to be picking up a much older conversation. Then replay it with the dialogue. It’s a quick way to learn which friendships predate the group you see on screen.",
      ] },
      { h2: "Where Phoebe fits in", body: [
        "Phoebe Buffay is a friend of Monica’s and a regular presence at the apartment. An easy mistake is to count the people sitting in the living room and assume they all live there. The apartment is where the group spends time, which makes the seating chart a poor guide to the lease.",
        "Central Perk works much the same way. It gives the six a place to gather without anyone having to invite five people over. For Rachel, the coffee shop also becomes a workplace. It helps to know whether she’s sitting down with friends or trying to do a job while they talk.",
        "If you’re following Phoebe, pay attention to what she does when someone else is having a difficult moment. Her attempts to help can seem to come out of nowhere. Watching the person she’s responding to often makes the connection clearer.",
      ] },
      { h2: "Match each face to a name", body: [
        "Here’s a short cast list you can keep open without seeing future guest stars, episode totals for individual actors or the eventual outcome of a relationship.",
        { ul: [
          "<strong>Monica Geller</strong> — Courteney Cox. Ross’s sister and the host whose kitchen is rarely empty.",
          "<strong>Rachel Green</strong> — Jennifer Aniston. Monica’s school friend and new roommate.",
          "<strong>Ross Geller</strong> — David Schwimmer. Monica’s older brother, starting over after a separation.",
          "<strong>Phoebe Buffay</strong> — Lisa Kudrow. Monica’s friend, with a knack for finding a musical response to a problem.",
          "<strong>Joey Tribbiani</strong> — Matt LeBlanc. The actor who shares the apartment across the hall.",
          "<strong>Chandler Bing</strong> — Matthew Perry. Joey’s roommate and a ready source of commentary.",
        ] },
      ] },
      { h2: "How to pick up a single character’s story", body: [
        "Suppose you’ve seen a few episodes over several weekends. You remember where Rachel lives, but you’ve forgotten how her plans for work have changed. Going back through a list of episode titles can be surprisingly little help. The detail you remember might have taken up only a minute of an episode about somebody else.",
        "In Across the Hall, the Friends guide in our <a href='/apps/ravens-record/'>Story Atlas preview</a>, you choose the last episode you finished and select Rachel. Her notes appear with the most recent first. Follow her to keep her on your short list. Switch to Monica and the episode limit stays put.",
        "The local prototype covers all 24 episodes of the first season. The notes are selective and still need checking. A gap means there’s no entry for that person in the guide that week. It tells you nothing about whether they appear on screen.",
        "You can do this with a paper bookmark too. Write a name on each side, then jot down the episode number when something changes for that person. By the end of a few evenings, you’ll have two different ways to remember the same stretch of television.",
      ] },
    ],
    faq: [
      ["Who lives opposite Monica and Rachel?", "Joey Tribbiani and Chandler Bing share the apartment across the hall."],
      ["Are Ross and Rachel siblings?", "Ross and Monica are siblings. Rachel knows Ross through her friendship with Monica."],
      ["Can I use the guide halfway through an episode?", "For Friends, choose the last episode you finished. Notes can include moments from the end of the selected episode."],
    ],
  },
  // ------------------------------------------------------------------ The collective (no app)
  {
    about: "governance",
    slug: "dao-for-apps",
    keyword: "dao for apps",
    keywords: ["dao for apps", "what is a dao", "app dao", "community owned apps"],
    date: DATE3,
    title: "A DAO for Apps: Let the People Who Use Them Steer",
    description: "What a DAO for apps could look like: how builders and users share decisions, why App Collective starts small, and how you can have a say from the beginning.",
    h1: "A DAO for apps: what if the people who use them could steer?",
    lede: "Most apps are run by one company, and you find out what it decided when the update lands. We want to build a DAO for apps: a group where the people who make, test and use the software decide together where it goes.",
    sections: [
      {
        h2: "You have probably lost an app you loved",
        body: [
          "It happens quietly. The updates slow down. A feature you relied on disappears. One day the app will not open on your new phone, and there is nobody to ask. You may have used it every day for years, but you never had a say.",
          "The maker often did not want that ending either. Many small apps are one person’s evening project, and evenings run out. The app still has users who care and a maker who cares. What it lacks is a way for them to carry it together.",
        ],
      },
      {
        h2: "What a DAO is, without the jargon",
        body: [
          "DAO stands for decentralised autonomous organisation. Put simply, it is a group that makes decisions together under rules everyone can read. Many DAOs record their votes and their money on a blockchain, so anyone can check what was decided and where the funds went.",
          "The technology gets the headlines, but the useful part is older than any blockchain. Housing co-ops, sports clubs and associations have shared decisions for generations. A DAO brings that idea to people who may never meet in the same room, which is how a lot of software gets made.",
        ],
      },
      {
        h2: "What members of a DAO for apps could decide",
        body: [
          "Apps are a good fit for shared decisions, because the choices are concrete and everyone can see the result on their own screen. These are the kinds of questions we want members to settle:",
          {
            ul: [
              "<strong>What gets built next.</strong> Should the next release bring a new feature, or fix the three bugs everyone complains about?",
              "<strong>Which apps join.</strong> Does a new app fit, and is there someone willing to look after it?",
              "<strong>Which apps retire.</strong> When is it kinder to close an app properly than to let it fade?",
              "<strong>How money is used.</strong> If there are donations, grants or app revenue, what should they pay for?",
            ],
          },
          "Not every decision needs a vote. Nobody wants a referendum on a typo. Votes are for direction, and the people doing the work need room to get on with it.",
        ],
      },
      {
        h2: "Where we are today",
        body: [
          "App Collective is not a DAO yet, and we would rather say so than sell you a finished story. Today a founder steward makes the calls, and anyone can make a proposal in the Discord. We plan to hand over power in three stages:",
          {
            ol: [
              "<strong>Now: a founder steward.</strong> One person is responsible, ideas come from everyone, and decisions are written down with their reasons.",
              "<strong>Next: member signals.</strong> Contributors earn a vote by contributing. Votes are held off-chain, and the steward carries out the result.",
              "<strong>Later: a DAO with a legal home.</strong> Votes become binding, and a legal entity owned by the collective holds the apps and any funds.",
            ],
          },
          "The full plan, including the parts that are still open, is on the <a href=\"/governance/\">governance page</a>. The legal step is waiting on tax advice, so we are not putting a date on it.",
        ],
      },
      {
        h2: "Why we are not starting with a token",
        body: [
          "Plenty of projects launch a token first and look for something useful to do with it later. We are going the other way. The collective starts with <a href=\"/apps/\">13 real apps</a>, from a climbing grade converter to a private diary.",
          "There is no token. We have not decided whether one is needed at all, since membership could simply be earned by contributing. If there ever is one, the plan is that it will be earned or airdropped, never sold. Influence should come from caring about the apps, not from having the deepest pockets.",
        ],
      },
      {
        h2: "Why join before everything is settled?",
        body: [
          "Because this is when your opinion counts the most. Once the rules are written, joining means accepting them. Right now you can help write them. How does someone earn a vote? What should need a vote in the first place? What should the founder never be able to decide alone? These questions are open, and good answers will come from people who have used, built or lost an app they cared about.",
          "You do not need to know anything about crypto, and you do not need to write code. If you can explain what annoys you about an app, you already have something to bring.",
        ],
      },
      {
        h2: "Have a say from day one",
        body: [
          {
            ol: [
              "<strong>Pick an app.</strong> Browse <a href=\"/apps/\">the collection</a> and find one you would actually use.",
              "<strong>Join the Discord.</strong> Say hello, and tell us what you would change first.",
              "<strong>Make a proposal.</strong> A few sentences are enough: what should change, who it helps, and why it matters.",
            ],
          },
          "Want to know what the work itself looks like? Read <a href=\"/blog/how-to-grow-an-app-together/\">how to grow an app together</a>. Good apps deserve more than one tired maker, and the people who use them deserve more than a release note.",
        ],
      },
    ],
    faq: [
      ["What is a DAO for apps?", "A group where the people who build and use a set of apps decide together what gets built, which apps join and how any money is used, under rules everyone can read."],
      ["Is App Collective a DAO today?", "Not yet. A founder steward makes the decisions now. The plan is to move to member votes, and later to a DAO with a legal entity behind it."],
      ["Do I need to buy anything to join?", "No. There is no token and nothing to buy. You can join the Discord and make proposals today."],
      ["Do I need to understand crypto?", "No. The first member votes are planned to be off-chain, and the discussions are about apps, not blockchains."],
    ],
  },
  {
    about: "contribute",
    slug: "how-to-grow-an-app-together",
    keyword: "how to grow an app",
    keywords: ["how to grow an app", "grow an app without a budget", "indie app marketing", "app community"],
    date: DATE3,
    title: "How to Grow an App Together, Not Alone",
    description: "How to grow an app when you have no marketing budget: share the audience, the tools and the work. See how App Collective does it, and where you can fit in.",
    h1: "How to grow an app together when growing it alone isn’t working",
    lede: "Search for how to grow an app and you get a to-do list for a whole department: store listings, content, social media, support, updates. Many indie apps have one person. We think the answer is to stop growing apps one at a time.",
    sections: [
      {
        h2: "Building the app was only half the job",
        body: [
          "You ship it. Friends download it, and a few strangers do too. Then the graph goes flat, and you learn that making something good and getting it found are two different jobs.",
          "So you try to do both. You rewrite the store listing on Monday, fix a crash on Tuesday, and promise yourself a blog post by the weekend. Each task is small. Together they are endless, and they all land on the same person. Plenty of good apps stall here, and it has little to do with how good they are.",
        ],
      },
      {
        h2: "How to grow an app with other apps",
        body: [
          "Now picture the same work spread over many apps. A guide that brings a reader to one app can introduce them to the next. A release script written once can ship all of them. A lesson learned on one store listing can be tried on another the same week.",
          "That is the idea behind App Collective. The <a href=\"/apps/\">apps</a> live under one roof, and each one should make the others a little easier to find, fix and improve. Three things are worth sharing.",
        ],
      },
      {
        h2: "1. Share the audience",
        body: [
          "Someone who wants to <a href=\"/blog/turn-photo-into-sketch/\">turn a photo into a sketch</a> may also want to <a href=\"/blog/how-to-make-a-collage-on-iphone/\">make a collage</a> or <a href=\"/blog/how-to-add-text-to-a-photo-on-iphone/\">add text to a picture</a>. On their own, those are three small apps competing for attention. Side by side, they can send visitors to each other.",
          "That is why every app here has its own page and its own guide, and why each app page points to others in the collection. We write guides that answer a real question first and mention the app second. If the guide helps, the visit was worth it even without a download.",
        ],
      },
      {
        h2: "2. Share the tools",
        body: [
          "Much of the work of running an app is the same for every app. Building, uploading and writing release notes in many languages takes a similar effort whether you have ten users or ten thousand. So we set up one release process for all our iOS apps instead of one for each.",
          "We have also started a steady improvement routine. It takes one app, or this website, at a time and makes one change. Where the effect can be measured, we check the numbers about four weeks later. It is early, and most of the work so far has been code reviews and fixes, so we have no growth figures to show off yet. The point is the habit: small changes, written down, so that every app can learn from the last one.",
        ],
      },
      {
        h2: "3. Share the work",
        body: [
          "No one is good at everything. The person who can track down a crash may dread writing a store description. Someone else writes a lovely one in ten minutes but has never opened a code editor. Alone, each of them is stuck. Together, they can ship.",
          "Here are some of the ways people can help an app grow:",
          {
            ul: [
              "<strong>Use it and be honest.</strong> Tell us where you got confused. That is hard for makers to see for themselves.",
              "<strong>Translate it.</strong> A natural sentence in your own language can open an app to a whole new group of people.",
              "<strong>Design it.</strong> Better icons, clearer screens and stronger screenshots all help.",
              "<strong>Write about it.</strong> Suggest a guide, or correct one of ours.",
              "<strong>Build it.</strong> The code is being cleaned up and will be released app by app. The <a href=\"/contribute/\">contribute page</a> explains how it will work.",
            ],
          },
        ],
      },
      {
        h2: "What you get out of it",
        body: [
          "We will not promise you a salary or a share of a fortune. What you can get is real work on real apps, with people who care about the result. You can try design if you are a developer, or marketing if you are a designer. You can point at something in an app store and say: I helped make that better.",
          "You also get a voice. We plan for contributors to earn a vote on where the apps go, and in time to run the whole thing as a member-led organisation. Read <a href=\"/blog/dao-for-apps/\">what a DAO for apps could look like</a> to see where that is heading.",
        ],
      },
      {
        h2: "Start with one small thing",
        body: [
          "You do not have to adopt an app or clear your calendar. Choose one app from the collection, use it for a few minutes, and write down the first thing you would improve. Then bring it to the Discord. That one note is a contribution, and many good changes begin that way.",
          "One person can build an app. Growing it is a lot more fun with company.",
        ],
      },
    ],
    faq: [
      ["How do you grow an app without a marketing budget?", "Share the load. Write guides that answer real questions, let related apps point to each other, reuse the same tools, and invite users to test, translate and suggest improvements."],
      ["Do I need to be a developer to help?", "No. Testing, design, translation, writing and honest feedback are all real contributions."],
      ["Is the source code public yet?", "Not yet. The apps are being cleaned up and will be opened one by one. Join the Discord to hear when each one is released."],
      ["Do contributors get paid?", "No, there is no paid programme today. The plan is for contributors to earn a vote in how the collective is run."],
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

  // ================================================================== added 2026-12-12
  // Keywords from OpenSEO research (US / English, 2026-12-12).

  // ------------------------------------------------------------------ My Private Diary
  {
    app: "my-private-diary",
    slug: "how-to-start-a-journal",
    keyword: "how to start a journal",
    keywords: ["how to start a journal", "how to keep a diary", "digital journal", "private diary app", "journal prompts"],
    date: DATE2,
    title: "How to Start a Journal (and Actually Keep It Going)",
    description: "How to start a journal that lasts: pick a format, a time and a prompt, keep entries short, and use photos, voice memos and maps when words run out.",
    h1: "How to start a journal and keep writing past week two",
    lede: "Most journals stop in the second week. Knowing how to start a journal is less about finding the perfect notebook and more about making each entry so small that you never skip it. Here is a setup that lasts.",
    sections: [
      {
        h2: "Why start a journal at all",
        body: [
          "A journal is a place to think on paper. Writing a few lines a day helps you notice patterns: what drains you, what you look forward to, what you keep postponing. Studies of expressive writing, starting with James Pennebaker’s work in the 1980s, found small but real benefits for mood and stress when people wrote about what was on their mind.",
          "There is a simpler reason too. In ten years you will want to know what an ordinary Tuesday felt like, and you will not remember. A journal keeps those days.",
        ],
      },
      {
        h2: "Paper, a notes app or a diary app?",
        body: [
          "Pick the format you will actually have with you. Each has a trade-off:",
          {
            ul: [
              "<strong>A paper notebook</strong> is calm and offline, and writing by hand slows you down in a good way. It is also easy to forget at home, and you cannot search it.",
              "<strong>A notes app</strong> is always on your phone and searchable, but it mixes your journal with shopping lists and work.",
              "<strong>A diary app</strong> keeps the journal in its own place, adds dates for you, and can hold photos, voice memos and places as well as text.",
            ],
          },
          "There is no wrong answer. The best journal is the one that is within reach at the moment you think of writing.",
        ],
      },
      {
        h2: "Step 1: Decide what the journal is for",
        body: [
          "“Write about my life” is too big to start. Choose one purpose for the first month: a gratitude log, a travel journal, a record of your child’s first year, a training diary, or just three lines about the day. You can widen it later. A clear purpose tells you what to write on days when nothing seems to happen.",
        ],
      },
      {
        h2: "Step 2: Pick a time and a trigger",
        body: [
          "Habits stick when they hang on something you already do. Write after your morning coffee, on the bus home, or in bed before you put the phone away. Put the journal where that moment happens. A reminder at the same time every day helps for the first few weeks, until the trigger does the work.",
        ],
      },
      {
        h2: "Step 3: Make entries tiny",
        body: [
          "Set the bar at one sentence. On good days you will write a page; on bad days the one sentence keeps the chain going. Missing one day is fine. Missing two in a row is how journals die, so the only rule is: never skip twice.",
          "Do not reread and judge early entries. Nobody else is reading, and spelling does not matter.",
        ],
      },
      {
        h2: "Journal prompts for when you are stuck",
        body: [
          {
            ul: [
              "What took more energy today than it should have?",
              "What is one thing I want to remember about today?",
              "Who did I talk to, and what did they say that stuck?",
              "What am I avoiding, and what is the smallest next step?",
              "Where was I, and what did it look and sound like?",
            ],
          },
        ],
      },
      {
        h2: "When words run out: photos, voice memos and maps",
        body: [
          "A journal does not have to be only words. A photo with a one-line caption is a complete entry. So is a thirty-second voice memo recorded on a walk, or a pin on a map of where you spent the afternoon. Mixing media keeps the journal going on days when you have no wish to write, and those entries are often the ones you enjoy most later.",
        ],
      },
      {
        h2: "A scrapbook-style digital journal: My Private Diary",
        body: [
          "<a href=\"/apps/my-private-diary/\">My Private Diary</a> is an iPhone app built around that idea. Each entry is a table: you lay out photos, text, voice memos, videos and a map of where you were, and move and pin them with simple gestures, like a scrapbook. Entries are grouped into chapters, such as a trip or a year.",
          "You decide what leaves the diary: export a chapter as an image, or share it with up to six family members. My Private Diary is live in the App Store and is one of the apps App Collective is preparing to release as open source.",
        ],
      },
      {
        h2: "How to keep a journal private",
        body: [
          "If the journal is honest, keep it private. Lock your phone with a passcode, check which apps back up to which cloud, and be careful with shared tablets and family photo streams. For paper, a plain notebook draws less attention than one labelled “diary”. Privacy is what lets you write the things that matter.",
        ],
      },
      {
        h2: "How to restart after a break",
        body: [
          "Everyone stops. When you come back, do not try to fill in the gap. Write one line about today, maybe one line about why you stopped, and carry on. A journal with holes in it is still a journal.",
        ],
      },
    ],
    faq: [
      ["How do I start a journal if I don't know what to write?", "Start with one sentence a day and a single prompt, such as “What do I want to remember about today?”."],
      ["Is it better to journal on paper or on a phone?", "Use whichever is within reach when you think of writing. A phone app can also hold photos, voice memos and maps."],
      ["How long should a journal entry be?", "As short as you like. One sentence counts. The habit matters more than the length."],
      ["What is a good app for a photo journal?", "My Private Diary lets you arrange photos, text, voice memos and maps on a table, grouped in chapters."],
    ],
  },

  // ------------------------------------------------------------------ Quick Reminder
  {
    app: "quick-reminder",
    slug: "how-to-set-a-reminder-on-iphone",
    keyword: "how to set a reminder on iphone",
    keywords: ["how to set a reminder on iphone", "how to set reminders on iphone", "reminder app", "best reminder app for iphone", "iphone alarm on silent"],
    date: DATE2,
    title: "How to Set a Reminder on iPhone: 5 Quick Ways",
    description: "How to set a reminder on iPhone with the Reminders app, Siri, the Clock and location triggers, plus why a reminder can stay silent and how to fix it.",
    h1: "How to set a reminder on iPhone, the fast way and the reliable way",
    lede: "If you are wondering how to set a reminder on iPhone, the answer depends on what you need: a gentle nudge, a time, a place, or an alarm that rings no matter what. Here are five ways, from fastest to most reliable.",
    sections: [
      {
        h2: "Method 1: Ask Siri to set a reminder on iPhone",
        body: [
          "The fastest way needs no tapping. Hold the side button or say “Siri”, then speak the whole thing at once: “Remind me to call the dentist at 4 pm” or “Remind me to buy milk tomorrow morning.” Siri creates the reminder in the Reminders app with the time already set.",
          "Siri also understands places and repeats: “Remind me to water the plants every Sunday” or “Remind me to take the bins out when I get home.” Check the result once, as Siri occasionally mishears names and times.",
        ],
      },
      {
        h2: "Method 2: The Reminders app",
        body: [
          {
            ol: [
              "Open <strong>Reminders</strong> and pick a list.",
              "Tap <strong>New Reminder</strong> and type what you need to remember.",
              "Tap the <strong>info</strong> button and turn on <strong>Date</strong> and <strong>Time</strong>.",
              "Optionally set <strong>Repeat</strong>, for example every weekday, and an early reminder.",
              "Tap <strong>Done</strong>.",
            ],
          },
          "Reminders arrive as notifications at the time you set, and stay in the list until you tick them off. That makes the app good for tasks, less good for things that must happen at an exact minute.",
        ],
      },
      {
        h2: "Method 3: Location reminders",
        body: [
          "Some things belong to a place, not a time. In a reminder’s details, turn on <strong>Location</strong> and choose “Arriving” or “Leaving” for an address such as home, work or a shop. The reminder appears when you get there. Location reminders need Location Services turned on for Reminders.",
        ],
      },
      {
        h2: "Method 4: A Clock alarm for things you cannot miss",
        body: [
          "For medication, an early train or picking up a child, use an alarm. Open <strong>Clock</strong>, tap <strong>Alarms</strong>, then <strong>+</strong>. Set the time, give it a label such as “Leave for the station”, and choose a sound. Clock alarms ring even when the ring switch is on silent, which reminders do not.",
        ],
      },
      {
        h2: "Reminder or alarm: which one rings on silent?",
        body: [
          "This is the most common surprise. A reminder is a notification: it follows your ring/silent switch and your Focus settings, so with the phone on silent it may only buzz or light up the screen. An alarm from the Clock app plays its sound regardless of the silent switch. Rule of thumb: if missing it would be a real problem, use an alarm.",
        ],
      },
      {
        h2: "Method 5: A dedicated reminder app",
        body: [
          "The built-in apps are powerful, but a quick “remind me at 14:30” still takes several taps. A dedicated reminder app can cut that down. <a href=\"/apps/quick-reminder/\">Quick Reminder</a> keeps all your alarms and reminders on a single screen under a large clock:",
          {
            ul: [
              "<strong>Swipe down</strong> to add one and type the time on a big number pad.",
              "<strong>Add a note</strong>, such as “Meet with Anna”, and switch it on or off with a tap.",
              "<strong>Double tap</strong> to edit, <strong>swipe left</strong> to remove.",
            ],
          },
          "Its sound does not play in silent mode, so pair it with a Clock alarm for anything critical. Quick Reminder is a small native iOS app, live in the App Store, and one of the apps App Collective is preparing to release as open source.",
        ],
      },
      {
        h2: "Tips for reminders that actually work",
        body: [
          {
            ul: [
              "<strong>Write the action, not the topic.</strong> “Email Sara the invoice” beats “Invoice”.",
              "<strong>Set the reminder for when you can act.</strong> A reminder to buy batteries at 11 pm in bed is wasted.",
              "<strong>Use repeat</strong> for anything weekly or monthly, so you set it once.",
              "<strong>Clear the list</strong> once a week. A list of 80 overdue reminders gets ignored.",
            ],
          },
        ],
      },
      {
        h2: "Troubleshooting: reminders not showing up",
        body: [
          "If reminders arrive late or not at all, check <strong>Settings › Notifications › Reminders</strong> and make sure notifications are allowed. Then check whether a Focus mode is silencing them, and that the reminder actually has a time set: one without a date never notifies. For location reminders, Location Services must be on.",
        ],
      },
    ],
    faq: [
      ["How do I set a reminder on iPhone quickly?", "Ask Siri, for example “Remind me to call Mum at 6 pm”, or use a one-screen app such as Quick Reminder."],
      ["Do iPhone reminders make a sound on silent?", "Not necessarily. Reminders are notifications and follow the silent switch and Focus. Clock alarms ring even on silent."],
      ["Can I set a reminder for a place?", "Yes. In the Reminders app, turn on Location and choose arriving at or leaving an address."],
      ["How do I make a reminder repeat?", "In the reminder's details, set Repeat to daily, weekly, monthly or a custom schedule."],
    ],
  },

  // ------------------------------------------------------------------ Photos in Maps
  {
    app: "photos-in-maps",
    slug: "country-outline-photo",
    keyword: "country outline",
    keywords: ["country outline", "photo map", "photos on map", "flag photo", "photo inside map"],
    date: DATE2,
    title: "Country Outline Photos: Put a Picture Inside a Map",
    description: "How to put a photo inside a country outline: where to find a clean outline, how to mask a picture into it, adding the flag, and ideas for travel art.",
    h1: "Country outline photos: how to put a picture inside a map",
    lede: "A country outline filled with one of your photos is one of the simplest ways to turn a trip, a home country or a team into a single picture. Here is how to make one, on a computer or in a couple of taps on iPhone.",
    sections: [
      {
        h2: "What a country outline photo is",
        body: [
          "The idea is simple: take the shape of a country and use it as a window. Everything inside the border shows your photo; everything outside is plain background. A beach photo inside the outline of Portugal, a mountain inside Switzerland, a team photo inside the shape of the country they play for. The shape tells you where; the photo tells you what it felt like.",
          "A popular variation blends the photo with the country’s flag, so the colours of the flag fade into the picture.",
        ],
      },
      {
        h2: "Where to find a clean country outline",
        body: [
          "You need the border as a clean shape, ideally a vector file (SVG) that scales without blurring. Good sources:",
          {
            ul: [
              "<strong>Natural Earth</strong> publishes public-domain map data of every country, at several levels of detail.",
              "<strong>Wikimedia Commons</strong> has SVG maps and outlines of most countries. Check each file’s licence before you use it.",
              "<strong>Design tools</strong> often include map shapes or plug-ins that draw them.",
            ],
          },
          "Choose a simplified outline. A detailed coastline with hundreds of tiny islands looks fussy at phone size, and small islands disappear entirely.",
        ],
      },
      {
        h2: "Choosing the right photo for the shape",
        body: [
          "Look at the shape before you choose the photo. Tall countries such as Chile or Norway suit tall photos; wide ones such as Russia or Canada need wide shots. Keep the subject in the thickest part of the country, where it will not be cut by the border. Strong colours and simple scenes read better than busy ones, because the outline itself is already a strong shape.",
        ],
      },
      {
        h2: "How to make a country outline photo on a computer",
        body: [
          "Any editor with masks can do it. The method is the same everywhere:",
          {
            ol: [
              "Place the <strong>country outline</strong> as a filled shape on its own layer.",
              "Place your <strong>photo</strong> on a layer directly above it.",
              "Use the outline as a <strong>clipping mask</strong> for the photo (in Photoshop, “Create Clipping Mask”; in Figma, “Use as mask” on the shape below the photo).",
              "Move and scale the photo inside the shape until the subject sits well.",
              "Add a soft <strong>drop shadow</strong> to the outline so the country lifts off the page.",
            ],
          },
          "It takes ten minutes the first time and two minutes after that.",
        ],
      },
      {
        h2: "The quick way on iPhone: Photos in Maps",
        body: [
          "<a href=\"/apps/photos-in-maps/\">Photos in Maps</a> does the masking for you. Pick a photo, pick one of more than 180 country outlines or a whole region such as Europe, and the photo appears inside the border. Each outline is linked to its national flag, with a slider to fade between photo and flag.",
          "You can set the shadow’s direction, opacity and radius for depth, add a tagline in a font of your choice, then save or share. The core features are free, with an optional PRO upgrade. Photos in Maps is live in the App Store and is one of the apps App Collective is preparing to release as open source.",
        ],
      },
      {
        h2: "Adding the flag",
        body: [
          "A flag blend works best when the flag stays subtle: let it show at 20 to 40 percent so the photo still carries the picture. Flags with large plain areas, such as Japan’s or Canada’s, leave room for the photo; busy flags work better as a thin overlay. For sports, a strong flag at full opacity with a small portrait works well.",
        ],
      },
      {
        h2: "Ideas for country outline art",
        body: [
          {
            ul: [
              "<strong>Travel recap:</strong> one outline per country you visited this year, in a grid.",
              "<strong>Home and away:</strong> your home country next to the one you live in now.",
              "<strong>Sports day:</strong> a fan photo inside the country with the flag blended in.",
              "<strong>Family roots:</strong> an old family photo inside the country your grandparents came from.",
              "<strong>Gifts:</strong> printed and framed, a country outline photo makes a personal present for someone moving abroad.",
            ],
          },
        ],
      },
      {
        h2: "Mind the borders",
        body: [
          "Borders can be political. Some are disputed, and different map sources draw them differently. If you share the image widely, or with people from the region, check that the outline you use is one they would recognise, and avoid making a statement you did not mean to make.",
        ],
      },
    ],
    faq: [
      ["How do I put a picture inside a country outline?", "Use the outline as a clipping mask for the photo in an editor, or use an app such as Photos in Maps that does it for you."],
      ["Where can I get country outlines?", "Natural Earth publishes public-domain country data; Wikimedia Commons has SVG outlines, each with its own licence."],
      ["Can I blend the photo with a flag?", "Yes. Photos in Maps links every outline to its flag, with a slider for the flag's opacity."],
      ["Which photos work best?", "Simple scenes with strong colours, shaped like the country: tall photos for tall countries, wide ones for wide countries."],
    ],
  },

  // ------------------------------------------------------------------ Climbing Grades
  {
    app: "climbing-grades",
    slug: "bouldering-grades",
    keyword: "bouldering grades",
    keywords: ["bouldering grades", "v scale", "font grades", "climbing grades", "bouldering grade chart"],
    date: DATE2,
    title: "Bouldering Grades Explained: V-Scale vs Font Conversion",
    description: "Bouldering grades explained: how the V-scale and Fontainebleau scale work, a V to Font conversion chart, and why grades differ between gyms and crags.",
    h1: "Bouldering grades explained: V-scale, Font and how to convert",
    lede: "Bouldering grades tell you how hard a problem is, but two systems dominate and they look nothing alike: V4 in one gym, 6B+ in the next. Here is how each scale works, how to convert between them, and why the same grade can feel so different.",
    sections: [
      {
        h2: "How bouldering grades work",
        body: [
          "A boulder problem is a short climb, usually a few metres high, protected by crash pads rather than a rope. Its grade is a consensus: the first person to climb it suggests one, and repeat ascents confirm or change it. Grades rate physical difficulty only. Unlike some route grades, they do not include danger, such as a bad landing.",
          "Two scales cover most of the world: the V-scale in North America and the Fontainebleau or “Font” scale in Europe and much of Asia.",
        ],
      },
      {
        h2: "The V-scale",
        body: [
          "The V-scale was created by John “Vermin” Sherman at Hueco Tanks in Texas, in the early 1990s. It is open-ended: it starts at V0 (with VB or V0− for beginner problems) and goes up one number at a time. The hardest boulders climbed so far are graded V17. Gyms often add “+” and “−”, or use ranges such as V3–V5 on colour-coded circuits.",
        ],
      },
      {
        h2: "The Font scale",
        body: [
          "The Font scale comes from the sandstone forest of Fontainebleau, south of Paris, one of the oldest bouldering areas in the world. It combines a number, a letter and an optional plus: 6A, 6A+, 6B, 6B+, 6C, 6C+, 7A and so on, up to 9A. Below 6A, grades are usually just numbers, such as 4 or 5+.",
          "Font boulder grades use capital letters (7A), while French sport route grades use lower case (7a). They are different scales, and a 7A boulder is much harder than a 7a route.",
        ],
      },
      {
        h2: "V-scale to Font: bouldering grades conversion chart",
        body: [
          "Conversions are approximate, and different charts disagree by a step or so, but this is the common mapping:",
          {
            ul: [
              "<strong>V0</strong> ≈ 4 · <strong>V1</strong> ≈ 5 · <strong>V2</strong> ≈ 5+",
              "<strong>V3</strong> ≈ 6A–6A+ · <strong>V4</strong> ≈ 6B–6B+ · <strong>V5</strong> ≈ 6C–6C+",
              "<strong>V6</strong> ≈ 7A · <strong>V7</strong> ≈ 7A+ · <strong>V8</strong> ≈ 7B–7B+",
              "<strong>V9</strong> ≈ 7C · <strong>V10</strong> ≈ 7C+ · <strong>V11</strong> ≈ 8A",
              "<strong>V12</strong> ≈ 8A+ · <strong>V13</strong> ≈ 8B · <strong>V14</strong> ≈ 8B+",
              "<strong>V15</strong> ≈ 8C · <strong>V16</strong> ≈ 8C+ · <strong>V17</strong> ≈ 9A",
            ],
          },
          "At the lower end, one V grade spans two Font grades, which is why the Font scale feels more precise for beginners and intermediates.",
        ],
      },
      {
        h2: "Why the same grade feels different",
        body: [
          {
            ul: [
              "<strong>Style:</strong> a 6C slab and a 6C overhang test completely different strengths.",
              "<strong>Height and reach:</strong> a long move can be easy for a tall climber and very hard for a short one, or the reverse on cramped problems.",
              "<strong>Conditions:</strong> friction on cold, dry rock is far better than on a humid summer day.",
              "<strong>Gym versus outdoors:</strong> gym grades are set by the gym and vary between gyms; outdoor grades are shaped by years of repeats.",
              "<strong>Local tradition:</strong> some areas are known for “sandbagged” grades that feel harder than the number.",
            ],
          },
        ],
      },
      {
        h2: "Other systems you may meet",
        body: [
          "Britain has its own B-grades for bouldering, though most British climbers now use Font. Japan uses Dankyu, borrowed from martial arts, where kyu grades count down towards 1-kyu and dan grades count up from 1-dan. Many gyms use their own colour circuits, which map loosely onto either scale.",
        ],
      },
      {
        h2: "Converting climbing grades with an app",
        body: [
          "If you travel or train in different gyms, a converter saves guessing. <a href=\"/apps/climbing-grades/\">Climbing Grades</a> converts between more than 20 systems for bouldering, sport and trad, including Font, the V-scale, British, Dankyu, French, YDS and UIAA. Move one slider and every scale moves with it; tap the info button to read the story of a scale, such as how Sherman created the V-scale at Hueco Tanks.",
          "It runs on iPhone, iPad and Apple Watch, is live in the App Store as Climbing Grades Converter, and is one of the apps App Collective is preparing to release as open source.",
        ],
      },
      {
        h2: "Grades and progress",
        body: [
          "Grades are useful for picking problems at the right level, but they are a rough guide, not a score. Track the style of problem as well as the number, repeat problems you have done to climb them better, and expect a plateau or two. Many climbers find they improve fastest when they stop chasing the next number and start trying problems that scare them a little.",
        ],
      },
    ],
    faq: [
      ["What is V4 in Font grades?", "Roughly 6B to 6B+."],
      ["What is the hardest bouldering grade?", "The hardest boulders climbed so far are graded V17, about 9A on the Font scale."],
      ["Is 7A the same as 7a?", "No. 7A is a Font boulder grade; 7a is a French sport route grade. A 7A boulder is much harder than a 7a route."],
      ["Why are gym grades different from outdoor grades?", "Each gym sets its own grades, while outdoor grades come from consensus over many repeats, so they vary."],
    ],
  },

  // ------------------------------------------------------------------ Pexture
  {
    app: "pexture",
    slug: "how-to-add-text-to-a-photo-on-iphone",
    keyword: "how to add text to a photo on iphone",
    keywords: ["how to add text to a photo on iphone", "how to add text to a picture on iphone", "text on photo", "add text to photo", "text on photo app"],
    date: DATE2,
    title: "How to Add Text to a Photo on iPhone (3 Easy Ways)",
    description: "How to add text to a photo on iPhone: Markup in the Photos app, a text on photo app with more fonts, and image-in-text effects, plus tips for readable type.",
    h1: "How to add text to a photo on iPhone: built-in and better ways",
    lede: "Learning how to add text to a photo on iPhone takes a minute: the Photos app can already do it. Making the text look good takes a little more. Here are three ways, from the built-in tool to image-in-text effects, and the typography tips that make the difference.",
    sections: [
      {
        h2: "Method 1: Add text with Markup on iPhone",
        body: [
          "Every iPhone can add text to a photo without installing anything:",
          {
            ol: [
              "Open the photo in <strong>Photos</strong> and tap <strong>Edit</strong>.",
              "Tap the <strong>Markup</strong> button (a pen tip).",
              "Tap <strong>+</strong> and choose <strong>Text</strong>. A text box appears.",
              "Double tap the box to type, then use the format controls to change the font, size and alignment, and the colour picker to change the colour.",
              "Drag the box where you want it and tap <strong>Done</strong>.",
            ],
          },
          "The edit is saved on the photo, but you can revert to the original later from the same Edit screen.",
        ],
      },
      {
        h2: "The limits of the built-in tool",
        body: [
          "Markup is made for quick notes, not design. It offers only a handful of fonts, no shadow or outline to lift text off a busy background, and no control over opacity or letter spacing. It is fine for an arrow and “we are here”; it is not enough for a quote card, an invitation or a story post that should look made.",
        ],
      },
      {
        h2: "Method 2: Use a text on photo app",
        body: [
          "A dedicated text on photo app gives you the controls Markup lacks. <a href=\"/apps/pexture/\">Pexture</a> is built for exactly this:",
          {
            ol: [
              "<strong>Pick a photo</strong> from your library.",
              "<strong>Write your text</strong>: a quote, a title, a date, a name.",
              "<strong>Style it</strong> with a wide choice of fonts and colours, add a shadow, and change the opacity.",
              "<strong>Choose the format</strong>, including story format for Instagram and similar apps.",
              "<strong>Save or share.</strong>",
            ],
          },
          "Pexture is a native iOS app, a paid download in the App Store since 2014, and one of the apps App Collective is preparing to release as open source.",
        ],
      },
      {
        h2: "Method 3: Put the photo inside the text",
        body: [
          "For a stronger look, flip the idea around: instead of text on top of the photo, let the photo show through the letters. Each letter becomes a window onto the picture, so a quote is literally made of the place or the person it is about. Heavy, condensed fonts work best, because thin letters do not show enough of the picture.",
          "Pexture does this too: a climbing photo set inside the words “The greatest glory in living lies not in never falling” is one of its examples. In a desktop editor, the same effect is a clipping mask with the text layer as the mask.",
        ],
      },
      {
        h2: "Tips for readable text on photos",
        body: [
          {
            ul: [
              "<strong>Find the quiet area.</strong> Put text over sky, a wall or a blurred background, not over faces or detail.",
              "<strong>Make contrast.</strong> Light text on dark areas, dark on light. A soft shadow rescues text on mixed backgrounds.",
              "<strong>Use one or two fonts.</strong> A bold display font for the main words and a simple one for the rest.",
              "<strong>Mind the edges.</strong> Leave a margin, and on stories keep text out of the top and bottom, where app buttons cover it.",
              "<strong>Fewer words.</strong> Text on a photo is read in a second. Cut until it fits.",
            ],
          },
        ],
      },
      {
        h2: "Sizes for posts and stories",
        body: [
          "Pick the format before you place the text, or it may be cropped later. A story is 9:16, usually 1080 × 1920 pixels. A portrait feed post is 4:5, 1080 × 1350. A square post is 1:1. If you will use the same image in several places, keep the important text in the middle, where every crop keeps it.",
        ],
      },
      {
        h2: "Ideas for text on photo",
        body: [
          "Quote cards from your own travel photos. Invitations with the date set over a photo of the venue. Titles for a photo series. Recipe cards. A name and date on a newborn photo. A “thank you” over a team photo. Small things, but text turns a photo into a message.",
        ],
      },
      {
        h2: "Accessibility when you share",
        body: [
          "Text inside an image cannot be read by screen readers. When you post it, repeat the words in the caption or in the alt text, so everyone gets the message, and so search engines can read it too.",
        ],
      },
    ],
    faq: [
      ["How do I add text to a photo on iPhone without an app?", "Open the photo in Photos, tap Edit, then Markup, then + and Text."],
      ["Can I change the font in iPhone Markup?", "Yes, but only between a few fonts. A text on photo app such as Pexture offers many more fonts and colours."],
      ["How do I put a photo inside text?", "Use an image-in-text tool, such as Pexture, or a clipping mask with a text layer in a desktop editor."],
      ["What size should a story image be?", "9:16, usually 1080 × 1920 pixels."],
    ],
  },

  // ------------------------------------------------------------------ Collage Collection
  {
    app: "collage-collection",
    slug: "how-to-make-a-collage-on-iphone",
    keyword: "how to make a collage on iphone",
    keywords: ["how to make a collage on iphone", "collage app", "photo collage", "how to make a photo collage", "collage maker"],
    date: DATE2,
    title: "How to Make a Collage on iPhone: Free and Built-In Ways",
    description: "How to make a collage on iPhone: the built-in Shortcuts trick, a free collage app with templates and frames, and design tips for collages that look good.",
    h1: "How to make a collage on iPhone, from a quick grid to a themed card",
    lede: "The Photos app has no collage button, so learning how to make a collage on iPhone means using a shortcut or an app. Here are both, plus how to pick photos and lay them out so the collage looks designed rather than dumped.",
    sections: [
      {
        h2: "Is there a collage maker built into iPhone?",
        body: [
          "Not as such. Photos can make Memories, which are slideshows, but not a still collage. There is, however, a built-in tool that can stitch photos into a grid: the Shortcuts app. It is free, already on your phone, and takes two minutes to set up once.",
        ],
      },
      {
        h2: "Method 1: Make a photo grid with Shortcuts on iPhone",
        body: [
          {
            ol: [
              "Open <strong>Shortcuts</strong> and tap <strong>+</strong> to create a new shortcut.",
              "Add the action <strong>Select Photos</strong> and turn on <strong>Select Multiple</strong>.",
              "Add <strong>Combine Images</strong> and set the mode to <strong>In a Grid</strong>. You can also set spacing between images.",
              "Add <strong>Save to Photo Album</strong>.",
              "Name the shortcut “Collage” and run it: pick your photos, and the grid lands in your library.",
            ],
          },
          "It is quick and private, but basic: no frames, no text, and the layout is decided by the number of photos.",
        ],
      },
      {
        h2: "Method 2: Use a collage app with templates",
        body: [
          "A collage app adds what Shortcuts cannot: layouts, frames, backgrounds, effects and text. <a href=\"/apps/collage-collection/\">Collage Collection</a> is a free collage app for iPhone, listed in the App Store as “Frames by Collage Collection”. The flow:",
          {
            ol: [
              "<strong>Choose a template.</strong> More than 60 original templates are grouped in themed categories, such as love, Christmas and Halloween.",
              "<strong>Add your photos</strong> to the frames, or pin them freely to a board.",
              "<strong>Apply filters and effects</strong> so the photos match each other.",
              "<strong>Write a message</strong> with a font and colour from a large library.",
              "<strong>Save or share.</strong>",
            ],
          },
          "Collage Collection was first released in 2013, was last updated in 2026, and is one of the apps App Collective is preparing to release as open source.",
        ],
      },
      {
        h2: "How to choose photos for a collage",
        body: [
          {
            ul: [
              "<strong>Pick one hero photo</strong> and give it the biggest frame. The rest support it.",
              "<strong>Mix distances:</strong> a wide shot, a medium shot and a close-up of a detail tell a story better than five similar shots.",
              "<strong>Match the light.</strong> Photos from the same time of day look like they belong together. A shared filter helps when they do not.",
              "<strong>Fewer is better.</strong> Four to six photos read well on a phone; twenty become a texture.",
            ],
          },
        ],
      },
      {
        h2: "Layout tips that make a collage look designed",
        body: [
          "Keep even spacing between photos; uneven gaps look like mistakes. Align edges where you can. Leave one calm area for text, and do not put text over faces. If the photos are busy, choose a plain frame; if they are simple, a patterned frame or themed template adds life. And check the collage at the size people will see it, which is usually a phone screen in a feed.",
        ],
      },
      {
        h2: "Collage ideas by occasion",
        body: [
          {
            ul: [
              "<strong>Holidays:</strong> a Christmas or New Year card from the year’s best photos.",
              "<strong>Birthdays:</strong> one photo for each year of a child’s life.",
              "<strong>Valentine’s Day and anniversaries:</strong> a heart-shaped frame around photos of the two of you.",
              "<strong>Trips:</strong> the view, the food, the people, the ticket.",
              "<strong>Halloween:</strong> costumes, in a suitably spooky template.",
              "<strong>Memory boards:</strong> photos pinned to a virtual corkboard with a handwritten-style note.",
            ],
          },
        ],
      },
      {
        h2: "Sharing and printing your collage",
        body: [
          "For stories, make the collage 9:16; for a feed post, 4:5 or square. For printing, start from the highest-resolution photos you have, since each photo in a collage is printed small and low-resolution images show it. A collage printed at 13 × 18 cm or larger makes a good card or a framed gift.",
        ],
      },
      {
        h2: "Common collage mistakes to avoid",
        body: [
          {
            ul: [
              "<strong>Too many photos.</strong> Every extra photo makes the others smaller. Cut the near-duplicates.",
              "<strong>Faces cut by frames.</strong> Check every frame after placing photos, especially round and heart-shaped ones.",
              "<strong>Clashing filters.</strong> Use one filter for all photos, or none.",
              "<strong>Text on top of detail.</strong> Put words on a plain area of the template, with enough contrast to read at phone size.",
              "<strong>A low-resolution export.</strong> Save at the highest quality the app offers if you might print it later.",
            ],
          },
        ],
      },
      {
        h2: "Shortcut or app: which to use?",
        body: [
          "Use the Shortcuts grid when you want a fast, plain side-by-side, such as a before-and-after. Use a collage app when the result is a gift, a card or a post you care about, and you want frames, themes and words.",
        ],
      },
    ],
    faq: [
      ["Can I make a collage on iPhone without an app?", "Yes. Build a shortcut with Select Photos, Combine Images (In a Grid) and Save to Photo Album."],
      ["What is a good free collage app for iPhone?", "Collage Collection is free and has more than 60 themed templates, frames, filters and text."],
      ["How many photos should a collage have?", "Four to six reads well on a phone. Give one photo the largest frame."],
      ["What size should a collage be for Instagram stories?", "9:16, usually 1080 × 1920 pixels."],
    ],
  },

  // ------------------------------------------------------------------ Color Rise
  {
    app: "color-rise",
    slug: "photo-to-coloring-page",
    keyword: "photo to coloring page",
    keywords: ["photo to coloring page", "turn photo into coloring page", "coloring pages from photos", "make your own coloring page", "coloring app"],
    date: DATE2,
    title: "Photo to Coloring Page: Turn Your Pictures Into Line Art",
    description: "How to go from photo to coloring page: which photos work, how edge filters and apps do it, how to print the page, and how to color it on your iPhone.",
    h1: "Photo to coloring page: turn your own pictures into line art",
    lede: "Going from photo to coloring page takes seconds with the right tool, and the result is a page that means something: your dog, your house, your favourite beach. Here is how it works, which photos to use, and how to print or paint the result.",
    sections: [
      {
        h2: "How a photo becomes a coloring page",
        body: [
          "A coloring page is mostly lines and white space. To get there from a photo, software finds the edges, the places where brightness changes sharply, and draws them as dark lines. Everything else is turned white. Most tools then let you set a strength: low keeps only the strongest outlines, high adds texture and detail.",
          "The result is not a hand-drawn illustration. It is a tracing of the photo, which is exactly why it looks like your subject and not a generic cartoon.",
        ],
      },
      {
        h2: "Which photos make good coloring pages",
        body: [
          {
            ul: [
              "<strong>One clear subject</strong> against a simple background.",
              "<strong>Good, even light.</strong> Harsh shadows become big black areas with nothing to colour.",
              "<strong>Sharp focus.</strong> Blur gives soft, broken lines.",
              "<strong>Not too much texture.</strong> Grass, gravel and leaves become noise. Crop them out or lower the filter strength.",
              "<strong>Close-ups</strong> of pets, faces and buildings work best.",
            ],
          },
        ],
      },
      {
        h2: "Method 1: A coloring app on iPhone",
        body: [
          "<a href=\"/apps/color-rise/\">Color Rise</a> is a coloring app for iPhone that does the whole thing in one place, from photo to finished painting:",
          {
            ol: [
              "<strong>Choose a photo</strong> from your albums.",
              "<strong>Pick one of four filters</strong>, such as thin lines or outline, and set its strength until the lines look right.",
              "<strong>Paint</strong> with 8 brushes, a large palette and a paint-bucket fill, adjusting brush size and opacity.",
              "<strong>Save</strong> your work in My Paintings and share it.",
            ],
          },
          "Color Rise is free, has been live in the App Store since 2017, and is one of the apps App Collective is preparing to release as open source.",
        ],
      },
      {
        h2: "Method 2: Make a coloring page on a computer",
        body: [
          "Desktop editors can do the same with a few steps. In Photoshop, convert the photo to black and white, run <strong>Filter › Stylize › Find Edges</strong>, then use <strong>Image › Adjustments › Threshold</strong> to turn grey lines into clean black ones. In GIMP, the <strong>Filters › Edge-Detect</strong> menu gives similar results, followed by a threshold. Clean up stray marks with a white brush.",
        ],
      },
      {
        h2: "How to print a coloring page",
        body: [
          "Print on plain matte paper, or thicker paper for markers and watercolour. Use the printer’s greyscale mode so lines come out pure black. If lines look faint, raise the filter strength or the threshold before printing, not after. A4 or US Letter suits most pages; for small children, choose bold outlines and big areas.",
        ],
      },
      {
        h2: "Why colouring feels calming",
        body: [
          "Colouring gives the hands something repetitive to do and the mind a small, clear goal. A 2005 study by Nancy Curry and Tim Kasser found that colouring complex patterns lowered anxiety more than free drawing. It is not therapy, but many people find it a good way to switch off a screen-busy mind, which is why “coloring therapy” has become a phrase of its own.",
        ],
      },
      {
        h2: "Ideas for your own coloring pages",
        body: [
          {
            ul: [
              "<strong>Pets</strong>, especially close-up portraits.",
              "<strong>Your home</strong> or a holiday house, for a family colouring session.",
              "<strong>Children’s favourite things</strong>: their bike, their toy, their grandparents.",
              "<strong>Travel photos</strong>, so the colouring brings the trip back.",
              "<strong>Gifts:</strong> a coloured-in portrait of someone, made by a child, is hard to beat.",
            ],
          },
        ],
      },
      {
        h2: "Colouring on paper or on screen?",
        body: [
          "Both have their place. Paper is tactile and screen-free, which is much of the point for many people, and a printed page is easy to share with children at the table. Colouring on a phone or tablet needs no printer, never runs out of colours, and has an undo button: a paint-bucket fill can cover a large area in one tap, and a wrong colour costs nothing. Many people do both: they make the page in an app, try out a colour scheme on screen, then print it and colour it by hand.",
        ],
      },
      {
        h2: "A note on rights",
        body: [
          "Use your own photos, or photos of people who are happy to be coloured in. Photos found online are usually protected by copyright, so turning them into pages to share or sell is not allowed without permission.",
        ],
      },
    ],
    faq: [
      ["How do I turn a photo into a coloring page?", "Use a coloring app such as Color Rise, or an edge filter plus a threshold in a desktop editor."],
      ["Which photos work best?", "Sharp photos with one clear subject, even light and a simple background."],
      ["Can I color the page on my phone?", "Yes. Color Rise has 8 brushes, a large palette and a paint-bucket fill."],
      ["Is coloring good for stress?", "Many people find it calming, and a 2005 study found colouring patterns lowered anxiety more than free drawing."],
    ],
  },

  // ------------------------------------------------------------------ SLog
  {
    app: "slog",
    slug: "how-often-do-couples-have-sex",
    keyword: "how often do couples have sex",
    keywords: ["how often do couples have sex", "sex tracking app", "intimacy tracker", "sexual wellness app", "intimacy app for couples"],
    date: DATE2,
    title: "How Often Do Couples Have Sex? What Research Shows",
    description: "How often do couples have sex? Survey data, how frequency changes with age and relationship length, and why once a week matters more than the number.",
    h1: "How often do couples have sex? What the research actually says",
    lede: "How often do couples have sex? It is one of the most searched questions about relationships, usually asked by people wondering whether they are normal. The research gives an average, but it also shows why the average is the least useful part of the answer.",
    sections: [
      {
        h2: "How often do couples have sex on average?",
        body: [
          "The best long-running data for the United States comes from the General Social Survey. Analysing it, psychologists Jean Twenge, Ryne Sherman and Brooke Wells found that American adults had sex about 54 times a year in the early 2010s: roughly once a week. That was about nine times a year fewer than in the late 1990s.",
          "Averages hide a wide spread. Some couples are intimate several times a week, many a few times a month, and a meaningful share far less often. All of these can be healthy relationships.",
        ],
      },
      {
        h2: "How age and relationship length change it",
        body: [
          "Frequency tends to fall with age, on average by a few times a year per decade in adulthood, though many people stay sexually active into old age. It also tends to be highest early in a relationship, settling later as the novelty fades and life fills up with work, children and fatigue. In the same survey data, the decline in recent decades was larger among married people than among singles.",
          "None of this is a rule. Health, stress, medication, new parenthood and plain tiredness often matter more than age.",
        ],
      },
      {
        h2: "The once-a-week finding",
        body: [
          "In 2016, Amy Muise, Ulrich Schimmack and Emily Impett looked at more than 30,000 people across several studies. Wellbeing rose with sexual frequency up to about once a week, and then levelled off: couples who had sex more often than that were not happier on average. The authors suggested that couples do not need to aim for ever more; keeping a regular connection seems to be what counts.",
        ],
      },
      {
        h2: "Why the number matters less than the match",
        body: [
          "Research on couples points again and again to the same thing: satisfaction depends less on frequency than on whether partners want roughly the same thing, and whether they can talk about it. A couple that is intimate twice a month and both happy with it is doing better than a couple that is intimate twice a week while one of them feels pressured. Differences in desire are normal; silence about them is what causes trouble.",
        ],
      },
      {
        h2: "What tracking can and cannot tell you",
        body: [
          "Many people track sleep, exercise and cycles. Some also track intimacy, out of curiosity or to notice patterns: does it drop during busy months, after a move, after a baby? A log can turn a vague feeling (“we never have time any more”) into something concrete to talk about.",
          "What tracking cannot do is tell you what is right for you. Use the numbers as a conversation starter, not a target, and never as a score to hold over a partner.",
        ],
      },
      {
        h2: "A sex tracking app: SLog",
        body: [
          "<a href=\"/apps/slog/\">SLog</a> is a sex tracking app for iPhone. During a session it uses the phone’s gyroscope, together with sound level, to chart movement and intensity, and afterwards shows the duration and a graph. Over time it builds statistics such as number of sessions, average and longest time, and top lists.",
          "SLog is a paid app, live in the App Store since 2014. Because it handles intimate personal data, App Collective will review how that data is stored before its source code is released in the open.",
        ],
      },
      {
        h2: "How to talk about it",
        body: [
          {
            ul: [
              "<strong>Pick a calm moment</strong>, not right after a rejection or in bed.",
              "<strong>Talk about wants, not faults:</strong> “I miss being close to you” lands better than “we never…”.",
              "<strong>Be curious</strong> about what gets in the way for your partner: stress, tiredness, pain, body image.",
              "<strong>Widen the menu.</strong> Closeness is not only sex. Touch, time together and affection count too.",
            ],
          },
        ],
      },
      {
        h2: "When to get help",
        body: [
          "If a change in desire or ability is sudden, painful or worrying, talk to a doctor: hormones, medication and health conditions are common causes, and many are treatable. If the problem is the conversation itself, a couples therapist or a certified sex therapist can help both partners be heard. Asking for help is common, and it works.",
        ],
      },
    ],
    faq: [
      ["How often do couples have sex on average?", "About once a week. US survey data from the early 2010s puts the average for adults at about 54 times a year."],
      ["Is it normal to have sex less than once a week?", "Yes. Many healthy couples are intimate less often. What matters most is whether both partners are content."],
      ["Does more sex make couples happier?", "Research found wellbeing rises with frequency up to about once a week, then levels off."],
      ["What is a sex tracking app?", "An app that logs intimate sessions and shows patterns over time. SLog uses the iPhone's motion sensor to chart sessions."],
    ],
  },
];
