// ============================================================
//  EDIT THIS FILE TO CUSTOMIZE THE PORTFOLIO
//  1. Put photos in the /images folder.
//  2. Change the file names below to match the photos.
//  3. Change the text. Save. Push to GitHub → Vercel updates.
// ============================================================

window.SITE = {
  name: "Syukran Shalihin",
  greeting: "Salam Anyeong Sawadikap",
  role: "Photographer, Videographer & Media Designer",
  cvFile: "cv.pdf",                       // put cv.pdf in the root folder
  email: "syukran4110@gmail.com",
  instagram: "https://instagram.com/syukranshalihin_",
  tiktok: "https://www.tiktok.com/@tiamo1104",
  youtube: "https://youtube.com/@syukran1096",   // leave "" to hide
  behance: "",                                     // leave "" to hide
  linkedin: "",                                    // leave "" to hide

  // ---------- PHOTOS ----------
  photos: {
    profile: "images/profile.jpg",        // round photo at the top
    about: "images/about.jpg",            // photo in "About Me"
  },

  // ---------- ABOUT ----------
  about: {
    cards: [
      { title: "Experience", lines: ["3+ years Photography", "2+ years Videography"] },
      { title: "Education", lines: ["Bachelor in Video Design", "Hanyang University Erica Campus"] },
    ],
    text:
      "I'm a visual storyteller who works with photos, video and design. I shoot events, " +
      " and everyday street moments, edit short films and vlogs, and design posters " +
      "and social media content. I love turning simple moments into images that people remember.",
  },

  // ---------- SKILLS ----------
  // level: "Basic" | "Intermediate" | "Experienced" | "Advanced"
  skills: [
    {
      title: "Photo & Video",
      items: [
        { name: "Photography", level: "Advanced" },
        { name: "Videography", level: "Experienced" },
        { name: "Lightroom", level: "Advanced" },
        { name: "Premiere Pro", level: "Experienced" },
        { name: "DaVinci Resolve", level: "Intermediate" },
        { name: "Color Grading", level: "Intermediate" },
      ],
    },
    {
      title: "Media Design",
      items: [
        { name: "Photoshop", level: "Experienced" },
        { name: "Illustrator", level: "Intermediate" },
        { name: "After Effects", level: "Basic" },
        { name: "Canva", level: "Advanced" },
        { name: "Poster Design", level: "Experienced" },
        { name: "Social Media Content", level: "Experienced" },
      ],
    },
  ],

  // ---------- GALLERY ----------
  // Each card opens its own page in a new tab with ALL its photos / videos.
  //
  //   id     : short name, used in the link (no spaces)
  //   type   : "photo" | "video" | "design"   (for the filter buttons)
  //   image  : cover photo on the card
  //
  // PHOTOS — easiest way: put numbered files in a folder
  //   folder: "images/street", count: 12   →  loads 1.jpg, 2.jpg … 12.jpg
  //   (all must be .jpg; or set ext: "png")
  //
  // OR list files one by one (any names, can add a caption):
  //   items: [ "images/street/tokyo.jpg", { src: "images/street/seoul.jpg", caption: "Seoul, 2025" } ]
  //
  // VIDEOS — list them in items:
  //   { youtube: "https://youtu.be/XXXXXXXXXXX", caption: "My vlog" }
  //   { video: "videos/film.mp4", poster: "images/film-cover.jpg", caption: "Short film" }
  //   { link: "https://instagram.com/reel/...", caption: "Reel" }   ← opens in a new tab
  gallery: [
    {
      id: "street", type: "photo",
      title: "Street Photography", caption: "Everyday moments",
      image: "images/work1.jpg",
      folder: "images/street", count: 7,
    },
    {
      id: "event", type: "photo",
      title: "Event Photography", caption: "Weddings & events",
      image: "images/work2.jpeg",
      subs: [
        { id: "wedding",   name: "Wedding",   items: [
            { youtube: "https://youtu.be/wjRFVfU2EiE", caption: "Wedding Film" },
          ] },
        { id: "concert",   name: "Concert",   folder: "images/event/concert",   count: 10, ext: "jpeg" },
        { id: "corporate", name: "Corporate", folder: "images/event/corporate", count: 6 },
        { id: "wedding", name: "Wedding", folder: "images/event/wedding", count: 7, ext: "jpeg"  },
        { id: "other",     name: "Other",     folder: "images/event/other",     count: 6 },
      ],
    },
    {
      id: "portrait", type: "photo",
      title: "Portrait Photography", caption: "People & personality",
      image: "images/portrait/1.jpeg",
      folder: "images/portrait", count: 57, ext: "jpeg",
    },
    {
      id: "vlog", type: "video",
      title: "Cinematic Vlog", caption: "Travel & daily life",
      image: "images/work4.jpeg",
            items: [
        { youtube: "https://youtu.be/FoXcrAMCwA8", caption: "Cinematic Vlog" },
      ],
    },
    {
      id: "film", type: "video",
      title: "Short Film", caption: "Story & editing",
      image: "images/work5.jpeg",
      items: [
        { youtube: "https://youtu.be/l15DBSmJp7k", caption: "Short film 1" },
      ],
    },
    {
      id: "wedding-film", type: "video",
      title: "Wedding Film", caption: "Love stories on film",
      image: "images/wedding.jpg",
      folder: "images/wedding", count: 7,
      items: [
        { youtube: "https://youtu.be/wjRFVfU2EiE", caption: "Wedding Film" },
      ],
    },
    {
      id: "poster", type: "design",
      title: "Poster Design", caption: "Events & social media",
      image: "images/poster/1.jpg",
      folder: "images/poster", count: 6,
      items: [ "images/poster/7.png" ],
    },
    {
      id: "motion", type: "motion",
      title: "Motion Graphics", caption: "Moving typography & animated design",
      image: "images/motion/1.jpg",
      items: [
        { video: "images/motion/1.mp4", poster: "images/motion/1.jpg", caption: "Moving Typography" },
        { video: "images/motion/2.mp4", poster: "images/motion/2.jpg", caption: "Moving Poster" },
        { video: "images/motion/3.mp4", poster: "images/motion/3.jpg", caption: "Website Mock-up" },
      ],
    },
  ],

  footer: "All Rights Reserved.",
};
