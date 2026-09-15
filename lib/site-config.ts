export const siteConfig = {
  name: "Richard Tetteh Omar",
  role: "Data Science & AI Student · Full-Stack Developer",
  tagline:
    "Level 200 Data Science & AI student at Open University of Kenya, building real-world AI, automation, and web projects.",
  // TODO: set this to the real production URL once it's known (the Vercel
  // deployment URL or a custom domain). Left unset on purpose — do not fill
  // this with an invented/unowned domain. Every consumer below (metadata,
  // canonical link, sitemap, robots.txt, JSON-LD) checks for this and
  // omits the URL-dependent field entirely while it's undefined.
  url: undefined as string | undefined,
  email: "richardomar095@gmail.com",
  location: "Ghana",
  links: {
    github: "https://github.com/richTomar",
    linkedin: "https://www.linkedin.com/in/richard-omar-312785426",
    resume: "/resume.pdf",
    // wa.me link built from +233 53 635 8357. The raw number is intentionally
    // never rendered as visible text anywhere on the public site — it only
    // appears here, folded into this URL, and separately in the resume PDF.
    whatsapp: "https://wa.me/233536358357",
  },
} as const;
