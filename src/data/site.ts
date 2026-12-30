// Single source of truth for Home, Portfolio, Project, About and Contact.

export const site = {
  name: "Earth Dog Films",
  location: "Boulder, Colorado",
  logo: "/img/logo-mark.webp",
  reel: { vimeoId: "L01XFpewxzMNEjBrkz7ipwXTac8fvG9mxdl00GU259g8o", duration: "01:12", image: "reel-title-wolf" },
  heroVimeoId: "336916761", // old Vimeo loop, now unavailable; only the retired Index.tsx still reads it
  // ?v= busts Cloudflare's cache of an earlier 404; bump it if the file is replaced.
  heroVideo: "/video/edf-hero-montage-1080.mp4?v=1",
  formspreeEndpoint: "https://formspree.io/f/mqabykrl",
  social: {
    instagram: "https://www.instagram.com/earthdogfilms/",
    facebook: "https://www.facebook.com/earthdogfilms/",
    google: "https://share.google/MGW9YHohcmZWKxR7Q",
  },
};

export const navLinks = [
  { label: "Portfolio", to: "/portfolio" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
];

// Case study pages (/portfolio/:slug) are still being written. While this is false the
// "Case study" links are hidden everywhere and the pages only open on the dev server.
// Set to true to publish them (and add their URLs back to public/sitemap.xml).
export const caseStudiesLive = false;

export const categories = ["Campaign", "Brand Film", "Documentary", "Music & Dance"] as const;
export type Category = (typeof categories)[number];

export interface SubVideo {
  vimeoId: string;
  title: string;
  duration?: string;
  thumbnail?: string;
}

export interface Project {
  slug: string;
  title: string;
  category: Category;
  format: string;
  duration?: string;
  description: string;
  alt: string;
  // A Mux playback ID, or a Vimeo id ("id" or "id/hash" for unlisted videos). The player tells them apart.
  vimeoId?: string;
  youtubeId?: string;
  thumbnail?: string;
  // Base name of locally optimised stills: /img/<image>-{800,1600}.webp plus a -1600.jpg fallback.
  image?: string;
  subVideos?: SubVideo[];
  // Portrait (9:16) video: tall card and a tall player.
  vertical?: boolean;
  externalUrl?: string;
  // With externalUrl: shows a button with this text under the card on the Portfolio page.
  externalLabel?: string;
  // A page on this site to open from the card (e.g. "/content") instead of playing a video.
  pageUrl?: string;
  // Projects with a detail page at /portfolio/:slug. Others open in the lightbox.
  hasPage?: boolean;
  // Kept in this file but left off the site (e.g. while its video isn't ready). Remove the flag to show it.
  hidden?: boolean;
  // Shown on the homepage "Latest projects" row, in array order.
  latest?: boolean;
  homeDescription?: string;
  detail?: {
    eyebrow: string;
    client: string;
    year: string;
    role?: string;
    brief?: string;
    approach?: string;
    whereItRan?: string;
    stills?: { src: string; alt: string }[];
  };
}

const allProjects: Project[] = [
  {
    slug: "social-media-content",
    image: "social-media-content-samples",
    title: "Social Media Content",
    category: "Brand Film",
    format: "Monthly plans",
    description: "Polished short-form vertical videos for brands, made monthly. See recent samples and plans.",
    alt: "Three stills from our social videos: Michael drinking celery juice, Julie Gonzales cheering at Denver Pride, and a young boy in a Vote Yes on 1A ad",
    pageUrl: "/content",
  },
  {
    slug: "brighter-start-yes-on-1a",
    image: "brighter-start-yes-on-1a",
    title: "Brighter Start Boulder County - Yes on 1A",
    category: "Campaign",
    format: "Commercial",
    duration: "0:30",
    description: "A testimonial-based commercial with real parents in support of ballot measure 1A.",
    alt: "A smiling young boy in a classroom, with a Vote Yes on 1A graphic",
    vimeoId: "BYp00vd4J4ixA602pzk5jRGxXHlJcdSuxcAXYEJL02fdAo",
    latest: true,
  },
  {
    slug: "seligman-for-ag",
    title: "Seligman for AG",
    category: "Campaign",
    format: "Commercial",
    duration: "0:30",
    description:
      "A 30-second spot for David Seligman’s campaign for Colorado Attorney General in the 2026 Democratic primary.",
    homeDescription: "A 30-second spot for David Seligman’s 2026 campaign for Colorado Attorney General.",
    alt: "David Seligman on courthouse steps with the Seligman for Attorney General logo",
    vimeoId: "orZvPJvc8h9qaqKvyfcEOI8qOgHNsqCNdilPeXtp01lo",
    thumbnail: "/lovable-uploads/seligman-thumb.jpg",
    image: "seligman-for-ag-steps",
    hasPage: true,
    latest: true,
    detail: {
      eyebrow: "Campaign · Commercial",
      client: "David Seligman for Attorney General",
      year: "2026",
    },
  },
  {
    slug: "california-center-for-sustainable-energy",
    image: "california-center-for-sustainable-energy",
    title: "California Center for Sustainable Energy",
    category: "Brand Film",
    format: "Explainer",
    duration: "1:32",
    description:
      "A short explainer video about the services provided by the sustainability non-profit based in San Diego, California.",
    alt: "Still from the California Center for Sustainable Energy explainer",
    vimeoId: "wyN3UizlTLXE7RtPbom5837xfD4I8OMv6vS561g1qMQ",
  },
  {
    slug: "gonzales-for-senate",
    title: "Gonzales for Senate",
    category: "Campaign",
    format: "Social series",
    description: "Short, vertical, documentary-style promotional videos made for organic social media impact.",
    homeDescription: "Short, vertical, documentary-style videos made for organic social impact.",
    alt: "Julie Gonzales supporters marching with campaign signs",
    vimeoId: "Y89iaVSgzLmENV016bNbkwZWi200c5BO5lOPo01iN6pfco",
    thumbnail: "/lovable-uploads/gonzales-thumb.jpg",
    image: "gonzales-for-senate",
    subVideos: [
      { vimeoId: "iQ8i02gN400sSD0276bF4YN7B3oZxa8ruUFuD5qjD3Q5hQ", title: "Gonzales for Senate - Vol. 3", duration: "0:34", thumbnail: "/img/gonzales-sub3.webp" },
      { vimeoId: "Y89iaVSgzLmENV016bNbkwZWi200c5BO5lOPo01iN6pfco", title: "Gonzales for Senate - Vol. 1", duration: "0:49", thumbnail: "/img/gonzales-sub1.webp" },
      { vimeoId: "bXR02NXqsh4VaNU1QytelwB233W49Dqm8C74g7Jj00J4U", title: "Gonzales for Senate - Vol. 2", duration: "0:30", thumbnail: "/img/gonzales-sub2.webp" },
    ],
    hasPage: true,
  },
  {
    slug: "awaken-school",
    title: "Awaken School",
    category: "Brand Film",
    format: "Promo",
    duration: "1:45",
    description:
      "A promotional film for the Spiritual and Successful workshop with Rachael Jayne Groover in Loveland, Colorado.",
    homeDescription: "A promotional film for the Spiritual and Successful workshop in Loveland, Colorado.",
    alt: "Speaker addressing a cheering workshop audience",
    vimeoId: "TYqwe8d5eGkEI01QgRUkI4CsZEcqjgzNo1JTC3NHmS8Y",
    thumbnail: "/lovable-uploads/awaken-school-thumb.jpg",
    image: "awaken-school",
    hasPage: true,
    latest: true,
  },
  {
    slug: "fracking-the-system",
    image: "fracking-the-system",
    title: "Fracking the System",
    category: "Documentary",
    format: "Feature documentary",
    description: "An award-winning investigative documentary about the oil and gas industry in Colorado.",
    alt: "Still from the Fracking the System trailer",
    youtubeId: "T-azhfhG0H0",
    externalUrl: "https://www.frackingthesystem.com/",
    externalLabel: "Watch the full film",
    hasPage: true,
  },
  {
    slug: "yes-on-7a",
    image: "yes-on-7a",
    title: "Yes on 7A",
    category: "Campaign",
    format: "Testimonials",
    duration: "1:32",
    description:
      "A sample of testimonial videos made for Strong Start Bright Future’s Yes on 7A campaign in Colorado’s Roaring Fork Valley.",
    alt: "Testimonial from the Yes on 7A campaign",
    vimeoId: "1122992265/e830dc73f5",
    thumbnail: "/lovable-uploads/yes-on-1a-thumb.png",
    // Hidden 2026-12-29: the Vimeo video stopped working and no 1:32 export has turned up to move to Mux yet.
    hidden: true,
  },
  {
    slug: "quotethat",
    image: "quotethat",
    title: "QuoteThat",
    category: "Brand Film",
    format: "Web commercial",
    duration: "0:39",
    description: "A web commercial for a family-oriented mobile app founded in Boulder, Colorado.",
    alt: "Still from the QuoteThat web commercial",
    vimeoId: "NMCrQYKuxsNLLGNYZOpl29497kSyGjGVRXWWTTShgoA",
  },
  {
    slug: "transformative-solutions",
    image: "transformative-solutions",
    title: "Transformative Solutions",
    category: "Brand Film",
    format: "Promo",
    duration: "3:50",
    description:
      "An extended promotional video explaining the approach and dynamic offerings of a Boulder-based business coaching company.",
    alt: "Still from the Transformative Solutions promotional video",
    vimeoId: "J1CgVJrpcf1K02bofiInCE6EwAShtDpTmJFbRX8H4rgU",
  },
  {
    slug: "vmix-media",
    image: "vmix-media",
    title: "VMIX Media",
    category: "Brand Film",
    format: "Explainer",
    duration: "1:50",
    description: "An explainer video for a white-label video distribution startup based in Del Mar, California.",
    alt: "Still from the VMIX Media explainer",
    vimeoId: "YumWypIQt1FJ5GlIXguYQFyVGhgCXPo9q01qALUeMEZo",
  },
  {
    slug: "the-patchwork-school",
    image: "the-patchwork-school",
    title: "The Patchwork School",
    category: "Brand Film",
    format: "Virtual tour",
    duration: "4:31",
    description: "A virtual tour for an innovative school based in Louisville, Colorado.",
    alt: "Still from The Patchwork School virtual tour",
    vimeoId: "rcDlb556tlAnCYnwCSIXbS01wolzzMHHuO0201VchhgVbQ",
  },
  {
    slug: "towards-animism",
    image: "towards-animism",
    title: "Towards Animism",
    category: "Documentary",
    format: "Short documentary",
    duration: "3:28",
    description: "A short promotional documentary for land-based workshops by herbalist Kat Mackinnon.",
    alt: "Still from Towards Animism",
    youtubeId: "Zx8nrOw0xLI",
    thumbnail: "/lovable-uploads/towards-animism-thumb.png",
  },
  {
    slug: "earthaven-ecovillage",
    image: "earthaven-ecovillage",
    title: "Earthaven Ecovillage",
    category: "Documentary",
    format: "Short documentary",
    duration: "7:23",
    description: "An overview of a permaculture-based ecovillage outside of Asheville, North Carolina.",
    alt: "Still from the Earthaven Ecovillage film",
    youtubeId: "ybFE15LM1h8",
  },
  {
    slug: "elephant-collective",
    image: "elephant-collective",
    title: "Elephant Collective",
    category: "Documentary",
    format: "Short documentary",
    duration: "5:28",
    description: "A portrait of a musician incubation program in Boulder, Colorado.",
    alt: "Still from the Elephant Collective film",
    vimeoId: "MP5I017y4DkmErxDnp7Hpqbq02zOVHtgMAhEOoIcZ8EqM",
  },
  {
    slug: "advocates-for-injured-athletes",
    image: "advocates-for-injured-athletes",
    title: "Advocates for Injured Athletes",
    category: "Documentary",
    format: "Short documentary",
    duration: "5:11",
    description: "The origin story of a youth sports safety non-profit based in San Diego, California.",
    alt: "Still from the Advocates for Injured Athletes film",
    vimeoId: "IAj894F01o8ZfQmCVJFmKZl4vsgkr3mTAhlB5LUnLA2A",
  },
  {
    slug: "the-blind-cafe",
    image: "the-blind-cafe",
    title: "The Blind Cafe",
    category: "Documentary",
    format: "Short documentary",
    duration: "1:56",
    description: "A unique dining experience in darkness.",
    alt: "Still from The Blind Cafe film",
    vimeoId: "URJbjE72U00WNYoJR7BJMdP4XL01Do5fYE7LIySlPH828",
  },
  {
    slug: "the-linkery-ethan-and-steph",
    image: "the-linkery-ethan-and-steph",
    title: "The Linkery’s Ethan and Steph",
    category: "Documentary",
    format: "Short documentary",
    duration: "3:08",
    description: "The story of cask beer at a farm-to-table restaurant in San Diego, California.",
    alt: "Still from The Linkery’s Ethan and Steph",
    vimeoId: "VrWaz62S9G01lGhmpBEbtqcn6CJWVTsndE00p4JAqDQkg",
  },
  {
    slug: "the-linkery-max",
    image: "the-linkery-max",
    title: "The Linkery’s Max",
    category: "Documentary",
    format: "Short documentary",
    duration: "2:55",
    description:
      "A chef’s passion for house-made everything at a farm-to-table restaurant in San Diego, California.",
    alt: "Still from The Linkery’s Max",
    vimeoId: "fiIRmIbFc62rdqME57xYgiqhSxm6Y6Dp7MySmmRbO01k",
  },
  {
    slug: "the-linkery-ian",
    image: "the-linkery-ian",
    title: "The Linkery’s Ian",
    category: "Documentary",
    format: "Short documentary",
    duration: "2:51",
    description:
      "Hand-made bread and community connection at a farm-to-table restaurant in San Diego, California.",
    alt: "Still from The Linkery’s Ian",
    vimeoId: "tq2mHMs9Le7vUcbFz700mesEx4s0102NRESPvnQhwPu01mM",
  },
  {
    slug: "the-great-monarch-migration",
    image: "the-great-monarch-migration",
    title: "Jeff and Paige: The Great Monarch Migration",
    category: "Music & Dance",
    format: "Music video",
    duration: "5:47",
    description: "Official music video celebrating the wonder of the monarch butterfly migration.",
    alt: "Still from The Great Monarch Migration music video",
    youtubeId: "rifROuVgc50",
  },
  {
    slug: "ayla-nereo-tightrope-walker",
    image: "ayla-nereo-tightrope-walker",
    title: "Ayla Nereo: Tightrope Walker at Red Rocks",
    category: "Music & Dance",
    format: "Promo",
    duration: "1:00",
    description: "Promotional video for Ayla Nereo’s performance at Red Rocks Amphitheatre.",
    alt: "Ayla Nereo performing at Red Rocks",
    vimeoId: "KyG5b56cD8oNySQd7N9sOm19c4wybY027WFTXRdA012F00",
  },
  {
    slug: "polish-ambassador-red-rocks",
    image: "polish-ambassador-red-rocks",
    title: "The Polish Ambassador ft. Ayla Nereo at Red Rocks",
    category: "Music & Dance",
    format: "Live performance",
    duration: "1:00",
    description: "Live performance footage of Polish Ambassador featuring Ayla Nereo at Red Rocks.",
    alt: "The Polish Ambassador and Ayla Nereo on stage at Red Rocks",
    vimeoId: "WzB00PUq6WV3ZK5rgh1gPv01l01mY2Yo9u00QdCwCRKovb00",
  },
  {
    slug: "changing-of-the-light",
    hidden: true,
    image: "changing-of-the-light",
    title: "Changing of the Light",
    category: "Music & Dance",
    format: "Acroyoga",
    duration: "2:33",
    description: "A beautiful acroyoga performance capturing movement and connection.",
    alt: "Acroyoga performers in Changing of the Light",
    vimeoId: "jRjQYEKKqikTJgAYH9dWm20102PLvUZbDcLzhFAQHl01gM",
  },
  {
    slug: "jeacey-adams-hooping",
    hidden: true,
    image: "jeacey-adams-hooping",
    title: "Jeacey Adams Hooping in Paonia",
    category: "Music & Dance",
    format: "Flow arts",
    duration: "1:36",
    description: "Flow arts performance filmed in the scenic landscape of Paonia, Colorado.",
    alt: "Jeacey Adams hooping in Paonia, Colorado",
    vimeoId: "487005355",
  },
];

export const projects = allProjects.filter((p) => !p.hidden);

export const projectMeta = (p: Project) => (p.duration ? `${p.format} · ${p.duration}` : p.format);

// Vimeo ids are numeric ("id" or "id/hash"); anything else in `vimeoId` is a Mux playback ID.
export const isMuxId = (id?: string) => !!id && !/^\d+(\/\w+)?$/.test(id);

export const projectThumbnail = (p: Pick<Project, "thumbnail" | "vimeoId" | "youtubeId">) => {
  if (p.thumbnail) return p.thumbnail;
  if (isMuxId(p.vimeoId)) return `https://image.mux.com/${p.vimeoId}/thumbnail.jpg?time=0`;
  if (p.vimeoId) return `https://vumbnail.com/${p.vimeoId.split("/")[0]}.jpg`;
  if (p.youtubeId) return `https://img.youtube.com/vi/${p.youtubeId}/maxresdefault.jpg`;
  return undefined;
};

// The image a project's card shows, used as the player's poster so the video opens on the same picture.
export const projectPoster = (p: Pick<Project, "image" | "thumbnail" | "vimeoId" | "youtubeId">) =>
  p.image ? `/img/${p.image}-1600.jpg` : projectThumbnail(p);

// Mux's hosted player in our brand red, opening on `poster` (site path or URL) when given.
export const muxEmbedUrl = (playbackId: string, opts: { title?: string; poster?: string } = {}) => {
  const q = new URLSearchParams({ autoplay: "true", "accent-color": "#DC2626" });
  if (opts.poster) q.set("poster", new URL(opts.poster, window.location.origin).href);
  else q.set("poster-time", "0");
  if (opts.title) q.set("metadata-video-title", opts.title); // names the video in Mux Data's view stats
  return `https://player.mux.com/${playbackId}?${q}`;
};

export const videoEmbedUrl = (v: { vimeoId?: string; youtubeId?: string }) => {
  if (isMuxId(v.vimeoId)) return muxEmbedUrl(v.vimeoId as string);
  if (v.vimeoId) {
    // Unlisted Vimeo videos are stored as "id/hash".
    const [id, hash] = v.vimeoId.split("/");
    return `https://player.vimeo.com/video/${id}?${hash ? `h=${hash}&` : ""}autoplay=1`;
  }
  if (v.youtubeId) return `https://www.youtube.com/embed/${v.youtubeId}?autoplay=1`;
  return undefined;
};

export const latestProjects = projects.filter((p) => p.latest);
export const projectPages = projects.filter((p) => p.hasPage);
export const getProject = (slug?: string) => projects.find((p) => p.slug === slug);

export interface Service {
  num: string;
  id: string; // anchor on /services
  title: string;
  desc: string;
  includes: { title: string; desc: string }[];
  // Optional link to matching work in the portfolio.
  work?: { label: string; category: Category };
}

export const services: Service[] = [
  {
    num: "01",
    id: "brand-films",
    title: "Commercial & Brand Films",
    desc: "Compelling brand stories and campaigns that connect purpose-driven organizations with their audiences.",
    includes: [
      { title: "Brand & Commercial Films", desc: "Cinematic promotional videos, testimonials, and brand films for businesses across the Boulder-Denver corridor and beyond." },
      { title: "Political Campaign Videos", desc: "Paid broadcast ads and organic social content for political campaigns. Fast turnaround, compliance-ready, and built to persuade." },
      { title: "Social Media Video", desc: "Short-form vertical and horizontal video optimized for Instagram, Facebook, YouTube, and TikTok. Authentic storytelling in the format your audience consumes." },
    ],
    work: { label: "See brand film work", category: "Brand Film" },
  },
  {
    num: "02",
    id: "documentary",
    title: "Documentary Production",
    desc: "Award-winning documentaries that inform, mobilize and create lasting impact on the issues that matter most.",
    includes: [
      { title: "Pre-Production Planning", desc: "Strategic planning, location scouting, and creative development to ensure your vision comes to life." },
      { title: "On-Site Production", desc: "Professional crew, equipment, and coordination for seamless filming." },
      { title: "Production Management", desc: "End-to-end project management keeping everything on schedule and on budget." },
      { title: "Location Management", desc: "Securing permits, coordinating logistics, and managing all on-location needs." },
    ],
    work: { label: "See documentary work", category: "Documentary" },
  },
  {
    num: "03",
    id: "post-production",
    title: "Post-Production",
    desc: "Expert editing, color grading and finishing that elevates your story to its fullest potential.",
    includes: [
      { title: "Video Editing", desc: "Thoughtful editing that shapes raw footage into compelling narratives." },
      { title: "Color Grading", desc: "Professional color correction and grading to enhance the visual tone and mood." },
      { title: "Sound Design & Mixing", desc: "Audio post-production including mixing, sound effects, and music selection." },
      { title: "Motion Graphics", desc: "Custom graphics, titles, and animation to enhance your story." },
    ],
  },
  {
    num: "04",
    id: "aerial-drone",
    title: "Aerial & Drone",
    desc: "Stunning aerial cinematography that adds breathtaking perspective and production value.",
    includes: [
      { title: "Aerial Cinematography", desc: "Stunning aerial shots that add scale and perspective to your story." },
      { title: "Location Surveys", desc: "Aerial reconnaissance and site surveys for planning and documentation." },
      { title: "Real Estate & Property", desc: "Showcase properties and landscapes from unique aerial perspectives." },
      { title: "Licensed FAA Pilots", desc: "Fully certified and insured commercial drone operations." },
    ],
  },
];

export const processSteps = [
  { num: "01", title: "Listen", desc: "We start with your mission, audience and goals, and the one thing the film has to make people feel." },
  { num: "02", title: "Shape", desc: "Story, script and shot plan, built around real people and the strongest version of your message." },
  { num: "03", title: "Shoot", desc: "A lean, collaborative crew on location, with aerial and drone work when the story calls for it." },
  { num: "04", title: "Finish", desc: "Edit, color and sound, plus cutdowns for every platform your audience is on." },
];

export const testimonials = {
  // Large pull quote on Home. `emphasis` is the phrase set in red italic.
  featured: {
    text: "Their high-level production quality, paired with a mission-driven approach, makes them stand out as an exceptional team to work with.",
    emphasis: "exceptional team",
    who: "Peder Rottiger",
  },
  cards: [
    {
      text: "Brian is super talented. He provided video support for my campaign, and he was creative, got stuff done fast, and really easy to work with.",
      who: "David Seligman, Seligman for Attorney General",
    },
    {
      text: "He has a quick turnaround time while maintaining high quality work. He is also very easy to work with, with an affable and engaging personality that helps navigating even the most stressful situations.",
      who: "Jonathan Marcantoni",
    },
    {
      text: "Brian was super easy to work with. Always prompt and clear communication, fun to work with at the event, and fast and professional delivery of the final video production.",
      who: "Tez Steinberg",
    },
    {
      text: "Brian is awesome to work with, great ideas, very efficient and works hard to make the project a success.",
      who: "Kaycee Headrick, Brighter Start Boulder County",
    },
    {
      text: "I’ve known and worked with Brian for close to a decade, and I would highly recommend him for your next video project. He’s got a great creative vision and a knack for storytelling.",
      who: "Daniel Herman",
    },
    {
      text: "He elevated our project to levels I didn’t think possible.",
      who: "Daniel Smith, T.O.L.D.",
    },
  ],
  contact: {
    text: "If you want a creative partner who leads with integrity, clarity and genuine storytelling talent, Earth Dog Films is an easy recommendation.",
    who: "Peder Rottiger",
  },
};

export const clients = [
  { src: "/lovable-uploads/client-logo-seligman-for-ag.png", alt: "Seligman for Attorney General" },
  // scale: optional size adjustment for logos that look small next to the others.
  { src: "/lovable-uploads/client-logo-gonzales.png", alt: "Julie Gonzales for Senate", scale: 1.25 },
  { src: "/lovable-uploads/client-logo-7a.png", alt: "Vote Yes on 7A" },
  { src: "/lovable-uploads/client-logo-blind-cafe.png", alt: "The Blind Cafe" },
  { src: "/lovable-uploads/client-logo-center-sustainable-energy.png", alt: "Center for Sustainable Energy" },
  { src: "/lovable-uploads/client-logo-earthaven-ecovillage.png", alt: "Earthaven Ecovillage" },
  { src: "/lovable-uploads/client-logo-patchwork-school.png", alt: "The Patchwork School" },
  { src: "/lovable-uploads/client-logo-sacred-sons.png", alt: "Sacred Sons" },
  { src: "/lovable-uploads/client-logo-transformative-solutions.png", alt: "Transformative Solutions" },
  { src: "/lovable-uploads/client-logo-relationship-school.png", alt: "The Relationship School" },
  { src: "/lovable-uploads/client-logo-quotethat.png", alt: "quoteThat" },
  { src: "/lovable-uploads/client-logo-ecpac.png", alt: "ECPAC Adams County" },
];

export const projectTypes = ["Campaign video", "Brand film", "Documentary", "Post-production", "Aerial & drone"];

export const budgetRanges = ["$5,000 – $10,000", "$10,000 – $20,000", "$20,000 – $35,000", "$35,000+", "Let’s discuss"];
