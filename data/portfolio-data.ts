export interface TimelineItem {
  /** Optional stable id for hash links (e.g. #fetch2gmail). Lowercase, URL-safe. */
  id?: string;
  date: string;
  title: string;
  richContent: {
    description?: string;
    bullets?: string[];
    technologies?: string[];
    links?: {
      text: string;
      url: string;
    }[];
    images?: {
      src: string;
      alt: string;
      caption?: string;
    }[];
    videoUrl?: string;
    videoTitle?: string;
    videoCaption?: string;
    recursiveIframe?: {
      url: string;
      title: string;
      caption?: string;
      placeholderImage?: string;
    };
  };
}

export const timelineData: TimelineItem[] = [
  {
    id: "curioseed-family-hackathon",
    date: "Nov 2026",
    title: "Participation in Curioseed's Family Hackathon",
    richContent: {
      description:
        "Halifax's first family hackathon, hosted by CurioSeed at Volta — kids (ages 7–15) as CEOs and parents as interns. My daughter Fiona was CEO and I was the intern. We built \"I cooked this\", a field kit for the imaginary job of Pantry Rescue Chef: inventory what's already in the cupboards, respect household allergens, and turn those ingredients into real meals so less food gets wasted. Everything runs in the browser with localStorage (no auth or database), recipe search via Spoonacular with a 1-hour cache and demo fallbacks when quota runs out, plus missions, career levels, streaks, and badges for the pitch.",
      bullets: [
        "Allergen profile saved locally and applied to every Spoonacular search, with conflicting ingredients dimmed or blocked",
        "Pantry inventory of ~160 ingredients across categories, with local filter and chip selection",
        "Recipe rescue using Spoonacular findByIngredients + informationBulk (6 results per search), plus fallback demo recipes on API failure or quota exhaustion",
        "Cupboard missions that pick three allergen-safe ingredients (at most one spice/condiment) for a challenge rescue",
        "Career progress with points, streaks, levels, and badges unlocked by cooking and completing missions",
      ],
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS v4",
        "shadcn/ui",
        "Spoonacular API",
        "localStorage",
        "pnpm",
        "Vercel",
      ],
      links: [
        {
          text: "View Project",
          url: "https://github.com/threehappypenguins/icookedthis",
        },
        {
          text: "View Website",
          url: "https://icookedthis.poulinfam.com/",
        },
        {
          text: "Hackathon Site",
          url: "https://curioseed-ai.com/halifax-family-hackathon.html",
        },
        {
          text: "Event Page",
          url: "https://luma.com/81gujx6h?tk=z5sywD",
        },
      ],
      images: [
        {
          src: "/portfolio/2026-11-28-curioseed-family.jpg",
          alt: "My daughter Fiona and I at the Halifax Family Hackathon in front of the CurioSeed event slide",
          caption: "Team Photo — my daughter Fiona (CEO) and I (intern)",
        },
      ],
    },
  },
  {
    id: "moodle-plugins",
    date: "Sep 2026 — Present",
    title: "Moodle Plugins",
    richContent: {
      description:
        "I write and maintain three free, GPL-licensed Moodle plugins, published on the Moodle Marketplace, for the day-based homeschool courses I run. Day sections and the Homeschool dashboard work as a pair: courses are laid out as numbered days, and a parent or teacher can plan, shift, and review those days across courses. Transparent text is a TinyMCE plugin for lesson content that stays in the document (selectable, and readable by assistive technology) while remaining hidden on the page until it is highlighted.",
      bullets: [
        "Day sections (format_daysections) is a course format based on Topics. Sections are named Day 1, Day 2, Day 3, and so on, with a prefix that can be set site-wide or per course. Section 0 stays General, and editing and navigation match Topics, including indentation and linear navigation.",
        "Homeschool dashboard (local_homeschool) is a parent and teacher dashboard for Day sections courses. It lists children, courses, and timeline reminders; opens a day page that reviews activities across courses for a given day; sets or clears reminder dates in bulk; shifts a schedule forward or back with a preview and undo; and adds or deletes activities from the day view.",
        "Transparent text (tiny_transparent) marks selected text as transparent in any TinyMCE field, from the toolbar (after italic), the Format menu, or Ctrl+M / Cmd+M. While editing, the text stays faintly visible with a dotted underline. On the site it is fully hidden, including nested links or coloured spans. Access is controlled by the tiny/transparent:use capability.",
      ],
      technologies: [
        "PHP",
        "Moodle",
        "TinyMCE",
        "Mustache",
        "PHPUnit",
        "Behat",
        "GitHub Actions",
      ],
      links: [
        {
          text: "Day sections on GitHub",
          url: "https://github.com/threehappypenguins/moodle-format_daysections",
        },
        {
          text: "Day sections on Moodle Marketplace",
          url: "https://marketplace.moodle.com/plugins/format_daysections",
        },
        {
          text: "Homeschool dashboard on GitHub",
          url: "https://github.com/threehappypenguins/moodle-local_homeschool",
        },
        {
          text: "Homeschool dashboard on Moodle Marketplace",
          url: "https://marketplace.moodle.com/plugins/local_homeschool",
        },
        {
          text: "Transparent text on GitHub",
          url: "https://github.com/threehappypenguins/moodle-tiny_transparent",
        },
        {
          text: "Transparent text on Moodle Marketplace",
          url: "https://marketplace.moodle.com/plugins/tiny_transparent",
        },
      ],
    },
  },
  {
    id: "sprint-scholars",
    date: "Mar 2026 — Present",
    title: "SPRINT Scholars Award (ABStrack)",
    richContent: {
      description:
        "ABStrack is a health symptom tracking application designed to help users log, monitor, and identify patterns in recurring symptoms over time. Originally started prior to formal training, the project has been restarted as a full-stack rebuild using modern tooling and architecture, with a focus on scalability, clean design, data-driven insights, secure data, and accessibility.\n\nThis project is supported by the SPRINT Scholars Award, a competitive applied research fund awarded by Nova Scotia Community College (NSCC). The SPRINT Scholars program supports high-achieving students leading in-depth research initiatives aligned with the United Nations Sustainable Development Goals, with the 2025-2026 theme focused on Health and Well-Being (SDG #3). The award provides funding for student-led projects that address real-world challenges in Nova Scotia through applied research and innovation. I was awarded this funding to support the development of ABStrack as a research-driven health technology project.",
      technologies: [
        "TypeScript",
        "Tailwind",
        "Nx Monorepo",
        "pnpm",
        "Next.js",
        "Supabase",
        "PowerSync"
      ],
      links: [
        {
          text: "View Website",
          url: "https://abstrack.org/",
        },
        {
          text: "View Project",
          url: "https://github.com/threehappypenguins/ABStrack",
        },
        {
          text: "SPRINT Scholars Award Info",
          url: "https://www.nscc.ca/appliedresearch/research-news/research-stories/stories/sprint-fund-microgrants-for-student-and-faculty.asp",
        },
      ],
    },
  },
  {
    id: "videosphere",
    date: "Mar 2026 — Present",
    title: "VideoSphere",
    richContent: {
      description:
        "VideoSphere is started as a collaborative class project (myself + 3 other developers) built with Next.js and Appwrite that streamlines multi-platform video distribution. I have since adopted it as my own personal project and converted the app to use MongoDB instead, which was my original vision for the project. VideoSphere is fully free and open source, and users can spin up an instance in Docker. The application allows users to upload a video once, temporarily storing it in Cloudflare R2, and automatically distributing it to multiple video platforms such as YouTube, Vimeo, Facebook, and Sermon Audio. Once the distribution process is complete, the video is securely removed from R2 to avoid storage costs and improve efficiency. I later added live audio translation for worship services: the operator streams audio from the dashboard (browser mic or RTMP), and congregants open a shareable listen page — no login — to follow real-time captions and optional spoken translation in their language.",
      bullets: [
        "Uploads to Cloudflare R2 and distributes to multiple platforms, including backup to Google Drive and SFTP or SMB",
        "Schedules livestreams to YouTube and handles multiple livestream scheduling, automatically changing stream keys",
        "If a livestream was done and a video was not recorded, VideoSphere can import the livestream from YouTube using yt-dlp, trim using ffprobe to display keyframes and ffmpeg to re-encode the small bit at the beginning/end with the rest as copy",
        "Live-translates for church congregants using streaming STT, caption translation, and optional Google Cloud TTS, pinning new captions mid-screen so the live line stays in view",
        "Classifies owner audio in real time to distinguish speech from singing/music, suppressing lyrical captions and showing a localized music marker (e.g. ♪ Music ♪) instead of garbled lyrics",
      ],
      technologies: [
        "TypeScript",
        "Tailwind",
        "Next.js",
        "pnpm",
        "MongoDB",
        "Cloudflare R2",
        "OAuth",
        "yt-dlp",
        "ffprobe",
        "ffmpeg",
        "Deepgram",
        "Google Cloud Translation",
        "Google Cloud TTS",
        "Vitepress",
      ],
      links: [
        {
          text: "View Project",
          url: "https://github.com/threehappypenguins/VideoSphere",
        },
        {
          text: "Documentation",
          url: "https://videosphere.sarahpoulin.ca/",
        },
        {
          text: "Docker Images",
          url: "https://hub.docker.com/r/threehappypenguins/videosphere",
        },
      ],
      images: [
        {
          src: "/portfolio/videosphere-01.png",
          alt: "dashboard",
          caption: "Dashboard",
        },
        {
          src: "/portfolio/videosphere-02.png",
          alt: "mobile dashboard",
          caption: "Mobile Dashboard",
        },
        {
          src: "/portfolio/videosphere-03.png",
          alt: "mobile menu",
          caption: "Mobile Menu",
        },
        {
          src: "/portfolio/videosphere-04.png",
          alt: "mobile sidebar menu",
          caption: "Mobile Sidebar Menu",
        },
        {
          src: "/portfolio/videosphere-05.png",
          alt: "connections page",
          caption: "Connections Page",
        },
        {
          src: "/portfolio/videosphere-06.png",
          alt: "mobile connections page",
          caption: "Mobile Connections Page",
        },
        {
          src: "/portfolio/videosphere-07.png",
          alt: "upload draft details",
          caption: "Upload Draft Details",
        },
        {
          src: "/portfolio/videosphere-08.png",
          alt: "mobile upload draft details",
          caption: "Mobile Upload Draft Details",
        },
        {
          src: "/portfolio/videosphere-09.png",
          alt: "upload draft file picker",
          caption: "Upload Draft File Picker",
        },
        {
          src: "/portfolio/videosphere-10.png",
          alt: "mobile upload draft file picker",
          caption: "Mobile Upload Draft File Picker",
        },
        {
          src: "/portfolio/videosphere-11.png",
          alt: "translation in Chinese/Mandarin",
          caption: "Live Translation (Chinese/Mandarin)",
        },
        {
          src: "/portfolio/videosphere-12.png",
          alt: "translation in Chinese/Mandarin pinning new captions mid screen",
          caption: "Caption Pinning Mid-Screen",
        },
        {
          src: "/portfolio/videosphere-13.png",
          alt: "translation in Chinese/Mandarin showing speech vs music detection",
          caption: "Speech vs Music Detection",
        },
      ],
    },
  },
  {
    id: "fetch2gmail",
    date: "Feb — Mar 2026",
    title: "Fetch2Gmail",
    richContent: {
      description:
        "Google is phasing out POP3 fetching in Gmail, breaking a workflow many people use to pull small ISP inboxes into Gmail's larger, feature-rich account without changing their ISP address. I built fetch2gmail as a self-hosted bridge (runs on a Debian-based NAS or anywhere Python runs) that is IMAP-in and Gmail-API-out, specifically to recreate Gmail's deprecated POP3 fetch behavior while keeping Gmail as the primary hub. There are hosted bridges and generic fetchmail-style tools, but I couldn't find anything that is self-hosted, IMAP-in, Gmail-API-out, and focused on re-implementing the missing plumbing.",
      bullets: [
        `Gmail states: "The option to 'Check mail from other accounts' will no longer be available in Gmail on your computer."`,
        "Bridges ISP mail and Gmail — Periodically fetches mail from your ISP mailbox (IMAP) and imports it into Gmail via the Gmail API, so you can keep using Gmail when they no longer support POP3 fetch.",
        "Self-hosted and private — Runs on your own machine (server, Raspberry Pi, or laptop); your mail and credentials stay under your control.",
        "Reliable and duplicate-free — Tracks what's already imported (UID + hash), only deletes from the ISP after Gmail has the message, and preserves headers and dates.",
        "Simple to run — Web UI for setup and config, optional systemd service for hands-off polling, and a CLI for auth and one-off runs."
      ],
      technologies: ["Python", "Pipx", "FastAPI", "Gmail API", "IMAP", "OAuth 2.0", "Uvicorn", "systemd"],
      links: [
        {
          text: "View Project",
          url: "https://github.com/threehappypenguins/fetch2gmail",
        },
      ],
      images: [
        {
          src: "/portfolio/fetch2gmail.png",
          alt: "UI of application",
          caption: "UI",
        },
      ],
    },
  },
  {
    id: "shoreline-woodworks",
    date: "Feb 2026",
    title: "Shoreline Woodworks Website",
    richContent: {
      description:
        "This was my Collaborative Tools for Application Development course project at NSCC. I, along with five other developers, created a website for a local carpenter who is able to upload photos and modify certain website details using Google OAuth authentication. I acted as Project Manager, creating documentation and assigning issues on the Kanban board. I continue to maintain the project independently.",
      bullets: [
        "Next.js + Tailwind + PostgreSQL for tech stack.",
        "Local dev environment used PostgreSQL Docker container, but prod uses Neon.",
        "Photos are uploaded to Cloudinary, and indexed in the database, with Prisma acting as a db UI.",
        "Created issues on the Kanban board and maintained upstream repo.",
        "All developers forked upstream and followed standard git practices such as pushing to a branch in origin and opening a PR to be merged into upstream main.",
        "Contributed to code as well by scaffolding, implementing Google OAuth, making three of the four pages editable from their respective pages (only for those authorized), creating the project uploader, and other important refinements.",
        "Met with client and set up all necessary accounts and access, set up domain, deployed on Vercel.",
        "No signup allowed and is controlled with an environment variable where only the Google accounts added are authorized."
      ],
      technologies: ["Next.js", "Neon", "PostgreSQL", "Prisma", "Cloudinary", "Tailwind", "Vercel", "Cloudflare", "Kanban", "Git", "Github Actions", "CI/CD", "Vitest", "Cypress", "VitePress", "TypeDoc", "htmldocs"],
      links: [
        {
          text: "Original Upstream Repo",
          url: "https://github.com/NSCC-ITC-Winter2026-WEBD5020-701-MCr/final-project-group3",
        },
        {
          text: "VitePress Docs",
          url: "https://nscc-itc-winter2026-webd5020-701-mcr.github.io/final-project-group3/",
        },
        {
          text: "Independent Project",
          url: "https://github.com/threehappypenguins/shorelineww",
        },
        {
          text: "Website",
          url: "https://www.shorelinewoodworks.ca/",
        },
      ],
      images: [
        {
          src: "/portfolio/shorelineww1.jpg",
          alt: "Landing page with editable hero",
          caption: "Landing Page with Editable Hero Image and Text",
        },
        {
          src: "/portfolio/shorelineww2.jpg",
          alt: "Projects uploader",
          caption: "Projects Uploader which is accessed on projects page when authenticated",
        },
        {
          src: "/portfolio/shorelineww3.jpg",
          alt: "Project cards can be edited",
          caption: "Projects cards can be edited",
        },
        {
          src: "/portfolio/shorelineww4.jpg",
          alt: "Project editor with thumbnail selector",
          caption: "Projects  can be edited and details changed, including thumbnails changed",
        },
        {
          src: "/portfolio/shorelineww5.jpg",
          alt: "Editable about page",
          caption: "About page can be fully edited",
        },
        {
          src: "/portfolio/shorelineww6.jpg",
          alt: "Admin dashboard with tag editor",
          caption: "Tags can be modified from the admin dashboard",
        },
      ],
    },
  },
  {
    date: "Jan 2026",
    title: "Second Prize NSCC's IT Campus Hackathon",
    richContent: {
      description:
        "Our challenge was to build a student life app. It was to be designed to improve life for the student body at IT Campus. The app we designed and built was a campus booking app that we named Spacebook. For our presentation, we included a live demo on Vercel and provided a QR code that automatically populated the username and password (temporarily for the hackathon judges). As team captain, I scaffolded the project to Github and created a scrum board to prioritize issues since we had about 1 week to complete our app.",
      bullets: [
        "Fetches the class schedule from a mock API which is used in the search to find open classrooms (or labs) which can be booked",
        "Entire classroom can be booked (private), or just a workstation",
        "If a workstation is booked, the number of available workstations is updated, and others can also book a workstation",
        "Project rooms can also be booked",
        "We had different ways to search for open rooms: cards, interactive map, and schedule blocks",
        "Bookings in progress displayed as active, and can be marked as left early",
        "Must also check in when arriving to keep the booking",
        "Show the chosen room on the map in a modal",
        "Implemented an AI chat agent (using Gemini) to fetch room suggestions for a more personalized experience",
        "Map was created with Inkscape (2D Vector Graphics) and each room was drawn over with a path that contained an ID to target with a coloured overlay."
      ],
      technologies: ["Next.js", "Supabase", "PostgreSQL", "Tailwind", "Vercel", "Inkscape", "Vector Graphics"],
      links: [
        {
          text: "View Project",
          url: "https://github.com/threehappypenguins/campus-booking",
        },
        {
          text: "View Deployment",
          url: "https://spacebook.sarahpoulin.ca",
        },
      ],
      images: [
        {
          src: "/portfolio/2026-01-17-nscchackathon-team.jpg",
          alt: "NSCC Hackathon team photo",
          caption: "Team Photo",
        },
        {
          src: "/portfolio/2026-01-17-nscchackathon-team-faculty.JPG",
          alt: "NSCC Hackathon team photo with faculty and judges",
          caption: "Team Photo With Faculty and Judges",
        },
        {
          src: "/portfolio/2026-01-17-nscchackathon-01.png",
          alt: "Dashboard showing search and upcoming bookings",
          caption: "Dashboard",
        },
        {
          src: "/portfolio/2026-01-17-nscchackathon-02.png",
          alt: "Dashboard showing search and upcoming bookings in mobile view",
          caption: "Dashboard in Mobile View",
        },
        {
          src: "/portfolio/2026-01-17-nscchackathon-03.png",
          alt: "AI chat agent finding bookings",
          caption: "AI Chat Agent",
        },
        {
          src: "/portfolio/2026-01-17-nscchackathon-04.png",
          alt: "Room display map in modal with blue overlay",
          caption: "Room Display Map in Modal",
        },
        {
          src: "/portfolio/2026-01-17-nscchackathon-05.png",
          alt: "Room display map in modal with blue overlay in mobile view",
          caption: "Room Display Map in Modal in Mobile View",
        },
        {
          src: "/portfolio/2026-01-17-nscchackathon-06.png",
          alt: "Search page displaying various filters",
          caption: "Search Page With Filters",
        },
        {
          src: "/portfolio/2026-01-17-nscchackathon-07.png",
          alt: "Map showing available and unavailable rooms",
          caption: "Map Page With Available and Unavailable Rooms",
        },
        {
          src: "/portfolio/2026-01-17-nscchackathon-08.png",
          alt: "Map showing available and unavailable rooms in mobile view",
          caption: "Map Page With Available and Unavailable Rooms in Mobile View",
        },
        {
          src: "/portfolio/2026-01-17-nscchackathon-09.png",
          alt: "Block schedule showing entire day of available rooms",
          caption: "Block Schedule Showing Available Rooms",
        },
        {
          src: "/portfolio/2026-01-17-nscchackathon-10.png",
          alt: "Block schedule showing entire day of available rooms in mobile view",
          caption: "Block Schedule Showing Available Rooms in Mobile View",
        },
        {
          src: "/portfolio/2026-01-17-nscchackathon-11.png",
          alt: "Booking page with options to book a workstation or private",
          caption: "Booking Page",
        },
        {
          src: "/portfolio/2026-01-17-nscchackathon-12.png",
          alt: "Booking page with options to book a workstation or private in mobile view",
          caption: "Booking Page in Mobile View",
        },
        {
          src: "/portfolio/2026-01-17-nscchackathon-13.png",
          alt: "Bookings display showing current, past, or cancelled bookings",
          caption: "Bookings Display",
        },
        {
          src: "/portfolio/2026-01-17-nscchackathon-14.png",
          alt: "Settings page",
          caption: "Settings Page",
        },
        {
          src: "/portfolio/2026-01-17-nscchackathon-15.png",
          alt: "Modal with option to invite a friend by email or copy link",
          caption: "Invite a Friend Modal",
        },
      ],
    },
  },
  {
    date: "Dec 2025 — Present",
    title: "Full Bellies (Enactus)",
    richContent: {
      description:
        "Full Bellies is an online platform dedicated to addressing food insecurity among students in Nova Scotia.",
      bullets: [
        "Rebuilt website on Wix platform.",
        "Began process to build a widget with Wix CLI (React) that will be integrated into the website.",
        "Widget will be an application that will fetch an API to look up local sales at grocery stores and find recipes based on those foods.",
        "Everything is planned so that the non-technical will be able to maintain the site long term.",
        "Attended the Atlantic Canada Regional Exposition on Feb 26-27, 2026."
      ],
      links: [
        {
          text: "View Website",
          url: "https://www.fullbellies.ca/",
        },
        {
          text: "Enactus Regionals",
          url: "https://enactus.ca/events/atlantic-canada-exposition/",
        }
      ],
      technologies: ["Wix", "Wix CLI", "TypeScript", "React"],
    },
  },
  {
    id: "my-portfolio",
    date: "Nov 2025",
    title: "My Portfolio",
    richContent: {
      description:
        "This portfolio was originally a project for UX class at NSCC. I absolutely adore recursions. Why did I do this? Because I can.",
      technologies: ["React", "Next.js", "Recursion", "Inception"],
      recursiveIframe: {
        url: "https://sarahpoulin.ca",
        title: "Portfolio Recursion",
        caption: "Click on the image below to reveal the infinite recursion!",
        placeholderImage: "/portfolio/recursion.jpg",
      },
    },
  },
  {
    date: "Nov 2025",
    title: "Normalization Practice App",
    richContent: {
      description:
        "An interactive web application for learning and practicing database normalization through hands-on exercises.",
      links: [
        {
          text: "View App",
          url: "https://normalization.sarahpoulin.ca/",
        },
        {
          text: "View Project",
          url: "https://github.com/threehappypenguins/normalization-practice",
        },
      ],
      technologies: ["React", "Vite", "Tailwind", "LocalStorage"],
    },
  },
  {
    date: "Nov 2025",
    title: "Wedding Videography",
    richContent: {
      description:
        "I did the livestream and videography for the wedding ceremony and reception of some friends.",
      videoUrl: "https://www.youtube.com/embed/wbXVTFWjFpA?si=oTqyznZADb_3k9BI",
      videoTitle: "Kubik Wedding",
      videoCaption: "Kubik Wedding Music Video",
      technologies: ["Canon Rebel SL3", "OBS", "DaVinci Resolve"],
    },
  },
  {
    date: "Oct 2025 / Feb 2026",
    title: "Quiz App",
    richContent: {
      description:
        "A dynamic, interactive quiz application built with Flask. Features include question shuffling, multiple retry attempts, detailed result analysis, and support for multiple quizzes. I needed a quick way to practice a quiz coming up for my Programming Fundamentals class (we were given the quiz to take on BrightSpace ahead of time), but I found it helped to be asked the incorrectly answered questions again, and keep repeating until I got them correct. I also implemented a QR code so that the local host could be opened from a mobile device. Later, I modified the quiz so that it was deployed on Render and take .json file uploads for quiz Q & A.",
      links: [
        {
          text: "View Project",
          url: "https://github.com/sarahpoulin/programming_quizzes",
        },
        {
          text: "Deployed Quiz",
          url: "https://programming-quizzes.onrender.com/",
        },
      ],
      technologies: ["Flask", "Python", "Render"],
    },
  },
  {
    date: "Oct 2025",
    title: "First Prize RBC HubHacks Hackathon",
    richContent: {
      description:
        "For this hackathon, we were presented with the problem statement Improving Food Security through Innovative Solutions. Our vision was an application that would enable food insecure individuals and families to be able to find a local food bank, and filter products by allergen and/or culturally sensitive foods. Furthermore, we presented the idea that another application could be created for food banks to scan in foods and auto-populate a database (such as Firestore) using Open Food Facts API. We implemented the user-based application, FoodSafe NS, using React and created a dummy database that pulled from Open Food Facts. We believe that this implementation is also valuable to ensure that food banks are able to create a call-to-action to the public with specific grocery items that are needed, since all items would be tracked in a database.",
      technologies: ["React", "Node.js", "Express", "Firestore"],
      links: [
        {
          text: "NSCC Article",
          url: "https://www.nscc.ca/about/news/stories/2025/nscc-wins-rbc-hubhacks-2025.asp",
        },
        {
          text: "View Project",
          url: "https://github.com/JKaulback/food-safe-ns",
        },
        {
          text: "Open Food Facts API",
          url: "https://world.openfoodfacts.org/data",
        },
      ],
      images: [
        {
          src: "/portfolio/2025-10-18-hubhacks1.jpg",
          alt: "RBC HubHacks winning team photo",
          caption: "Winning Team Photo",
        },
        {
          src: "/portfolio/2025-10-18-hubhacks2.png",
          alt: "RBC HubHacks project presentation landing page",
          caption: "Landing Page",
        },
        {
          src: "/portfolio/2025-10-18-hubhacks3.png",
          alt: "RBC HubHacks dietary restrictions",
          caption: "Choose Dietary Requirements",
        },
        {
          src: "/portfolio/2025-10-18-hubhacks4.png",
          alt: "RBC HubHacks food bank search results",
          caption: "Choose Food Bank",
        },
        {
          src: "/portfolio/2025-10-18-hubhacks5.png",
          alt: "RBC HubHacks food bank inventory",
          caption: "Food Bank Inventory",
        },
      ],
    },
  },
  {
    date: "Jun 2025 — Present",
    title: "Retainium App",
    richContent: {
      description:
        "Contributor to a cheat sheet generator project on a private GitHub repository. I have completed the following issues:",
      bullets: [
        "Setup storybook to assist in testing core components",
        "Modified Tailwind to make formulas and other previews visible in dark mode",
        "Implemented chat UI and used OpenAI API",
        "Added database persistence for chats",
        "Made title in formula blocks to be hidden by default and only show edit/delete when hovering",
        "For chats, added title generator (using OpenAI API), tooltip for truncated titles, and made title editable ",
        "Fixed bug in page creation from module page (previously hardcoded to go to blocks page)",
      ],
      technologies: ["Next.js", "React", "Tailwind", "Supabase", "PostgreSQL"],
      images: [
        {
          src: "/portfolio/Retainium-darkmodefix.png",
          alt: "Demonstrating Retainium dark mode fix",
          caption: "Dark Mode Fix",
        },
        {
          src: "/portfolio/Retainium-chatui1.png",
          alt: "Demonstrating Retainium chat UI implementation on chat page",
          caption: "Chat UI from Chat Page",
        },
        {
          src: "/portfolio/Retainium-chatui2.png",
          alt: "Demonstrating Retainium chat UI implementation from chat bubble",
          caption: "Chat UI from Chat Bubble",
        },
        {
          src: "/portfolio/Retainium-chat-persistence.png",
          alt: "Demonstrating Retainium chat database persistence",
          caption: "Database Persistence",
        },
        {
          src: "/portfolio/Retainium-titledefault.png",
          alt: "Demonstrating Retainium title hidden by default in formulas",
          caption:
            "Formula Title Hidden by Default (showing edit/delete when hovering)",
        },
        {
          src: "/portfolio/Retainium-chattitle1.png",
          alt: "Demonstrating Retainium chat title generation and tooltip for truncated titles",
          caption: "Chat Title Generation and Tooltip",
        },
        {
          src: "/portfolio/Retainium-chattitle2.png",
          alt: "Demonstrating Retainium chat editable title",
          caption: "Chat Editable Title",
        },
        {
          src: "/portfolio/Retainium-module-page.png",
          alt: "Demonstrating page creation from modules",
          caption: "Page Creation Modal from Modules",
        },
      ],
    },
  },
  {
    date: "Apr 2025",
    title: "Data for Good National Datathon",
    richContent: {
      description:
        "A large-scale data mobilization event uniting data enthusiasts, mental health organizations, nonprofit leaders, and volunteers across Canada. My team, \"Team Awesome Sauce\", completed the following:",
      bullets: [
        "Used python/pandas to sort through 211 data",
        "Made meaningful connections between mental health calls and location, weather, and world events",
        "Presented our findings to groups across Canada",
      ],
      technologies: ["python", "pandas", "sql"],
      links: [
        {
          text: "Converge Details",
          url: "https://www.convergementalhealth.org/event/the-converge---data-for-good-national-datathon-a-movement-for-mental-health-data-innovation",
        },
      ],
    },
  },
  {
    date: "Jan 2025",
    title: "Cybersecurity: WordPress Redirect Hack",
    richContent: {
      description:
        "Discovered and mitigated a critical WordPress vulnerability involving malicious redirects.",
      bullets: [
        "Found malicious/undesirable redirect script being injected into HTML",
        "Tracked down malicious php code modifying the database",
        "Cleaned up database where scripts were there for several months before redirect",
        "Discovered original issue stemmed from an insecure admin login",
      ],
      technologies: ["PHP", "Wordpress", "MySQL"],
    },
  },
  {
    date: "Nov 2024",
    title: "First Prize Agentic AI Hackathon",
    richContent: {
      description:
        "My team and I won first prize in Agentic AI Hackathon at Volta. We developed an application that will accept text and transcribe voice input input details into a database about the person, and a browser extension that will: ",
      bullets: [
        "Generate LinkedIn notifications that will suggest who to interact with",
        "Suggestions on approaching the individual via message (for example, if there is news the person may be interested in)",
        "Suggestions in the notifications can be based on whether you're starting a project or looking for work",
        "Generate tooltips on the individual's LinkedIn, giving additional details about the person from the database",
      ],
      technologies: [
        "EC2",
        "MongoDB",
        "Node.js",
        "JavaScript",
        "CRUD API",
        "Greasemonkey",
      ],
      links: [
        {
          text: "View Project",
          url: "https://github.com/Vertfromage/agenticAIHackathon",
        },
      ],
      images: [
        {
          src: "/portfolio/2024-11-16-aihackathon1.jpeg",
          alt: "Agentic AI Hackathon photo of me holding winning certificate",
          caption: "Me Holding up Winning Certificate",
        },
        {
          src: "/portfolio/2024-11-16-aihackathon2.jpeg",
          alt: "Agentic AI Hackathon winning team photo",
          caption: "Winning Team Photo",
        },
      ],
    },
  },
  {
    date: "Sep 2024",
    title: "Mitigated Serious NSHA Vulnerability",
    richContent: {
      description:
        "On September 27, I sent an email to the Canadian Centre for Cyber Security regarding two NSHA (Nova Scotia Health Authority) devices that had port 3389 (remote desktop) publicly exposed and NLA (Network Level Authentication) turned off. This meant that anybody could pull up the log in screen on the device and then go to town with usernames and passwords (not that I've ever actually tried it on any actual entity; I just know that it's not particularly hard to do).\n\nI later heard back from CCCS about it, thanking me for my report",
      links: [
        {
          text: "Auditor General Cybersecurity Report",
          url: "https://oag-ns.ca/media/news-releases/2024/without-robust-cybersecurity-nova-scotias-digital-health-network-serious",
        },
        {
          text: "Canadian Centre for Cyber Security",
          url: "https://www.cyber.gc.ca/",
        },
      ],
      images: [
        {
          src: "/portfolio/CCCS-email.jpeg",
          alt: "Email screenshot from Canadian Centre for Cyber Security",
          caption: "Email from CCCS Thanking Me",
        },
      ],
    },
  },
  {
    date: "Jul 2022",
    title: "Wedding Videography",
    richContent: {
      description:
        "I did the livestream and videography for the wedding ceremony and reception of some friends.",
      videoUrl: "https://www.youtube.com/embed/p55lbiCtNIw?si=xGSvS0TgiGG0uGRm",
      videoTitle: "Henken Wedding",
      videoCaption: "Henken Wedding Music Video",
      technologies: ["Canon Rebel SL2", "OBS", "DaVinci Resolve"],
    },
  },
  {
    date: "Jan 2022",
    title: "Asterisk (PBX) Server",
    richContent: {
      description:
        'Problem: There are people without access to high speed internet in parts of rural Nova Scotia (yes, these places still exist!), or elderly people who don\'t understand how to navigate devices or the internet; and while there are services that will play the audio of a live stream over the phone, they are prohibitively expensive for a small non-profit organization.\n\nSolution: Free Oracle Cloud compute instances and open source applications and frameworks to get the job done. The applications/frameworks include: Restreamer (datarhei) to multicast to several platforms including YouTube, Facebook, Sermon Audio, and another self-hosted application called Icecast. Icecast to encode the audio from the live stream to mp3. And lastly, Asterisk (a PBX), a framework that will play the mp3 (like an "internet radio station"), pick up the calls, and park any caller into MOH (Music on Hold). I included screenshots of some of my Asterisk setup (no GUI, but not really needed since the setup is quite simple). If one calls outside of the live streaming hours, the caller will receive a message and Asterisk will hang up.\n\nA bit of a security note; because "sip scanners" are a real problem, I use iptables as a firewall to ensure the server is not pummeled with calls from sip scanners or other threats, and set up Fail2Ban as an additional security measure.\n\nThe only thing that had to be paid for was a SIP service for a DID (Direct Inward Dialing); essentially a phone number for people to call. But at $0.50 a month and $0.004 per minute, it\'s a bit of a no brainer. One of the paid packages for a complete solution is $150 a month!\n\nThis is one of the many things I have taught myself to do, to find more efficient (and inexpensive) solutions.\n\nCall the phone number (link below) between 10:30 am and about noon, and 2:00 pm and about 3:30 pm on Sundays to check it out!',
      technologies: ["Asterisk", "PBX", "SIP", "Iceast", "VoIP", "DID"],
      links: [
        {
          text: "View Icecast",
          url: "https://audio.crpchalifax.ca/",
        },
        {
          text: "Call Listen Line",
          url: "tel:+19024185135",
        },
      ],
      images: [
        {
          src: "/portfolio/asterisk1.jpeg",
          alt: "Terminal screenshot of Asterisk configuration",
          caption: "Asterisk Configuration of pjsip.conf",
        },
        {
          src: "/portfolio/asterisk2.jpeg",
          alt: "Terminal screenshot of Asterisk configuration",
          caption: "Asterisk Configuration of mohstream script",
        },
        {
          src: "/portfolio/asterisk3.jpeg",
          alt: "Terminal screenshot of Asterisk configuration",
          caption: "Asterisk Configuration of musiconhold.conf",
        },
        {
          src: "/portfolio/asterisk4.jpeg",
          alt: "Terminal screenshot of Asterisk configuration",
          caption: "Asterisk Configuration of extensions.conf",
        },
      ],
    },
  },
  {
    date: "May 2014 — 2018",
    title: "UX Tester (Independent)",
    richContent: {
      description: "Usability tester with UserTesting.",
      bullets: [
        "5 star usability tester",
        "Looked for website or mobile application inconsistencies and usability",
        "Verbally spoke through the process which is recorded via microphone and screen capture for the benefit of designers and developers",
        "Gave feedback and suggestions for improvement",
      ],
      links: [
        {
          text: "UserTesting Website",
          url: "https://www.usertesting.com/",
        },
      ],
    },
  },
  {
    date: "Aug 2009 — Present",
    title: "Childcare & Homeschool Coordinator",
    richContent: {
      bullets: [
        "Home educate my children",
        "Deployed self-hosted Moodle on Oracle Cloud instance",
        "Regularly add curriculum content such as lessons and quizzes",
        "Maintain home NAS (Odroid HC4) on Debian OS",
        "Deployed NextCloud and Nginx Proxy Manager to securely and automatically back up media from smart phones",
        "Deployed Mesh Central server for device control",
      ],
      technologies: [
        "Moodle",
        "PHP",
        "phpMyAdmin",
        "Docker",
        "NextCloud",
        "Nginx Proxy Manager",
        "Cloud Computing",
        "Mesh Central",
      ],
      links: [
        {
          text: "View Moodle",
          url: "https://homeschool.poulinfam.com/",
        },
      ],
    },
  },
  {
    date: "Jan 2008 — Present",
    title: "Technical Advisor (Volunteer)",
    richContent: {
      description:
        "I oversee and implement technical operations at Covenant Reformed Presbyterian Church. Some of the things I have done are:",
      bullets: [
        "Purchased equipment and set up live streaming with OBS",
        "Regularly spin up and maintain Docker containers for various apps and services",
        "Created a Restreaming server to push streams to Sermon Audio, YouTube, Facebook, and Icecast",
        "Created an Icecast server to serve an audio only stream to mp3 of the live stream",
        "Created an Asterisk (PBX) server to answer phone calls and park caller to listen to the Icecast mp3 on Music on Hold",
        "Created a DokuWiki server on a subdomain that allows an assigned person to take care of church and prayer updates without the need of having access to the entire website",
        "Created a Mesh Central server to have remote access to the church laptop in order to help the audio/video technician when necessary",
        "Created a server with Puppeteer scripts (javascript) to change metadata on Sermon Audio and also schedule Facebook live stream videos",
        "Set up a SermonArchive on a homemade NAS (Odroid HC2) running OMV",
        "Utilized a GUI tool to transform command line applications into a job service (Jobson) in order to enter metadata for sermon upload and archiving",
        "Secured Jobson with NPM Authelia set up for 2FA",
        "Created python scripts using API to automatically schedule two livestream videos on YouTube, then a cron to change stream key to main one for the afternoon service after first has ended",
        "Created bash scripts utilizing inotify-tools to detect when an mp4 recording has finished being transferred to the NAS which then automatically uploads to Sermon Audio and YouTube (using API), changes the metadata and renames the mp4, and archives it",
        "Generate video thumbnails for sermon videos on a weekly basis",
        "Created a bash script to use fetchmail which checks email twice daily for a sermon notes Word document attachment, and when detected, will download the .docx, convert to pdf, upload it to Sermon Audio (using API), and archives it",
        "Helped to deploy church website with Weebly",
        "Manage social media accounts",
      ],
      technologies: [
        "OBS",
        "Docker",
        "Restreamer",
        "Icecast",
        "Asterisk",
        "Nginx Proxy Manager",
        "Cloud Computing",
        "Mesh Central",
        "Puppeteer",
        "JavaScript",
        "Python",
        "Bash",
        "Fetchmail",
      ],
      links: [
        {
          text: "CRPC Website",
          url: "https://www.crpchalifax.ca/",
        },
        {
          text: "CRPC Livestream",
          url: "https://live.crpchalifax.ca/",
        },
        {
          text: "CRPC YouTube Channel",
          url: "https://www.youtube.com/@crpchalifax",
        },
        {
          text: "CRPC Facebook",
          url: "https://www.facebook.com/crpchalifax",
        },
        {
          text: "CRPC X (Twitter)",
          url: "https://x.com/CRPCHalifax",
        },
      ],
    },
  },
  {
    date: "Jun 2007 — Aug 2009",
    title: "Security Officer",
    richContent: {
      description:
        "Security officer at Scotia Square and Park Lane Mall with Crombie REIT (Sobeys).",
      bullets: [
        "Certificate of Merit from Halifax Regional Police for assisting in the arrest of a bank robber on February 1st, 2008",
        "Skilled in Microsoft Word, Excel, Outlook, and Powerpoint",
        "Investigations into insecure premises, thefts, leaks, property damage, etc, and skilled in writing detailed reports",
        "Trained in legal articulation, tactical principles, handcuffing, impact weapons, and search procedures",
        "Experience in assisting arrests",
        "Conducted patrols, security checks, lock-up of premises",
        "Trained in creating various work orders, elevator bookings, etc",
        "Experience in contacting emergency personnel, working through fire alarms, emergency threats, and other emergencies",
      ],
      images: [
        {
          src: "/portfolio/Crombie-award1.jpeg",
          alt: "Official merit award photo",
          caption: "Merit Award Presentation at HRP Headquarters",
        },
        {
          src: "/portfolio/Crombie-award2.jpeg",
          alt: "Receiving merit award",
          caption: "Me Receiving Merit Award",
        },
        {
          src: "/portfolio/Crombie-award3.jpeg",
          alt: "Holding merit award outside of HRP headquarters",
          caption:
            "My Husband Eric (also a security officer with Crombie at the time) and I Outside of HRP Headquarters",
        },
        {
          src: "/portfolio/Crombie-award4.jpeg",
          alt: "Framed merit award containing story of bank robbery at Scotiabank",
          caption: "The Merit Award and Story of Scotiabank Robbery",
        },
        {
          src: "/portfolio/Crombie-award5.jpeg",
          alt: "Newspaper clipping of bank robbery story",
          caption: "Newspaper Clipping of Bank Robbery",
        },
      ],
    },
  },
];
