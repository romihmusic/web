/* ============================================================
   ROMIH SITE CONTENT
   ============================================================
   This is the ONLY file you should need to edit for day-to-day
   updates — new shows, new photos, new links, upcoming dates.
   You never need to touch index.html, styles.css, or script.js.

   After you save changes here (and upload any new photos to the
   /images folder), commit + push to GitHub — your live site
   updates automatically within a minute or two.

   Rules to keep this file from breaking:
   - Every item needs a comma after it, EXCEPT the very last one
     in a list.
   - Always keep text inside quotes: "like this"
   - Keep every { has a matching }, every [ has a matching ]
   ============================================================ */


/* ---------- PERMANENT LINKS ----------
   These are the circular icons at the top (Instagram, SoundCloud,
   YouTube, Collective, Email). They never change based on the toggle.
   Just replace the "#" with your real links. The email one is
   already set to open a message to romihmusic@gmail.com. */
const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/romihmusic/",
  soundcloud: "https://soundcloud.com/romihmusic",
  youtube: "https://www.youtube.com/@Romihmusic",
  collective: "https://www.usbcheck.co/",
  email: "mailto:romihmusic@gmail.com",
};


/* ---------- HEADER PHOTO STRIP ----------
   The scrollable photos at the top of the page. Add/remove/reorder
   freely — just list the image file paths in the order you want
   them to appear.

   TO ADD A NEW HEADER PHOTO:
   1. Upload the photo file into the /images/hero folder (in GitHub,
      use "Add file" → "Upload files").
   2. Add its filename to this list below, e.g. "images/hero/hero-09.jpg" */
const HERO_PHOTOS = [
  "images/hero/hero-01.jpg",
  "images/hero/hero-02.jpg",
  "images/hero/hero-03.jpg",
  "images/hero/hero-04.jpg",
  "images/hero/hero-05.jpg",
  "images/hero/hero-06.jpg",
  "images/hero/hero-07.jpg",
  "images/hero/hero-08.jpg",
];


/* ---------- SHOW ARCHIVE ----------
   Filtered by the chain (⛓️) / bow (🎀) toggle. Each show is one
   entry below.

   TO ADD A NEW SHOW:
   1. In /images/shows, create a new folder for the show (any name,
      no spaces — e.g. "warehouse-night-aug-2026").
   2. Upload that show's photo(s) into the new folder.
   3. Copy one of the blocks below, paste it inside the [ ] as a
      new entry, and fill in:
        title   -> show name
        venue   -> venue name
        city    -> "City, State"
        mood    -> "chain" or "bow"
        photos  -> list of image paths in that show's folder
                   (first one is used as the cover photo)
        media   -> list of {label, url} links for this show
                   (SoundCloud, YouTube, etc. — add as many as you have,
                   or leave the list empty: media: [] ) */
const SHOWS = [
 {
  "date": "2026-11-07",
  "title": "Coven",
  "venue": "Sonder Listening Bar",
  "city": "Portland",
  "genres": [
   "Techno",
   "UKG",
   "Bassline",
   "House"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2026-11-06",
  "title": "Ely Oaks",
  "venue": "45 East",
  "city": "Portland",
  "genres": [
   "Techno",
   "Hard Dance",
   "Hyper Techno"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2026-10-31",
  "title": "Nightmare Factory",
  "venue": "Wonderlove (Courtyard)",
  "city": "Portland",
  "genres": [
   "Bass House",
   "Drum & Bass",
   "Garage"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2026-10-16",
  "title": "Galantis",
  "venue": "Realm",
  "city": "Portland",
  "genres": [
   "Tech House",
   "UK House"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2026-10-14",
  "title": "House Wednesday",
  "venue": "Nova",
  "city": "Portland",
  "genres": [
   "Tech House",
   "Bass House",
   "UKG",
   "Bassline"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2026-09-18",
  "title": "Summer of Wonder",
  "venue": "Wonderlove (Rooftop)",
  "city": "Portland",
  "genres": [
   "Bass House",
   "Tech House",
   "Bass"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2026-09-08",
  "title": "Chuesday (Soju & Chill)",
  "venue": "Wonderlove (Rooftop)",
  "city": "Portland",
  "genres": [
   "UKG",
   "Bassline"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2026-08-28",
  "title": "DOLLHOUSE",
  "venue": "Secret Grove",
  "city": "Portland",
  "genres": [
   "Balie Funk",
   "Jersey Club"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2026-08-23",
  "title": "Why Not Campout",
  "venue": "Mt. Hood, Trillium Lake",
  "city": "Portland",
  "genres": [
   "Techno",
   "Drum & Bass"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2026-08-15",
  "title": "Babsy (FLUX)",
  "venue": "Wonderlove (Courtyard)",
  "city": "Portland",
  "genres": [
   "House",
   "UKG"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2026-07-29",
  "title": "Tabor Dance",
  "venue": "Mt. Tabor Ampitheater",
  "city": "Portland",
  "genres": [
   "Balie Club",
   "UKG"
  ],
  "mood": "bow",
  "highlight": true,
  "photos": [
   "images/shows/tabor-dance/cover.jpg",
   "images/shows/tabor-dance/photo-1.jpg",
   "images/shows/tabor-dance/photo-2.jpg"
  ],
  "media": []
 },
 {
  "date": "2026-07-25",
  "title": "Sweet Girl's Club",
  "venue": "Brooklyn Carreta",
  "city": "Portland",
  "genres": [
   "Balie Club",
   "Jersey Club",
   "Hip Hop remixes"
  ],
  "mood": "bow",
  "highlight": true,
  "photos": [
   "images/shows/sweet-girls-club/cover.jpg",
   "images/shows/sweet-girls-club/photo-1.jpg"
  ],
  "media": []
 },
 {
  "date": "2026-07-11",
  "title": "Anime K-Rave",
  "venue": "Elevate",
  "city": "Portland",
  "genres": [
   "Kawaii House",
   "Anime music",
   "K-pop edm",
   "Hard Techno"
  ],
  "mood": "chain",
  "highlight": true,
  "photos": [
   "images/shows/anime-k-rave/cover.jpg",
   "images/shows/anime-k-rave/photo-1.jpg",
   "images/shows/anime-k-rave/photo-2.jpg"
  ],
  "media": []
 },
 {
  "date": "2026-07-03",
  "title": "Rave on a Plane",
  "venue": "Airplane Home",
  "city": "Hillsboro",
  "genres": [
   "Drum & Bass"
  ],
  "mood": "chain",
  "highlight": true,
  "photos": [
   "images/shows/rave-on-a-plane/cover.jpg",
   "images/shows/rave-on-a-plane/photo-1.jpg"
  ],
  "media": []
 },
 {
  "date": "2026-06-20",
  "title": "Cassian",
  "venue": "Realm",
  "city": "Portland",
  "genres": [
   "Melodic House"
  ],
  "mood": "bow",
  "highlight": true,
  "photos": [
   "images/shows/cassian-support/cover.jpg",
   "images/shows/cassian-support/photo-1.jpg",
   "images/shows/cassian-support/photo-2.jpg",
   "images/shows/cassian-support/photo-3.jpg",
   "images/shows/cassian-support/photo-4.jpg"
  ],
  "media": []
 },
 {
  "date": "2026-05-30",
  "title": "Sweeter Days Radio",
  "venue": "Better Days Cafe",
  "city": "Portland",
  "genres": [
   "Balie Funk",
   "Jersey Club"
  ],
  "mood": "bow",
  "highlight": true,
  "photos": [
   "images/shows/sweeter-days-radio/cover.jpg"
  ],
  "media": [
   {
    "label": "YouTube",
    "url": "https://youtu.be/9TY_Y5FzZR0?si=m6xnwDLsVXFcYtNY"
   }
  ]
 },
 {
  "date": "2026-05-29",
  "title": "Rave River (b2b KSMS)",
  "venue": "The Bad Space",
  "city": "Salem",
  "genres": [
   "Bass House",
   "Jersey Club"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2026-05-09",
  "title": "Taurus SZN",
  "venue": "Wonderlove (Courtyard)",
  "city": "Portland",
  "genres": [
   "Bass",
   "House",
   "Drum & Bass"
  ],
  "mood": "chain",
  "highlight": true,
  "photos": [
   "images/shows/taurus-party-birthday-set/cover.jpg",
   "images/shows/taurus-party-birthday-set/photo-1.jpg",
   "images/shows/taurus-party-birthday-set/photo-2.jpg",
   "images/shows/taurus-party-birthday-set/photo-3.jpg"
  ],
  "media": []
 },
 {
  "date": "2026-05-08",
  "title": "KSHMR",
  "venue": "45 East",
  "city": "Portland",
  "genres": [
   "Big Room House",
   "Tech House"
  ],
  "mood": "bow",
  "highlight": true,
  "photos": [
   "images/shows/kshmr-support/cover.jpg",
   "images/shows/kshmr-support/photo-1.jpg",
   "images/shows/kshmr-support/photo-2.jpg",
   "images/shows/kshmr-support/photo-3.jpg",
   "images/shows/kshmr-support/photo-4.jpg",
   "images/shows/kshmr-support/photo-5.jpg"
  ],
  "media": []
 },
 {
  "date": "2026-04-18",
  "title": "Bender 2",
  "venue": "Kelly's Olympian",
  "city": "Portland",
  "genres": [
   "Tech House",
   "Bass House"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2026-04-15",
  "title": "Flow Night",
  "venue": "Jaja PDX",
  "city": "Portland",
  "genres": [
   "UKG",
   "Garage"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2026-04-02",
  "title": "Bounce Thursday",
  "venue": "Que Dice",
  "city": "Portland",
  "genres": [
   "Balie Funk",
   "Jersey Club"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2026-03-18",
  "title": "House Wednesday",
  "venue": "Nova",
  "city": "Portland",
  "genres": [
   "Tech House",
   "Bass House"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2026-02-19",
  "title": "Garden Grooves",
  "venue": "Samewave Radio",
  "city": "Portland",
  "genres": [
   "Tech House",
   "Bass House"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2026-02-14",
  "title": "Joshwa, ero808 (Valentine's Day, b2b CHILLS)",
  "venue": "Realm",
  "city": "Portland",
  "genres": [
   "Tech House",
   "Bass House"
  ],
  "mood": "chain",
  "highlight": true,
  "photos": [
   "images/shows/joshwa-ero808-valentines-day/cover.jpg",
   "images/shows/joshwa-ero808-valentines-day/photo-1.jpg"
  ],
  "media": [
   {
    "label": "YouTube",
    "url": "https://youtu.be/QqFRMcjR6ug?si=d5yb_nunS6tbUbvG"
   }
  ]
 },
 {
  "date": "2026-02-11",
  "title": "House Wednesday",
  "venue": "Nova",
  "city": "Portland",
  "genres": [
   "Tech House",
   "Bass House"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2026-01-17",
  "title": "The Sponges (Phantasm)",
  "venue": "Realm",
  "city": "Portland",
  "genres": [
   "Tech House",
   "Stutter House"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2025-12-05",
  "title": "DJ Mandy",
  "venue": "45 East",
  "city": "Portland",
  "genres": [
   "House",
   "Tech House"
  ],
  "mood": "bow",
  "highlight": true,
  "photos": [
   "images/shows/dj-mandy-support/cover.jpg",
   "images/shows/dj-mandy-support/photo-1.jpg",
   "images/shows/dj-mandy-support/photo-2.jpg"
  ],
  "media": [
   {
    "label": "SoundCloud",
    "url": "https://soundcloud.com/romihmusic/bounce-feels-like-us-dj-mandy-support-45-east-2025"
   }
  ]
 },
 {
  "date": "2025-11-10",
  "title": "Bounce Thursday (b2b CHILLS)",
  "venue": "Luna",
  "city": "Portland",
  "genres": [
   "Tech House"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2025-11-08",
  "title": "Jennifer's Birthday",
  "venue": "",
  "city": "Portland",
  "genres": [
   "Tech House",
   "Drum & Bass"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2025-10-25",
  "title": "No Wrong Moves (Halloween)",
  "venue": "Realm",
  "city": "Portland",
  "genres": [
   "Techno",
   "Bass",
   "Tech House"
  ],
  "mood": "chain",
  "highlight": true,
  "photos": [
   "images/shows/no-wrong-moves-halloween/cover.jpg",
   "images/shows/no-wrong-moves-halloween/photo-1.jpg"
  ],
  "media": [
   {
    "label": "SoundCloud",
    "url": "https://soundcloud.com/romihmusic/no-wrong-moves-halloween-edition-realm-2025"
   }
  ]
 },
 {
  "date": "2025-09-25",
  "title": "Bounce Thursday",
  "venue": "Luna",
  "city": "Portland",
  "genres": [
   "Tech House",
   "Bass House"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2025-09-17",
  "title": "House Wednesday",
  "venue": "Nova",
  "city": "Portland",
  "genres": [
   "Tech House",
   "Bass House"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2025-09-02",
  "title": "Pilates with Vanessa",
  "venue": "",
  "city": "Portland",
  "genres": [
   "Pop",
   "House"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2025-08-29",
  "title": "LOTUS",
  "venue": "Wonderlove (Main Stage)",
  "city": "Portland",
  "genres": [
   "Tech House",
   "Bass House",
   "Techno",
   "Speed House"
  ],
  "mood": "chain",
  "highlight": true,
  "photos": [
   "images/shows/lotus-high-speed-event/cover.jpg",
   "images/shows/lotus-high-speed-event/photo-1.jpg",
   "images/shows/lotus-high-speed-event/photo-2.jpg",
   "images/shows/lotus-high-speed-event/photo-3.jpg"
  ],
  "media": [
   {
    "label": "YouTube",
    "url": "https://youtu.be/Dw81X5UWCsM?si=1-PwzrRGJonzH8Fc"
   }
  ]
 },
 {
  "date": "2025-08-15",
  "title": "Kosmic Sunsets",
  "venue": "IKON",
  "city": "Portland",
  "genres": [
   "Tech House",
   "Bass House",
   "Jersey Club"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2025-08-14",
  "title": "The Capacity Crew Takeover",
  "venue": "Plush",
  "city": "Portland",
  "genres": [
   "Tech House",
   "Bass House"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2025-08-06",
  "title": "Open Deck :)",
  "venue": "Nova",
  "city": "Portland",
  "genres": [
   "Tech House",
   "Speed House"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2025-06-26",
  "title": "Bounce Thursday",
  "venue": "Luna",
  "city": "Portland",
  "genres": [
   "Tech House",
   "Bass House"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2025-06-24",
  "title": "Chuesday",
  "venue": "Below By Botanist",
  "city": "Portland",
  "genres": [
   "Tech House",
   "Bass House"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2025-06-12",
  "title": "Waddle & Friends",
  "venue": "The Den Social",
  "city": "New York",
  "genres": [
   "Tech House",
   "Bass House"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2025-05-23",
  "title": "SOS",
  "venue": "명동풍악",
  "city": "Portland",
  "genres": [
   "Tech House",
   "Bass House"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 },
 {
  "date": "2025-02-21",
  "title": "Bounce Chapel",
  "venue": "JJ Mahoney's",
  "city": "Seoul",
  "genres": [
   "Tech House",
   "Bass House"
  ],
  "mood": "",
  "highlight": false,
  "photos": [],
  "media": []
 }
];

const UPCOMING = [];
