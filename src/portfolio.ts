export const contact = {
  email: "chhabrakartik242005@gmail.com",
  linkedin: "https://linkedin.com/in/kartik-chhabra-927286289",
};

export type Frame = {
  file: string;
  caption: string;
  alt: string;
  focus: string;
  video?: string;
  landscape?: boolean;
};

export type Production = {
  slug: string;
  title: string;
  context: string;
  when: string;
  subtitle: string;
  story: string;
  cover?: [Frame, Frame];
  coverFocus?: string;
  media: Frame[];
};

function photo(file: string, caption: string, alt: string, y = 50, landscape = false): Frame {
  return { file, caption, alt, focus: '50% ' + y + '%', landscape };
}

const nucleyaLive = photo("nucleya-live", "Nucleya · 18 April", "Nucleya raising his microphone above the DJ decks at Grafest Dehradun", 46);

export const editions: Production[] = [
  {
    slug: "grafest/2026-dehradun",
    title: "GRAFEST 2026",
    context: "Dehradun",
    when: "April 2026",
    cover: [
      { ...photo("talwiinder", "Talwiinder", "Talwiinder performing in blue stage smoke at Grafest Dehradun"), focus: "54% 42%" },
      nucleyaLive,
    ],
    subtitle: "Nucleya · Talwiinder · Pandavas",
    story: "In Dehradun I worked between the technical desk and backstage. I welcomed Nucleya with the team and helped coordinate the artists’ moves to the stage.",
    media: [
      photo("stage-console", "At the live console", "A mixing console facing the red GRAFEST stage in Dehradun", 55),
      photo("artist-moment", "Welcoming Nucleya", "Kartik and the team welcoming Nucleya with a bouquet", 39),
      photo("pandavas-crew", "Backstage with Pandavas", "Kartik and the crew with Pandavas backstage in Dehradun", 42, true),
      photo("pandavas-stage", "Pandavas live", "Pandavas performing under blue stage lights", 50, true),
      photo("production-team", "Production team with Nucleya", "Nucleya in the middle of the Dehradun production team backstage", 45, true),
      nucleyaLive,
    ],
  },
  {
    slug: "grafest/2026-bhimtal",
    title: "GRAFEST 2026",
    context: "Bhimtal",
    when: "27–28 April 2026",
    subtitle: "Jasmine Sandlas · Ravetek",
    story: "Jasmine Sandlas opened the first night at Bhimtal Campus. Ravetek took the stage the next day. I supported the production crew at the technical desk and in the wings for both shows.",
    media: [
      photo("bhimtal-jasmine", "Jasmine Sandlas · Day 01", "Jasmine Sandlas in pink above a view of her facing the Bhimtal crowd", 36),
      photo("bhimtal-ravetek", "Ravetek · Day 02", "White beams of light above Ravetek at the DJ console", 66),
      { ...photo("bhimtal-setup", "Before doors open", "A daytime view of the DJ decks and the arena before the show", 52), video: "bhimtal.mp4" },
    ],
  },
  {
    slug: "grafest/2025",
    title: "GRAFEST 2025",
    context: "Dehradun",
    when: "May 2025",
    subtitle: "Amit Trivedi",
    story: "I helped organise Graphic Era University’s annual festival in 2025. Amit Trivedi took the stage, and we took our turn in front of the blue GRAFEST screen for a crew photo.",
    media: [
      photo("amit-trivedi", "Amit Trivedi live", "Amit Trivedi and a vocalist performing under red lights at GRAFEST", 78),
      photo("team", "The GRAFEST ’25 crew", "The event team gathered in front of the blue GRAFEST stage", 55, true),
      photo("kartik", "My night at GRAFEST", "Kartik in sunglasses beside the blue GRAFEST screen", 50, true),
      photo("stage-side", "Stage-side technical desk", "A laptop and technical equipment looking out onto the Dehradun stage in 2025", 48),
    ],
  },
];

export const projects: Production[] = [
  {
    slug: "organising-committee",
    coverFocus: "50% 72%",
    title: "The Organising Committee",
    context: "Graphic Era University",
    when: "2026",
    subtitle: "One of four committee heads",
    story: "I’m one of four heads of the Organising Committee at Graphic Era University. We plan campus events and work with the stage, sound and lighting teams. Here I’m introducing the OC on stage, alongside the people who make those events happen.",
    media: [
      photo("speech", "Introducing the OC", "Kartik speaking about the Organising Committee on stage", 74),
      photo("heads", "The four OC heads", "Four committee heads facing the screen in matching OC jackets", 86),
      photo("oc-team", "The OC team", "The Organising Committee team together on stage beneath the OC presentation", 78, true),
      photo("committee", "Student GRAFEST ’26 Crew", "The GRAFEST 2026 student crew together on the outdoor stage at night", 56, true),
    ],
  },
  {
    slug: "jeevanjali",
    title: "Amar Ujala Jeevanjali",
    context: "Graphic Era University",
    when: "August 2026",
    subtitle: "Guest · Jaya Kishori Ji",
    story: "Jaya Kishori Ji joined us at Graphic Era University for Amar Ujala Jeevanjali. We got a photo with her at the convention centre and another with the team on stage.",
    media: [
      photo("jaya-kishori", "With Jaya Kishori Ji", "Kartik and the team with Jaya Kishori Ji at the convention centre", 48, true),
      photo("amar-ujala", "The Jeevanjali team", "The team on stage in front of the Amar Ujala Jeevanjali backdrop", 56),
    ],
  },
  {
    slug: "dandiya-night",
    title: "Dandiya Night 2026",
    context: "Graphic Era University",
    when: "October 2026",
    subtitle: "Event planning & organisation",
    story: "I worked with the organising team to plan and run Dandiya Night 2026 on the grounds of Graphic Era Deemed to be University. In October, we brought students together for an evening of dancing under strings of lights and colourful drapes.",
    media: [
      photo("dandiya", "Dandiya Night 2026", "Kartik and the Dandiya Night team in traditional outfits holding dandiya sticks under a canopy of lights on the university grounds", 56),
    ],
  },
  {
    slug: "supercharge",
    coverFocus: "50% 48%",
    title: "Supercharge by Apple",
    context: "Event management",
    when: "January 2026",
    subtitle: "Team lead",
    story: "As team lead at Supercharge by Apple, I coordinated the crew throughout the day.",
    media: [
      photo("kartik", "Team lead at Supercharge", "Kartik in front of the Apple logo", 45),
      photo("team", "The Supercharge team", "The team in blue shirts seated together in the auditorium", 65, true),
      photo("selfie", "One last team selfie", "A wide selfie with the Supercharge team in blue", 50, true),
    ],
  },
  {
    slug: "revfest",
    coverFocus: "50% 67%",
    title: "Revfest",
    context: "Motorsport",
    when: "4 October 2025",
    subtitle: "Superbikes, supercars & stunts",
    story: "Revfest brought bike culture to campus. Riders lined up their superbikes at the gate, and the show continued outside the convention centre with supercars and live stunts.",
    media: [
      photo("jeeps", "Off-road showcase", "A red off-roader tilted against another red vehicle outside the convention centre", 77),
      photo("bikes", "At the starting line", "Helmeted riders on superbikes behind the red ribbon at the Revfest gate", 76),
    ],
  },
  {
    slug: "dj",
    coverFocus: "50% 55%",
    title: "DJ sets",
    context: "Live music",
    when: "Campus sessions",
    subtitle: "Freshers’ nights & farewells",
    story: "I also play DJ sets at freshers’ nights, farewells and smaller college events. From behind the decks, I can see when a track gets the crowd moving and decide what to play next.",
    media: [
      photo("live", "Behind the decks", "Kartik in a blue jacket and headphones playing a DJ set for the crowd", 65),
    ],
  },
];

const campus: Production = {
  slug: "campus", title: "Campus life", context: "Graphic Era University",
  when: "", subtitle: "", story: "",
  media: [
    photo("presentation", "A gift on campus", "A group presenting a gift box outdoors at night", 65),
  ],
};

export type Shot = Frame & { event: Production };
export function frames(event: Production): Shot[] {
  return event.media.map(item => ({
    ...item, event, file: event.slug + '/' + item.file,
    video: item.video && event.slug + '/' + item.video,
  }));
}

// Interleave events so consecutive prints in the stack come from different shows.
const groups = [...editions, ...projects, campus].map(frames);
export const gallery = Array.from({length: Math.max(...groups.map(g => g.length))},
  (_, index) => groups.flatMap(group => group.slice(index, index + 1))).flat();
// A standalone local draft can supply data URLs. The hosted version uses normal files.
declare global {
  interface Window { portfolioMedia?: Record<string, string> }
}
export const mediaUrl = (path: string) => window.portfolioMedia?.[path] ?? './' + path;
export const imageUrl = (name: string, small = false) => mediaUrl('events/' + name + (small ? '-sm' : '') + '.webp');
export const number = (n: number) => String(n).padStart(2, "0");

export const roles = [
  ["Event leadership", "I’m one of the four heads of the Organising Committee at Graphic Era. I also led the team at Supercharge by Apple."],
  ["Stage & production", "I work with the crew at the console and stage-side desk, following the cues and timing of each set."],
  ["Artist support", "I help welcome visiting artists and coordinate with the production crew as they make their way to the stage."],
  ["DJ sets", "I play music at freshers’ nights, farewells and smaller campus events."],
];
