// Hotel Details.
export const hotel = {
  name: "The Courtyard by RSG",
  city: "Patiala",
  region: "Punjab",
  address: "The Courtyard, Site No 1, Puda Enclave Road, Patiala 147004",
  phones: ["+91 96929 00002", "+91 85669 00002"],
  email: "reservation@thecourtyardhotels.com",
  instagram: "https://www.instagram.com/the_courtyard_by_rsg/",
  facebook: "https://www.facebook.com/TheCourtyardHotels",
  geo: { lat: 30.3516018, lng: 76.3867355 },
  roomCount: 50,
};

export const nav = [
  { href: "/rooms", label: "Rooms" },
  { href: "/events", label: "Events" },
  { href: "/dining", label: "Dine" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

// Events.
export const venues = [
  {
    id: "legacy",
    name: "Legacy",
    setting: "Indoor",
    minGuests: 200,
    maxGuests: 300,
    line: "Our grand hall, for weddings and receptions.",
    photo: {
      src: "/photos/events/legacy.jpg",
      alt: "Large hall with chandeliers and laid round tables",
    },
  },
  {
    id: "long-room",
    name: "The Long Room",
    setting: "Indoor",
    minGuests: 80,
    maxGuests: 100,
    line: "An intimate hall, for sangeet and family functions.",
    photo: {
      src: "/photos/events/long-room.jpg",
      alt: "Round tables with white chairs and fresh flowers",
    },
  },
];
export const venueIncludes = ["Stage", "Catering", "Decoration", "Parking"];
export const occasions = [
  { name: "Weddings", line: "Pheras and receptions." },
  { name: "Family functions", line: "Birthdays and ring ceremonies." },
  { name: "Corporate events", line: "Meetings and launches." },
];

// Home slideshow.
export const slides = [
  {
    id: "courtyard",
    heading: "A courtyard hotel in Patiala",
    line: "Rooms, celebrations and dining, by RSG.",
    label: "Courtyard",
    photo: {
      src: "/photos/home/courtyard.jpg",
      tall: "/photos/home/courtyard-tall.jpg",
      alt: "Arched doorways opening on to a garden at sunset",
    },
  },
  {
    id: "stay",
    heading: "Rooms made for slow mornings",
    line: `${hotel.roomCount} rooms, with Deluxe Rooms and Suites.`,
    label: "Stay",
    photo: {
      src: "/photos/rooms/deluxe-wide.jpg",
      tall: "/photos/rooms/stay-tall.jpg",
      alt: "Room with a king bed, sofa and floor length curtains",
    },
  },
  {
    id: "celebrate",
    heading: "Celebrations with room to gather",
    line: `Weddings and functions, for up to ${Math.max(...venues.map((v) => v.maxGuests))} guests.`,
    label: "Celebrate",
    photo: {
      src: "/photos/home/celebrate.jpg",
      tall: "/photos/home/celebrate-tall.jpg",
      alt: "Banquet hall with chandeliers and seating along a centre aisle",
    },
  },
  {
    id: "dine",
    heading: "From breakfast to late night",
    line: "All day dining, a café, a bar and a rooftop.",
    label: "Dine",
    photo: {
      src: "/photos/home/dine.jpg",
      tall: "/photos/home/dine-tall.jpg",
      alt: "Dining tables under warm pendant lights",
    },
  },
];

// Rooms.
export const roomAmenities = [
  "Breakfast included",
  "Free Wi-Fi",
  "Air conditioning",
  "Daily housekeeping",
  "Tea and coffee",
  "Free parking",
];
export const rooms = [
  {
    id: "deluxe",
    name: "Deluxe Room",
    size: "26 m²",
    guests: 2,
    bed: "King bed",
    view: "Courtyard view",
    blurb: "A calm room for two, with a desk.",
    about:
      "A quiet room for two, with a king bed, a writing desk and a window onto the courtyard.",
    photo: {
      src: "/photos/rooms/deluxe.jpg",
      alt: "Deluxe Room with a king bed below two framed paintings",
    },
    more: [
      {
        src: "/photos/rooms/deluxe-wide.jpg",
        alt: "Deluxe Room with bed, sofa and curtains",
      },
      {
        src: "/photos/rooms/deluxe-bath.jpg",
        alt: "Bathroom with a basin on a wooden counter",
      },
    ],
  },
  {
    id: "suite",
    name: "Suite",
    size: "44 m²",
    guests: 4,
    bed: "King bed and sofa bed",
    view: "Courtyard view",
    blurb: "Space for the children to sleep.",
    about:
      "A king bed for the parents and a sofa bed for the children, with room to spread out.",
    photo: {
      src: "/photos/rooms/suite.jpg",
      alt: "Suite with a sofa beside the bed",
    },
    more: [
      { src: "/photos/rooms/suite-bed.jpg", alt: "Bed lit by two wall lamps" },
      {
        src: "/photos/rooms/suite-bath.jpg",
        alt: "Bathroom basin and counter",
      },
    ],
  },
];

// Home video
export const film = {
  src: "https://assets.mixkit.co/videos/4046/4046-1080.mp4",
  poster: {
    src: "/photos/property/video-poster.jpg",
    alt: "Candlelit table laid for dinner",
  },
};

// Dining.
export const outlets = [
  {
    id: "harvest",
    name: "The Harvest",
    about: "All day dining. Fresh, welcoming and timeless.",
    hours: "7:00 am to 11:00 pm",
    photos: [
      {
        src: "/photos/dining/room.jpg",
        alt: "Restaurant dining room with timber screens and set tables",
      },
      {
        src: "/photos/dining/curries.jpg",
        alt: "Bowls of North Indian curries",
      },
    ],
  },
  {
    id: "courtyard-cafe",
    name: "Courtyard Café",
    about: "Breakfast, coffee and light plates.",
    hours: "7:00 am to 10:00 pm",
    photos: [
      {
        src: "/photos/dining/coffee.jpg",
        alt: "Coffee cups held together over a table",
      },
      film.poster,
    ],
  },
  {
    id: "oak-and-ash",
    name: "Oak & Ash",
    about: "Whisky, cocktails and a refined kitchen.",
    hours: "12:00 noon to 11:00 pm",
    photos: [
      {
        src: "/photos/dining/bar.jpg",
        alt: "Bar with bottles on lit shelves and stools",
      },
      {
        src: "/photos/dining/cocktails.jpg",
        alt: "Cocktails on a bar counter",
      },
    ],
  },
  {
    id: "perch",
    name: "Perch",
    about: "Rooftop social with music, cocktails and views.",
    hours: "5:00 pm to 12:00 midnight",
    photos: [
      {
        src: "/photos/dining/rooftop.jpg",
        alt: "City at sunset seen from a rooftop bar",
      },
      {
        src: "/photos/dining/rooftop-deck.jpg",
        alt: "Rooftop deck with tables and chairs",
      },
    ],
  },
];

// About page.
export const around = [
  {
    name: "Stay",
    line: "Quiet rooms a few steps from everything.",
    href: "/rooms",
  },
  {
    name: "Dine",
    line: "All day dining, a café, a bar and a rooftop.",
    href: "/dining",
  },
  { name: "Celebrate", line: "Two halls for your functions.", href: "/events" },
];
export const goodToKnow = [
  [
    "When can I check in and out?",
    "Check-in is from 2 pm and check-out is by 11 am. Ask us if you need more time.",
  ],
  [
    "Is there parking?",
    "Yes, parking is free for staying guests and for function guests.",
  ],
  ["Is breakfast included?", "Yes, breakfast is included with every room."],
  [
    "Do you have rooms for families?",
    "The suite sleeps four, with a king bed and a sofa bed.",
  ],
  [
    "How do I book a function?",
    "Send us your date and guest count. We will arrange a visit to the venues.",
  ],
  ["How do I reach you?", `We are at ${hotel.address}.`],
];
export const sights = [
  {
    name: "Sheesh Mahal",
    photo: {
      src: "/photos/patiala/sheesh-mahal.jpg",
      alt: "Gilded arches and mirror work of a Sheesh Mahal hall",
    },
    text: "Mirrors, gilt and painted walls from the days of the maharajas.",
  },
  {
    name: "Qila Mubarak",
    photo: {
      src: "/photos/patiala/qila-mubarak-courtyard.jpg",
      alt: "Courtyard of Qila Mubarak at sunset, with a sunken fountain",
    },
    text: "The old fort palace, at the very heart of the city.",
  },
  {
    name: "Baradari Gardens",
    photo: {
      src: "/photos/patiala/baradari-gardens.jpg",
      alt: "Path through a shaded garden",
    },
    text: "Old trees and shaded walks, made for early mornings.",
  },
];

// Photos used by one page each.
export const roomsBanner = {
  src: "/photos/rooms/suite-bed.jpg",
  alt: "Bed lit by two wall lamps",
};
export const eventsBanner = {
  src: "/photos/events/banner.jpg",
  alt: "Ballroom lit by crystal chandeliers in the evening",
};
export const heroPhoto = {
  src: "/photos/property/arches.jpg",
  alt: "Sunlit courtyard seen through three arches",
};
export const courtyardPhoto = {
  src: "/photos/property/courtyard-night.jpg",
  alt: "Guests dining in a courtyard under strings of lights at night",
};
export const contactPhoto = {
  src: "/photos/property/contact.jpg",
  alt: "Potted tropical plants in a sunlit courtyard with dark wooden columns",
};
export const enquiryPhoto = {
  src: "/photos/property/lounge.jpg",
  alt: "Warm hotel lounge with armchairs and plants beside the reception",
};

// Gallery
export type Shot = {
  src: string;
  alt: string;
  group: "Rooms" | "Celebrations" | "Dining" | "Property";
  caption: string;
};
export const galleryShots: Shot[] = [
  {
    src: "/photos/property/courtyard-night.jpg",
    alt: "Guests dining in a courtyard under strings of lights at night",
    group: "Property",
    caption: "The courtyard at night",
  },
  {
    src: "/photos/dining/curries.jpg",
    alt: "Bowls of North Indian curries",
    group: "Dining",
    caption: "The Harvest",
  },
  {
    src: "/photos/property/arches.jpg",
    alt: "Sunlit courtyard seen through three arches",
    group: "Property",
    caption: "The arches",
  },
  {
    src: "/photos/rooms/deluxe.jpg",
    alt: "Deluxe Room with a king bed below two framed paintings",
    group: "Rooms",
    caption: "Deluxe Room",
  },
  {
    src: "/photos/events/legacy.jpg",
    alt: "Large hall with chandeliers and laid round tables",
    group: "Celebrations",
    caption: "Legacy",
  },
  {
    src: "/photos/dining/room.jpg",
    alt: "Restaurant dining room with timber screens and set tables",
    group: "Dining",
    caption: "The Harvest",
  },
  {
    src: "/photos/rooms/suite.jpg",
    alt: "Suite with a sofa beside the bed",
    group: "Rooms",
    caption: "Suite",
  },
  {
    src: "/photos/property/lounge.jpg",
    alt: "Warm hotel lounge with armchairs and plants beside the reception",
    group: "Property",
    caption: "The lounge",
  },
  {
    src: "/photos/dining/coffee.jpg",
    alt: "Coffee cups held together over a table",
    group: "Dining",
    caption: "Courtyard Café",
  },
  {
    src: "/photos/rooms/deluxe-wide.jpg",
    alt: "Deluxe Room with bed, sofa and curtains",
    group: "Rooms",
    caption: "Deluxe Room",
  },
  {
    src: "/photos/events/long-room.jpg",
    alt: "Round tables with white chairs and fresh flowers",
    group: "Celebrations",
    caption: "The Long Room",
  },
  {
    src: "/photos/dining/cocktails.jpg",
    alt: "Cocktails on a bar counter",
    group: "Dining",
    caption: "Oak & Ash",
  },
  {
    src: "/photos/dining/rooftop.jpg",
    alt: "City at sunset seen from a rooftop bar",
    group: "Dining",
    caption: "Perch",
  },
  {
    src: "/photos/property/video-poster.jpg",
    alt: "Candlelit table laid for dinner",
    group: "Dining",
    caption: "Dinner by candlelight",
  },
  {
    src: "/photos/rooms/suite-bed.jpg",
    alt: "Bed lit by two wall lamps",
    group: "Rooms",
    caption: "Suite",
  },
];
