import type { Album } from "@/data/albums2025";

export interface AlbumWithExtras extends Album {
  blurb?: string;
  favoriteSong?: string;
}

export interface Submission {
  id: string;
  name: string;
  albums: AlbumWithExtras[];
  submittedAt: string;
}

export const MOCK_SUBMISSIONS: Submission[] = [
  {
    id: "s1",
    name: "Maya R.",
    submittedAt: "2025-12-28",
    albums: [
      { artist: "Kendrick Lamar", title: "GNX", label: "Kendrick Lamar — GNX", blurb: "Kendrick's most ambitious project yet. Every track feels like a statement.", favoriteSong: "squabble up" },
      { artist: "Charli XCX", title: "Brat and It's Completely Different but Also Still Brat", label: "Charli XCX — Brat and It's Completely Different but Also Still Brat", blurb: "Pure chaotic energy. The deluxe features add so much depth.", favoriteSong: "360" },
      { artist: "Billie Eilish", title: "Hit Me Hard and Soft", label: "Billie Eilish — Hit Me Hard and Soft", favoriteSong: "LUNCH" },
      { artist: "Sabrina Carpenter", title: "Short n' Sweet", label: "Sabrina Carpenter — Short n' Sweet", blurb: "Perfect pop songwriting. Witty, catchy, and surprisingly emotional." },
      { artist: "Waxahatchee", title: "Tigers Blood", label: "Waxahatchee — Tigers Blood", blurb: "Katie Crutchfield at her most confident and free.", favoriteSong: "Right Back to It" },
      { artist: "Magdalena Bay", title: "Imaginal Disk", label: "Magdalena Bay — Imaginal Disk", favoriteSong: "Image" },
      { artist: "Clairo", title: "Charm", label: "Clairo — Charm" },
      { artist: "The Cure", title: "Songs of a Lost World", label: "The Cure — Songs of a Lost World", blurb: "Worth the 16-year wait. Robert Smith still has it.", favoriteSong: "Alone" },
      { artist: "Fontaines D.C.", title: "Romance", label: "Fontaines D.C. — Romance" },
      { artist: "FKA twigs", title: "Eusexua", label: "FKA twigs — Eusexua", favoriteSong: "Eusexua" },
    ],
  },
  {
    id: "s2",
    name: "Jordan K.",
    submittedAt: "2025-12-30",
    albums: [
      { artist: "Tyler, the Creator", title: "Chromakopia", label: "Tyler, the Creator — Chromakopia", blurb: "Tyler keeps evolving. The production on this is insane.", favoriteSong: "Noid" },
      { artist: "Kendrick Lamar", title: "GNX", label: "Kendrick Lamar — GNX", favoriteSong: "tv off" },
      { artist: "Doechii", title: "Alligator Bites Never Heal", label: "Doechii — Alligator Bites Never Heal", blurb: "Doechii is the future of rap. So versatile.", favoriteSong: "Nissan Altima" },
      { artist: "Future & Metro Boomin", title: "We Don't Trust You", label: "Future & Metro Boomin — We Don't Trust You" },
      { artist: "ScHoolboy Q", title: "Blue Lips", label: "ScHoolboy Q — Blue Lips", favoriteSong: "Blueslides" },
      { artist: "JPEGMAFIA", title: "I Lay Down My Life for You", label: "JPEGMAFIA — I Lay Down My Life for You", blurb: "Peggy at his most unhinged and brilliant." },
      { artist: "Beyoncé", title: "Cowboy Carter (Deluxe)", label: "Beyoncé — Cowboy Carter (Deluxe)", favoriteSong: "Texas Hold 'Em" },
      { artist: "Nick Cave & The Bad Seeds", title: "Wild God", label: "Nick Cave & The Bad Seeds — Wild God", blurb: "Joyful and triumphant — a surprise from Nick Cave.", favoriteSong: "Wild God" },
    ],
  },
  {
    id: "s3",
    name: "Priya S.",
    submittedAt: "2026-01-02",
    albums: [
      { artist: "Billie Eilish", title: "Hit Me Hard and Soft", label: "Billie Eilish — Hit Me Hard and Soft", blurb: "Her most mature work. The dynamics are incredible.", favoriteSong: "BIRDS OF A FEATHER" },
      { artist: "Chappell Roan", title: "The Rise and Fall of a Midwest Princess (Deluxe)", label: "Chappell Roan — The Rise and Fall of a Midwest Princess (Deluxe)", blurb: "The breakout story of the year. Every song is a hit.", favoriteSong: "Good Luck, Babe!" },
      { artist: "Sabrina Carpenter", title: "Short n' Sweet", label: "Sabrina Carpenter — Short n' Sweet", favoriteSong: "Espresso" },
      { artist: "Charli XCX", title: "Brat and It's Completely Different but Also Still Brat", label: "Charli XCX — Brat and It's Completely Different but Also Still Brat", favoriteSong: "Apple" },
      { artist: "Clairo", title: "Charm", label: "Clairo — Charm", blurb: "Soft, warm, and beautifully produced. A comfort album." },
      { artist: "The Last Dinner Party", title: "Prelude to Ecstasy", label: "The Last Dinner Party — Prelude to Ecstasy", favoriteSong: "Nothing Matters" },
      { artist: "Tyla", title: "Tyla", label: "Tyla — Tyla", favoriteSong: "Water" },
      { artist: "SZA", title: "Lana", label: "SZA — Lana", blurb: "SZA continues to pour her heart out. Deeply relatable." },
      { artist: "Ravyn Lenae", title: "Bird's Eye", label: "Ravyn Lenae — Bird's Eye" },
      { artist: "Kali Uchis", title: "Orquídeas", label: "Kali Uchis — Orquídeas", favoriteSong: "Muñekita" },
    ],
  },
  {
    id: "s4",
    name: "Alex T.",
    submittedAt: "2026-01-05",
    albums: [
      { artist: "Cindy Lee", title: "Diamond Jubilee", label: "Cindy Lee — Diamond Jubilee", blurb: "A sprawling, gorgeous masterpiece. Best album of the year for me.", favoriteSong: "Kingdom Come" },
      { artist: "MJ Lenderman", title: "Manning Fireworks", label: "MJ Lenderman — Manning Fireworks", blurb: "Slack rock perfection. So effortlessly cool.", favoriteSong: "She's Leaving You" },
      { artist: "Mk.gee", title: "Two Star & the Dream Police", label: "Mk.gee — Two Star & the Dream Police", favoriteSong: "Alesis" },
      { artist: "Adrianne Lenker", title: "Bright Future", label: "Adrianne Lenker — Bright Future", blurb: "Intimate and devastating. Every note feels intentional." },
      { artist: "Kim Deal", title: "Nobody Loves You More", label: "Kim Deal — Nobody Loves You More", favoriteSong: "Nobody Loves You More" },
      { artist: "Jessica Pratt", title: "Here in the Pitch", label: "Jessica Pratt — Here in the Pitch" },
      { artist: "Beth Gibbons", title: "Lives Outgrown", label: "Beth Gibbons — Lives Outgrown", blurb: "Haunting and beautiful. A late-career triumph.", favoriteSong: "Floating on a Moment" },
      { artist: "Floating Points", title: "Cascade", label: "Floating Points — Cascade" },
      { artist: "The Smile", title: "Wall of Eyes", label: "The Smile — Wall of Eyes", favoriteSong: "Wall of Eyes" },
      { artist: "Hurray for the Riff Raff", title: "The Past Is Still Alive", label: "Hurray for the Riff Raff — The Past Is Still Alive" },
    ],
  },
  {
    id: "s5",
    name: "Sam W.",
    submittedAt: "2026-01-08",
    albums: [
      { artist: "Knocked Loose", title: "You Won't Go Before You're Supposed To", label: "Knocked Loose — You Won't Go Before You're Supposed To", blurb: "Heaviest album of the year. Absolutely devastating live.", favoriteSong: "Suffocate" },
      { artist: "Chat Pile", title: "Cool World", label: "Chat Pile — Cool World", favoriteSong: "I Am Dog Now" },
      { artist: "IDLES", title: "TANGK", label: "IDLES — TANGK", blurb: "IDLES leaning into love. Unexpected but it works." },
      { artist: "Geordie Greep", title: "The New Sound", label: "Geordie Greep — The New Sound", blurb: "Wild, theatrical, and unlike anything else this year.", favoriteSong: "Holy, Holy" },
      { artist: "Fontaines D.C.", title: "Romance", label: "Fontaines D.C. — Romance", favoriteSong: "Starburster" },
      { artist: "St. Vincent", title: "All Born Screaming", label: "St. Vincent — All Born Screaming" },
      { artist: "Jack White", title: "No Name", label: "Jack White — No Name", favoriteSong: "Old Scratch Blues" },
      { artist: "English Teacher", title: "This Could Be Texas", label: "English Teacher — This Could Be Texas" },
      { artist: "Father John Misty", title: "Mahashmashana", label: "Father John Misty — Mahashmashana", blurb: "FJM at his most grandiose and it totally pays off.", favoriteSong: "She Cleans Up" },
    ],
  },
  {
    id: "s6",
    name: "Olivia M.",
    submittedAt: "2026-01-10",
    albums: [
      { artist: "Beyoncé", title: "Cowboy Carter (Deluxe)", label: "Beyoncé — Cowboy Carter (Deluxe)", blurb: "Beyoncé rewriting country music history. Iconic.", favoriteSong: "Texas Hold 'Em" },
      { artist: "Kendrick Lamar", title: "GNX", label: "Kendrick Lamar — GNX" },
      { artist: "GloRilla", title: "Glorious", label: "GloRilla — Glorious", favoriteSong: "TGIF" },
      { artist: "Megan Thee Stallion", title: "Megan", label: "Megan Thee Stallion — Megan" },
      { artist: "Doechii", title: "Alligator Bites Never Heal", label: "Doechii — Alligator Bites Never Heal", blurb: "Doechii's range is unmatched right now." },
      { artist: "Brittany Howard", title: "What Now", label: "Brittany Howard — What Now", favoriteSong: "Red Flags" },
    ],
  },
  {
    id: "s7",
    name: "Ethan L.",
    submittedAt: "2026-01-12",
    albums: [
      { artist: "Jamie xx", title: "In Waves", label: "Jamie xx — In Waves", blurb: "Worth the wait. Euphoric electronic music at its best.", favoriteSong: "Life" },
      { artist: "Floating Points", title: "Cascade", label: "Floating Points — Cascade", favoriteSong: "Vocoder" },
      { artist: "Magdalena Bay", title: "Imaginal Disk", label: "Magdalena Bay — Imaginal Disk", blurb: "The most creative pop album of the year." },
      { artist: "Vampire Weekend", title: "Only God Was Above Us", label: "Vampire Weekend — Only God Was Above Us", favoriteSong: "Classical" },
      { artist: "Arooj Aftab", title: "Night Reign", label: "Arooj Aftab — Night Reign" },
      { artist: "Mac DeMarco", title: "One Wayne G", label: "Mac DeMarco — One Wayne G" },
      { artist: "Charli XCX", title: "Brat and It's Completely Different but Also Still Brat", label: "Charli XCX — Brat and It's Completely Different but Also Still Brat", favoriteSong: "Talk talk" },
      { artist: "Billie Eilish", title: "Hit Me Hard and Soft", label: "Billie Eilish — Hit Me Hard and Soft" },
      { artist: "Mitski", title: "The Land Is Inhospitable and So Are We (Deluxe)", label: "Mitski — The Land Is Inhospitable and So Are We (Deluxe)", blurb: "Mitski's most lush and orchestral work. Devastating.", favoriteSong: "My Love Mine All Mine" },
      { artist: "Clairo", title: "Charm", label: "Clairo — Charm" },
    ],
  },
  {
    id: "s8",
    name: "Diego F.",
    submittedAt: "2026-01-15",
    albums: [
      { artist: "Rosalía", title: "Motomami+", label: "Rosalía — Motomami+", blurb: "Genre-bending brilliance. Rosalía can do anything.", favoriteSong: "CANDY" },
      { artist: "Bad Bunny", title: "DeBÍ TiRAR MáS FOToS", label: "Bad Bunny — DeBÍ TiRAR MáS FOToS", blurb: "His most personal album. A love letter to Puerto Rico.", favoriteSong: "DtMF" },
      { artist: "KAROL G", title: "Tropicoqueta", label: "KAROL G — Tropicoqueta" },
      { artist: "Kendrick Lamar", title: "GNX", label: "Kendrick Lamar — GNX", favoriteSong: "Not Like Us" },
      { artist: "Tyler, the Creator", title: "Chromakopia", label: "Tyler, the Creator — Chromakopia" },
      { artist: "Sabrina Carpenter", title: "Short n' Sweet", label: "Sabrina Carpenter — Short n' Sweet", favoriteSong: "Espresso" },
      { artist: "Billie Eilish", title: "Hit Me Hard and Soft", label: "Billie Eilish — Hit Me Hard and Soft" },
    ],
  },
];
