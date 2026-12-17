export const profile = {
  role: "Frontend Developer",
  email: "onchetrit@gmail.com",
  linkedin: "https://www.linkedin.com/in/on-chetrit/",
  github: "https://github.com/OnChetrit",
};
export const projects = [
  {
    name: "Wayfare",
    category: "Travel planner",
    image: "wayfare",
    repo: "Wayfare",
    live: "https://wayfare-journey.vercel.app/",
    summary:
      "I built Wayfare around a map so you can see how far apart your stops are while you plan each day.",
    stack: ["Next.js", "TypeScript", "Supabase", "Google Maps"],
  },
  {
    name: "Snippet Studio",
    category: "Developer tools",
    image: "snippet-studio",
    repo: "snippet-generator",
    live: "https://onchetrit.github.io/snippet-generator/",
    summary:
      "I wanted to see what a VS Code snippet would produce before saving it. Snippet Studio puts the editor and the live result side by side.",
    stack: ["React", "TypeScript", "Monaco Editor", "Sass"],
  },
  {
    name: "Looper",
    category: "Audio mixer",
    image: "looper",
    repo: "looper",
    live: "https://onchetrit.github.io/looper/",
    summary:
      "I used the Web Audio API to keep loops in sync while you bring tracks in and out of the mix.",
    stack: ["React", "Web Audio API", "Canvas API"],
  },
];
export const sections = ["Home", "Work", "About", "Side B", "Contact"];
