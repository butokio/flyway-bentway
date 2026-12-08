/* =============================================================================
   FLYWAY: CONTENT FILE
   -----------------------------------------------------------------------------
   Everything you can read on the site lives in this one file, so the community
   manager can change words, walks, groups, stops, posts and sightings without
   touching any code.

   HOW TO EDIT
   - Change only the text between the quote marks "like this".
   - Keep the commas, quotes, [ ] brackets and { } braces exactly where they are.
     (A missing comma or quote will stop the site from loading. If that happens,
     undo your last change.)
   - Entries marked   sample: true   are made-up placeholders. Delete that line
     (and fix the text) once an entry is real.
   - Dates we do not have yet are written as "[DATE]". Replace them when known.
   - To add a walk, group or sighting: copy a whole { ... }, block, paste it
     right after another one, and change the words.
   - The site never plays bird calls and never shows a location for owls or
     nests. Please keep it that way.
   ============================================================================= */

window.FLYWAY = {

  /* ---------------------------------------------------------------------------
     CONFIG: the few switches that are not words
     --------------------------------------------------------------------------- */
  CONFIG: {
    // Where the "Before you go" answers are sent.
    // Paste the Google Form "formResponse" address here. It looks like:
    //   https://docs.google.com/forms/d/e/XXXXXXXX/formResponse
    // While this is empty, answers are only written to the browser console.
    googleFormUrl: "",

    // The Google Form question ids ("entry.123456789") for each answer.
    // Get them from the form's "Get pre-filled link" page. See README.md.
    googleFormFields: {
      q1: "",          // Did you notice a bird today?
      q2: "",          // Did you slow down while you were here?
      q3: "",          // Would you come back on a day with no event on?
      src: "",         // which QR sign the visitor came from
      timestamp: ""    // when the answers were sent
    },

    // Link to the stargazing half (Starway). Leave empty until it is live;
    // the menu then shows "Stargazing, coming soon".
    starwayUrl: "",

    // Largest photo, in megabytes, the upload box accepts.
    maxUploadMB: 20
  },

  DATA: {

    /* -------------------------------------------------------------------------
       COPY: page words, in the order they appear on the screen
       ------------------------------------------------------------------------- */
    copy: {
      siteName: "Flyway",
      wordmark: "The Bentway",
      homeTitle: "Flyway: birding at The Bentway",
      skipLink: "Skip to content",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      menuHeading: "Menu",

      // The menu. "href" is where each item goes.
      menu: [
        { label: "Birding home",      href: "#/" },
        { label: "Gallery",           href: "#/gallery" },
        { label: "Outings and groups", href: "#/walks" },
        { label: "This season",       href: "#/season" },
        { label: "Site guide",        href: "#/guide" },
        { label: "Before you go",     href: "#/exit" }
      ],
      stargazingLabel: "Stargazing",
      stargazingSoon: "coming soon",

      // ---- Home: section 01 ----
      upload: {
        sectionName: "Upload a find",
        boxDesktop: "Add files",
        boxPhone: "Take a photo",
        boxChange: "Change photo",
        caption: "JPG or PNG · up to 20 MB",
        headline: "Upload your photos here",
        lineA: "Spotted a bird at The Bentway?",
        lineB: "Share your find with the flock.",
        whatLabel: "What did you see?",
        whatOptional: "(optional)",
        whatHint: "For example: a small brown bird by the benches",
        spotsLabel: "Where, roughly?",
        privacy: "We remove location data from your photo. Nests and owls are never shown with a place.",
        post: "Post sighting",
        needPhoto: "Add a photo first, then post your sighting.",
        badType: "Please choose a JPG or PNG photo.",
        tooBig: "That photo is over 20 MB. Please choose a smaller one.",
        previewAlt: "Preview of the photo you chose",
        thanks: "Thanks for looking up. A volunteer checks each photo before it appears in the gallery, usually within a day.",
        prototypeNote: "This is a prototype: your photo stays on your device and nothing is uploaded.",
        another: "Share another find",
        joinLink: "Join the community"
      },

      // ---- Home: section 02 ----
      watchers: {
        sectionName: "View gallery",
        title: "The Bentway Bird Watchers",
        link: "View gallery",
        line: "A little field guide, made by all of us."
      },

      // ---- Home: section 03 ----
      community: {
        sectionName: "Join the community",
        title: "Join the community",
        outingsTitle: "Upcoming outings",
        locationLabel: "Location",
        location: "The Bentway, Toronto",
        outingsLink: "Find your next bird walk",
        chatTitle: "Chat room",
        join: "Join the conversation",
        formFirst: "First name",
        formInitial: "Last initial",
        formMessage: "Message",
        formSend: "Send",
        formCancel: "Cancel",
        formHint: "Posts show your first name and last initial only. A volunteer checks every post.",
        formError: "Please add your first name, one letter for your last initial, and a message.",
        thanks: "Thanks! Posts appear once a volunteer has checked them."
      },

      // ---- Gallery page ----
      gallery: {
        title: "Gallery",
        intro: "Sample photos stand in here until the community adds its own. Each one is credited to the person who took it.",
        spotLabel: "Spot",
        creditLabel: "Photo",
        licenseText: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        changes: "Cropped and resized for this site."
      },

      // ---- Outings and groups page ----
      walks: {
        title: "Outings and groups",
        walksHeading: "Upcoming outings",
        save: "Save my spot",
        saved: "Saved (sample)",
        groupsHeading: "Local groups",
        groupsIntro: "These clubs run their own outings and forums.",
        linkTbd: "Link to come",
        visit: "Visit website",
        newTab: "(opens in a new tab)"
      },

      // ---- This season page ----
      season: {
        title: "This season",
        stripHeading: "Birds by month",
        stripNote: "The month we are in is outlined.",
        thisMonth: "This month",
        peak: "peak",
        lookHeading: "Look for these now",
        linksHeading: "Learn more",
        seasonNames: { winter: "Winter", spring: "Spring", summer: "Summer", fall: "Fall" }
      },

      // ---- Site guide page ----
      guide: {
        title: "Site guide",
        intro: "A simple map of the space. Tap a number to see what to look for.",
        mapLabel: "Illustrated map of The Bentway with four numbered stops",
        mapNote: "Illustration, not to scale.",
        legendDeck: "The deck above you",
        legendBents: "Columns (“bents”), each about 49 ft tall",
        legendTrail: "Skate trail",
        legendCommon: "Garrison Common",
        legendBeds: "Planting beds",
        pickStop: "Tap a numbered stop on the map.",
        leaving: "Leaving? Three quick questions"
      },

      // ---- Before you go page ----
      exit: {
        title: "Before you go",
        intro: "Three quick questions. They help us see whether this works.",
        send: "Send answers",
        noAnswer: "Pick at least one answer first.",
        thanks: "Thanks for looking up. Your answers are in.",
        thanksNext: "Want to come back with company? See upcoming outings",
        outingsHref: "#/walks"
      }
    },

    /* -------------------------------------------------------------------------
       SPOTS: the "Where, roughly?" choices. Never add a precise location.
       ------------------------------------------------------------------------- */
    spots: ["Strachan Gate", "Under the deck", "Garrison Common", "Planting beds"],

    /* -------------------------------------------------------------------------
       SIGHTINGS: the photos in the gallery (the home page shows the first nine)
       - photo:   file inside images/gallery/
       - alt:     what a person who cannot see the photo needs to know
       - spot:    one of the SPOTS above (never for owls or nests)
       - credit:  who took the photo, shown next to it. Must never be empty.
       - creditUrl: where the photo came from
       - focus:   which part of the photo stays visible in square crops
                  ("x% y%", for example "50% 40%")
       ------------------------------------------------------------------------- */
    sightings: [
      {
        id: "american-robin",
        species: "American Robin",
        spot: "Planting beds",
        photo: "images/gallery/american-robin.jpg",
        width: 800, height: 600,
        alt: "An American Robin with an orange breast perched on a green yew branch.",
        credit: "Rhododendrites",
        creditUrl: "https://commons.wikimedia.org/wiki/File:American_robin_(71307).jpg",
        focus: "52% 50%",
        sample: true
      },
      {
        id: "european-starling",
        species: "European Starling",
        spot: "Garrison Common",
        photo: "images/gallery/european-starling.jpg",
        width: 748, height: 600,
        alt: "A glossy dark European Starling with a yellow beak on a bare branch against blue sky.",
        credit: "Rhododendrites",
        creditUrl: "https://commons.wikimedia.org/wiki/File:European_starling_in_CP_(33849).jpg",
        focus: "55% 40%",
        sample: true
      },
      {
        id: "red-winged-blackbird",
        species: "Red-winged Blackbird",
        spot: "Strachan Gate",
        photo: "images/gallery/red-winged-blackbird.jpg",
        width: 900, height: 600,
        alt: "A black Red-winged Blackbird showing a red and yellow shoulder patch, perched on a weathered rail.",
        credit: "Paul Danese",
        creditUrl: "https://commons.wikimedia.org/wiki/File:20260424_red_winged_blackbird_ford_lake_PD07309.jpg",
        focus: "60% 45%",
        sample: true
      },
      {
        id: "rock-pigeon",
        species: "Rock Pigeon",
        spot: "Under the deck",
        photo: "images/gallery/rock-pigeon.jpg",
        width: 899, height: 600,
        alt: "A grey Rock Pigeon with green and purple neck feathers perched on a branch.",
        credit: "Satdeep Gill",
        creditUrl: "https://commons.wikimedia.org/wiki/File:Common_pigeon_at_Waterlow_Park,_London_01.jpg",
        focus: "35% 50%",
        sample: true
      },
      {
        id: "dark-eyed-junco",
        species: "Dark-eyed Junco",
        spot: "Planting beds",
        photo: "images/gallery/dark-eyed-junco.jpg",
        width: 900, height: 600,
        alt: "A slate-grey Dark-eyed Junco with a pale belly perched on a thin branch.",
        credit: "Paul Danese",
        creditUrl: "https://commons.wikimedia.org/wiki/File:20261115_dark_eyed_junco_cedar_hill_cemetery_PD08308.jpg",
        focus: "55% 50%",
        sample: true
      },
      {
        id: "yellow-warbler",
        species: "Yellow Warbler",
        spot: "Strachan Gate",
        photo: "images/gallery/yellow-warbler.jpg",
        width: 900, height: 600,
        alt: "A bright yellow Yellow Warbler singing with its beak open, perched on a twisted vine.",
        credit: "Paul Danese",
        creditUrl: "https://commons.wikimedia.org/wiki/File:20240504_20240504_yellow_warbler_pleasant_valley_PD203164.jpg",
        focus: "40% 45%",
        sample: true
      },
      {
        id: "brown-creeper",
        species: "Brown Creeper",
        spot: "Under the deck",
        photo: "images/gallery/brown-creeper.jpg",
        width: 600, height: 748,
        alt: "A small streaky-brown Brown Creeper clinging to the rough bark of a tree trunk.",
        credit: "Rhododendrites",
        creditUrl: "https://commons.wikimedia.org/wiki/File:Brown_creeper_(14411).jpg",
        focus: "60% 40%",
        sample: true
      },
      {
        id: "song-sparrow",
        species: "Song Sparrow",
        spot: "Planting beds",
        photo: "images/gallery/song-sparrow.jpg",
        width: 900, height: 600,
        alt: "A streaky brown Song Sparrow perched among green leaves.",
        credit: "Paul Danese",
        creditUrl: "https://commons.wikimedia.org/wiki/File:20241009_song_sparrow_point_meadows_PD208089.jpg",
        focus: "55% 50%",
        sample: true
      },
      {
        id: "black-capped-chickadee",
        species: "Black-capped Chickadee",
        spot: "Garrison Common",
        photo: "images/gallery/black-capped-chickadee.jpg",
        width: 600, height: 600,
        alt: "A Black-capped Chickadee with a black cap and bib and white cheeks, clinging to a thin twig.",
        credit: "Paul Danese",
        creditUrl: "https://commons.wikimedia.org/wiki/File:20240316_black_capped_chickadee_casa_PD204431.jpg",
        focus: "50% 50%",
        sample: true
      }
    ],

    /* -------------------------------------------------------------------------
       POSTS: the chat room on the home page
       Names are a first name and one initial. Replies go in "replies".
       Every real post must be checked by a volunteer before it is added here.
       ------------------------------------------------------------------------- */
    posts: [
      {
        id: "post-1",
        name: "John A.",
        text: "Spotted a robin by the trail!",
        replies: [
          { name: "Sara B.", text: "I saw it too! Thanks for sharing." }
        ],
        sample: true
      }
    ],

    /* -------------------------------------------------------------------------
       WALKS: outings (date is "[DATE]" until we have one)
       ------------------------------------------------------------------------- */
    walks: [
      {
        id: "waterfowl",
        title: "Winter waterfowl walk",
        host: "with Toronto Ornithological Club",
        date: "[DATE]",
        time: "9 am",
        detail: "Meet at Strachan Gate. Binoculars to borrow.",
        sample: true
      },
      {
        id: "starling-watch",
        title: "Starling watch",
        host: "",
        date: "[DATE]",
        time: "Dusk",
        detail: "Garrison Common. About 30 minutes.",
        sample: true
      },
      {
        id: "slow-walk",
        title: "Slow walk with bench stops",
        host: "with OFO and TOC",
        date: "[DATE]",
        time: "10 am",
        detail: "An accessible pace, with stops to sit.",
        sample: true
      }
    ],

    /* -------------------------------------------------------------------------
       GROUPS: local birding groups. Leave "url" empty ("") if the link is not
       known yet; the page then shows "Link to come".
       ------------------------------------------------------------------------- */
    groups: [
      { name: "Toronto Ornithological Club", url: "https://torontobirding.ca/" },
      { name: "Toronto Field Naturalists", url: "" },
      { name: "Feminist Bird Club, Toronto chapter", url: "https://www.eventbrite.pt/o/feminist-bird-club-toronto-chapter-74772014743" },
      { name: "Toronto Bird Celebration", url: "" }
    ],

    /* -------------------------------------------------------------------------
       SEASON: the 12-month strip, "look for these now", and helpful links
       - months run 1 (January) to 12 (December)
       - "peak" marks the busiest month in a row
       ------------------------------------------------------------------------- */
    season: {
      monthLetters: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
      monthNames: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      rows: [
        {
          id: "spring",
          label: "Spring migration",
          range: "March to May",
          months: [3, 4, 5],
          peakMonth: 5,
          note: "Busiest in the first three weeks of May.",
          pattern: "solid"
        },
        {
          id: "fall",
          label: "Fall migration",
          range: "August to November",
          months: [8, 9, 10, 11],
          peakMonth: 0,
          note: "",
          pattern: "hatch"
        },
        {
          id: "ducks",
          label: "Ducks on the lake",
          range: "December to February",
          months: [12, 1, 2],
          peakMonth: 0,
          note: "",
          pattern: "dots"
        }
      ],

      // Which season each month belongs to (used to pick the list below).
      seasonOfMonth: ["winter", "winter", "spring", "spring", "spring", "summer", "summer", "summer", "fall", "fall", "fall", "winter"],

      // "Look for these now". Winter is complete; the other seasons are
      // starter notes for the Toronto Ornithological Club to correct.
      lookForNow: {
        winter: [
          { name: "European Starling", text: "Big flocks over Garrison Common in the late afternoon." },
          { name: "Rock Pigeon", text: "Under the deck all year." },
          { name: "Ducks on the lake", text: "Join a winter waterfowl walk." }
        ],
        spring: [
          { name: "Migrating songbirds", text: "Spring migration runs March to May, busiest in the first three weeks of May." },
          { name: "Rock Pigeon", text: "Under the deck all year." }
        ],
        summer: [
          { name: "Rock Pigeon", text: "Under the deck all year." },
          { name: "More to come", text: "[TO COME] Summer notes from the Toronto Ornithological Club." }
        ],
        fall: [
          { name: "Migrating songbirds", text: "Fall migration runs August to November." },
          { name: "Rock Pigeon", text: "Under the deck all year." }
        ]
      },

      links: [
        { label: "Merlin", url: "https://merlin.allaboutbirds.org/", text: "A free app that helps you name the bird you are looking at." },
        { label: "eBird", url: "https://ebird.org/", text: "Keep a list of what you see and read recent sightings nearby." },
        { label: "FLAP Canada", url: "https://flap.org/", text: "Helps birds avoid collisions with windows and buildings." }
      ]
    },

    /* -------------------------------------------------------------------------
       STOPS: the four numbered stops on the site guide map
       - x and y place the number on the map, as a percentage from the
         top-left corner of the map picture.
       ------------------------------------------------------------------------- */
    stops: [
      {
        n: 1,
        name: "Strachan Gate",
        text: "Start here. Walks meet at the QR sign and the amphitheatre steps.",
        x: 8, y: 56
      },
      {
        n: 2,
        name: "Planting beds and seats",
        text: "Native plants hold the seeds and insects that birds eat.",
        x: 21, y: 73
      },
      {
        n: 3,
        name: "Garrison Common",
        text: "Open sky. Starlings gather here in the late afternoon.",
        x: 68, y: 70
      },
      {
        n: 4,
        name: "Under the deck",
        text: "Pigeons often roost under decks like this one. Look up between the columns.",
        x: 60, y: 23
      }
    ],

    /* -------------------------------------------------------------------------
       EXIT QUESTIONS: wording is fixed for the pilot. Please do not change.
       ------------------------------------------------------------------------- */
    exitQuestions: [
      { id: "q1", text: "Did you notice a bird today?", options: ["Yes", "Not really"] },
      { id: "q2", text: "Did you slow down while you were here?", options: ["Yes", "A bit", "No"] },
      { id: "q3", text: "Would you come back on a day with no event on?", options: ["Yes", "Maybe", "No"] }
    ]
  }
};
