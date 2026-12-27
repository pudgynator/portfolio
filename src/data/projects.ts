export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  index: string;
  title: string;
  kind: string;
  summary: string;
  points: string[];
  stack: string[];
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    id: "chat",
    index: "01",
    title: "Messaging app",
    kind: "Full-stack",
    summary:
      "A Telegram-inspired chat split across two repositories: a React client and an Express API. People register, add contacts by phone number, and talk in direct or group chats.",
    points: [
      "Sign-up and login with JWT, hashed passwords, and protected routes",
      "Contact list, one-to-one chats, and group chats with editable names",
      "Instant messages, relative timestamps, search, and a profile page",
      "Responsive layout with a sidebar that works on a phone",
    ],
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "JWT",
    ],
    links: [
      { label: "Live site", href: "https://chat-bot-pudge.vercel.app/" },
      { label: "Client repo", href: "https://github.com/pudgynator/Chat-bot" },
      { label: "Server repo", href: "https://github.com/pudgynator/chat-server" },
    ],
  },
  {
    id: "face-search",
    index: "02",
    title: "Face recognition",
    kind: "Full-stack",
    summary:
      "A web app that finds every photo of one person in a collection. Upload a photo of a face and it returns the matching photos, ranked by similarity.",
    points: [
      "A Python service detects faces and turns each one into a 512-number embedding with the EdgeFace model",
      "Embeddings are stored in PostgreSQL with pgvector and compared by cosine similarity",
      "The similarity threshold is adjustable in the interface, without running the search again",
      "Deployed on Cloudflare: a Worker handles login and wakes a container that sleeps when idle",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "PyTorch",
      "PostgreSQL + pgvector",
      "Cloudflare Workers",
      "R2",
    ],
    links: [
      { 
        label: "Live demo (login on request)", 
        href: "https://face-search.mariadobrydnyk.com" 
      },
      { 
        label: "Repository", 
        href: "https://github.com/pudgynator/face-search" 
      },
    ],
  },
  {
    id: "habit-tracker",
    index: "03",
    title: "Habit tracker",
    kind: "Frontend",
    summary:
      "A small app for keeping daily habits. You add a habit, mark the days you kept it, and watch streaks and a contribution calendar fill in.",
    points: [
      "Create, complete, and delete habits",
      "Contribution calendar and completion streaks",
      "Week-by-week navigation and a history of each habit",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "date-fns", "Vite"],
    links: [
      {
        label: "Live site",
        href: "https://habit-tracker.dobrydnyk-m.workers.dev/",
      },
      {
        label: "Repository",
        href: "https://github.com/pudgynator/habit-tracker",
      },
    ],
  },
  {
    id: "ws-chat",
    index: "04",
    title: "WebSocket chat",
    kind: "Full-stack",
    summary:
      "A lighter chat for practicing a persistent socket. Join with a username and messages show up immediately, along with who is typing and who just arrived.",
    points: [
      "Real-time messages over WebSocket, with a live connection status",
      "Typing indicator, online count, and join or leave notices",
      "Duplicate usernames get a suffix; messages stay in memory on the server",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Express", "ws"],
    links: [
      {
        label: "Repository",
        href: "https://github.com/pudgynator/react-express-ws-chat",
      },
    ],
  },
  {
    id: "nexcent",
    index: "05",
    title: "Nexcent",
    kind: "Landing page",
    summary:
      "A practice site for Forma, an architecture and interior studio. The page walks through services, projects, and how a job moves from the first call to a finished space.",
    points: [
      "Services, a project slider, work stages, and a gallery",
      "A catalog request and a contact form",
      "Static HTML, CSS, and JavaScript, published on GitHub Pages",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    links: [
      { label: "Live site", href: "https://pudgynator.github.io/nexcent/" },
      { label: "Repository", href: "https://github.com/pudgynator/nexcent" },
    ],
  },
  {
    id: "solus",
    index: "06",
    title: "Solus",
    kind: "Landing page",
    summary:
      "A landing page for a mental well-being service. Visitors can see how to find a therapist, look through programs, and send a message.",
    points: [
      "How it works, services, testimonials, resources, and an FAQ",
      "Contact details and a message form",
      "On a small screen the header becomes a menu and the columns stack",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    links: [
      { label: "Live site", href: "https://pudgynator.github.io/solus/" },
      { label: "Repository", href: "https://github.com/pudgynator/solus" },
    ],
  },
];
