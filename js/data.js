const siteData = {
  partners: {
    nameOne: "LABLAB",
    nameTwo: "Jamie"
  },
  anniversaryDate: "2023-01-01T00:00:00",
  milestones: [
    { date: "JAN 01, 2023", title: "The first hello", text: "One little conversation turned into the beginning of everything." },
    { date: "FEB 03, 2023", title: "Our first proper date", text: "Cold evening, warm drinks, and neither of us wanting to say goodnight." },
    { date: "APR 20, 2024", title: "A place that felt like ours", text: "We found our favorite corner of the world, one slow afternoon at a time." },
    { date: "JAN 01, 2027", title: "Four years of us", text: "Four years of choosing each other. Still the easiest yes." }
  ],
  // Keep each photo's category and caption paired with its image in css/img/.
  photos: [
    { src: "./css/img/101eb8b8-7410-4675-ba88-545740c7cd8a.jfif", label: "Memory 01", category: "Everyday Love", caption: "Sunny-day silly", note: "A little laughter goes a long way." },
    { src: "./css/img/1aa93269-5ee5-4daa-a536-724c1ad2596b.jfif", label: "Memory 02", category: "Everyday Love", caption: "Caught in our own world", note: "My favorite kind of company." },
    { src: "./css/img/1c54aee2-f1a7-44c6-8fb3-12464946b46b.jfif", label: "Memory 03", category: "Everyday Love", caption: "Laughing with you", note: "The best moments are the unplanned ones." },
    { src: "./css/img/a3bec040-f8c3-42a7-bd87-9a349c41d2ea.jfif", label: "Memory 04", category: "Everyday Love", caption: "Your laugh, on repeat", note: "A sound I never get tired of." },
    { src: "./css/img/efcb7763-0e68-4b18-aa54-57a74ede2173.jfif", label: "Memory 05", category: "Everyday Love", caption: "Close enough to home", note: "Right where I want to be." },
    { src: "./css/img/f03a3695-3650-4d68-a5fd-a8cc7f559f0c.jfif", label: "Memory 06", category: "Everyday Love", caption: "Sunshine and us", note: "Always saving room for one more photo." },
    { src: "./css/img/fdb9af91-e3d6-4502-bd4f-998b07a6f8b3.jfif", label: "Memory 07", category: "Everyday Love", caption: "My favorite view", note: "Every day with you is an adventure." },
    { src: "./css/img/2a86797c-475f-49e7-aeb0-e0bfae641167.jfif", label: "Memory 08", category: "Days Together", caption: "Hand in hand", note: "No matter where we wander." },
    { src: "./css/img/2c3fefd6-269d-4a37-94d4-a9d9575acde7.jfif", label: "Memory 09", category: "Days Together", caption: "A walk worth taking", note: "I like the long way with you." },
    { src: "./css/img/2c6266f8-98ec-475b-9b8b-a7f1faae5a06.jfif", label: "Memory 10", category: "Days Together", caption: "A little open air", note: "Just us and a little breathing room." },
    { src: "./css/img/3130d253-a094-4094-b895-fde12a0dc316.jfif", label: "Memory 11", category: "Days Together", caption: "A moment in the green", note: "A day I wish I could replay." },
    { src: "./css/img/42eb9e95-b90a-49c9-bc87-384944dc7389.jfif", label: "Memory 12", category: "Days Together", caption: "Taking it all in", note: "Sometimes the quiet says everything." },
    { src: "./css/img/4bdee021-e6ff-45f3-8006-4ab77fabec37.jfif", label: "Memory 13", category: "Days Together", caption: "Our kind of slow day", note: "Nowhere else to be." },
    { src: "./css/img/58bc3b1d-883f-4ef5-b078-ea3df9ac1482.jfif", label: "Memory 14", category: "Days Together", caption: "Together in the shade", note: "The best plans are the simple ones." },
    { src: "./css/img/840daa08-00a0-4c43-9400-77875ed4a840.jfif", label: "Memory 15", category: "Days Together", caption: "A little pause", note: "More days like this, please." },
    { src: "./css/img/c2ebd419-7695-4611-a8bc-26c517b964ba.jfif", label: "Memory 16", category: "Days Together", caption: "One step at a time", note: "We make a good team." },
    { src: "./css/img/dccbba3b-2443-4a07-8087-786a8b2c015a.jfif", label: "Memory 17", category: "Days Together", caption: "Wherever we go", note: "Hand in hand makes any place feel right." },
    { src: "./css/img/ef33edd1-600a-41bb-ab30-b2c087f16184.jfif", label: "Memory 18", category: "Days Together", caption: "Green, sunny, and together", note: "One more memory I’m keeping close." },
    { src: "./css/img/190cb0cf-a028-4ac1-a30f-596dbad8ed2f.jfif", label: "Memory 19", category: "Celebrations", caption: "Dressed up together", note: "A day worth dressing up for." },
    { src: "./css/img/22034e2b-fe24-43e7-8e90-5d43145c4dfa.jfif", label: "Memory 20", category: "Celebrations", caption: "Proud of you", note: "I’ll always be cheering for you." },
    { src: "./css/img/245e4c1f-2d4a-440d-9e45-8c6ff47a57bc.jfif", label: "Memory 21", category: "Celebrations", caption: "A day to remember", note: "All dressed up, side by side." },
    { src: "./css/img/996ec182-8116-4cca-a98a-115656377859.jfif", label: "Memory 22", category: "Celebrations", caption: "Little snapshots", note: "Proof we fit a lot of love in one frame." },
    { src: "./css/img/ae722044-5946-4c76-b9ae-7d53ea6e3a38.jfif", label: "Memory 23", category: "Celebrations", caption: "Another favorite day", note: "Every photo reminds me how lucky I am." },
    { src: "./css/img/c1710462-c330-4107-b1f8-b0c01e1ba415.jfif", label: "Memory 24", category: "Celebrations", caption: "My favorite partner", note: "Always on the same team." },
    { src: "./css/img/d1c801e6-c492-48a5-987c-eda64014f5a8.jfif", label: "Memory 25", category: "Celebrations", caption: "A moment we’ll keep", note: "A beautiful day, and a beautiful memory." }
  ],
  reasons: [
    { title: "Your laugh", text: "It makes ordinary Tuesday afternoons feel like the best day of the week." },
    { title: "How you notice", text: "You see the little things. Somehow, you always see me." },
    { title: "The quiet", text: "Even doing nothing feels like something special when it’s with you." },
    { title: "Your kind heart", text: "You make the world softer just by being in it." },
    { title: "All of you", text: "Not one reason, not even a thousand. Just you. Always you." }
  ],
  letter: {
    paragraphs: [
      "Dear My Clinton!",
      "Mahal, Loviee, Lalabs, and Sir Clinton, Happy Happy 4th Anniversary together!",
      "Thank you for everything since Day 1. Thank you for being consistent with me in every simple moment of my life. Thank you for being my companion, my buddy, and my partner in everything.",
      "Let's keep building and growing our relationship until we reach our goals and promises in life.",
      "I will always be here for you, your number 1 supporter in everything. Thank you and I love you so much."
    ],
    signoff: "Your Vens!"
  },
  coupons: [
    { id: "coffee-date", title: "Coffee date, my treat", description: "Your pick of café, pastry included.", tag: "One slow morning" },
    { id: "movie-night", title: "Your movie night", description: "You pick the film. I bring the snacks.", tag: "Blankets encouraged" },
    { id: "adventure", title: "A little adventure", description: "One surprise day out, planned by me.", tag: "Good for one day" },
    { id: "home-cooked", title: "Dinner made with love", description: "A cozy meal and absolutely no dishes for you.", tag: "Reservation: home" }
  ]
};

export default siteData;
