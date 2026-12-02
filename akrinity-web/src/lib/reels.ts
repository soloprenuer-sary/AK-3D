/**
 * Instagram reels shown on the home page, as cards that open each reel. Add or change a reel with its full link
 * (for example https://www.instagram.com/akrinity/reel/XXXX/) and a short caption. An empty list hides the section.
 */
export interface Reel {
  url: string;
  /** A short line shown on the card. */
  caption: string;
  /** Optional poster image under /public, e.g. /images/reels/01.jpg (a frame from the reel). */
  poster?: string;
}

export const REELS: Reel[] = [
  { url: 'https://www.instagram.com/akrinity/reel/DfhMyFtpNja/', caption: "From a small idea to something we’re building with our own hands" },
  { url: 'https://www.instagram.com/akrinity/reel/DfkJCM6p1gW/', caption: "Ek naya product janam le raha hai" },
  { url: 'https://www.instagram.com/akrinity/reel/DfmtKWUJFXc/', caption: "Hot Wheels collectors, this one’s for you" },
  { url: 'https://www.instagram.com/akrinity/reel/DfpEdD3pagF/', caption: "12 hours, a little patience, and one beautiful creation" },
  { url: 'https://www.instagram.com/akrinity/reel/DfuDIBCJ87b/', caption: "POV: The filament stock is finished, but the orders aren’t stopping" },
  { url: 'https://www.instagram.com/akrinity/reel/DfwYpxWPKsd/', caption: "Not every day is about printing new products" },
  { url: 'https://www.instagram.com/akrinity/reel/DfzfsMuJFzS/', caption: "A little faith, a little creativity, and a whole lot of love" },
  { url: 'https://www.instagram.com/akrinity/reel/Df1v2W_pQaz/', caption: "Big news" },
  { url: 'https://www.instagram.com/akrinity/reel/Df2JiOwpmm2/', caption: "Unboxing day" },
  { url: 'https://www.instagram.com/akrinity/reel/Df7VtznogFE/', caption: "And we finally have our first resin print" },
  { url: 'https://www.instagram.com/akrinity/reel/Df9u4BbJCnc/', caption: "Some orders are extra special" },
  { url: 'https://www.instagram.com/akrinity/reel/DgAdnPzTf0s/', caption: "A little nostalgia, now made with 3D printing" },
  { url: 'https://www.instagram.com/akrinity/reel/DgCzGKdILZ1/', caption: "50 pieces" },
  { url: 'https://www.instagram.com/akrinity/reel/DgIJ0ArIB3i/', caption: "Every detail, made with devotion" },
  { url: 'https://www.instagram.com/akrinity/reel/DgNZnK4I4VU/', caption: "A little piece of temple architecture, made for your desk" },
  { url: 'https://www.instagram.com/akrinity/reel/DgSTtaNIfBA/', caption: "Not every print is a success" },
  { url: 'https://www.instagram.com/akrinity/reel/DgXodiQIrFI/', caption: "Layer shifting strikes again" },
  { url: 'https://www.instagram.com/akrinity/reel/DgaWNJxIJAw/', caption: "Woke up to a whole plate of spaghetti" },
];

/** The Instagram profile for the "Follow on Instagram" button. */
export const INSTAGRAM_PROFILE = 'https://www.instagram.com/akrinity/';
