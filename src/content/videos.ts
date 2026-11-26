// Picks from Rijan's YouTube channel (https://www.youtube.com/@rijan-0), "Rijan Bhattarai Vlogs".
// Titles and dates are taken from the channel's public feed. Add or swap videos here.

export const youtube = {
  url: "https://www.youtube.com/@rijan-0",
  name: "Rijan Bhattarai Vlogs",
  channelId: "UCgNsinaAqZWBd8AQHe7r1Jw",
};

export type Video = {
  id: string;
  title: string;
  /** One line in our own words for the card and the VideoObject schema. */
  summary: string;
  published: string; // ISO date
};

export const videos: Video[] = [
  {
    id: "wTraxiO9HFo",
    title: "I Quit My Job for My Passion… Was It Worth It?",
    summary: "Why I left a stable job to follow my passion, and what I plan to do next.",
    published: "2026-10-06",
  },
  {
    id: "sK_gNyd2B7o",
    title: "The Reality of Student Life in Kathmandu",
    summary: "An honest look at student pressure in Kathmandu: overthinking, expectations and keeping going.",
    published: "2026-10-07",
  },
  {
    id: "W_WQ6PaJ9Gc",
    title: "I Did NOT Expect This to Happen Today!",
    summary: "A daily vlog from the day I met Amrit Gurung of Nepathya.",
    published: "2026-10-13",
  },
];
