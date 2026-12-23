/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import personalLogo from "./assets/images/personal_logo.png";

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: personalLogo,
  duration: 1000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Lum Ko Sand",
  title: "Hi everyone, I'm Ko Sand!",
  subTitle: emoji(
    "Software Engineer building data and backend tooling in Python, SQL, Spark and Scala, with a game development background: custom C++ engines, technical lead of teams of 8 and 15, and games shipped on Steam and Google Play."
  ),
  resumeLink:
    "https://docs.google.com/document/d/1ezuVR4UCiUI4oDO93Bm3sBrIs_WNIDXzsd7WPcfeM3U/edit?usp=sharing", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/dnasok",
  linkedin: "https://www.linkedin.com/in/lum-ko-sand/",
  gmail: "lum_ko_sand@outlook.com",
  youtube: "https://www.youtube.com/@dnasok8",
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I Do",
  subTitle: "SOFTWARE ENGINEER WITH STRONG SYSTEMS & GAME DEVELOPMENT FOUNDATIONS",
  skills: [
    emoji("🛠️ Build data engineering and backend tooling in Python, SQL, Spark and Scala that turn manual processes into automated, reliable pipelines"),
    emoji("🤖 Automate testing, CI/CD and developer workflows to cut manual effort and speed up delivery"),
    emoji("⚙️ Design gameplay systems, physics and engine architecture in C++ and C#, including custom 2D and 3D engines"),
    emoji("👥 Lead multidisciplinary teams of 8 to 15 as technical lead, from architecture to code reviews"),
    emoji("🕹️ Ship complete games independently, from concept to publishing on Steam and Google Play"),
    emoji("⚡ Prototype and ship quickly with spec-driven development and AI tooling (Kiro, Amazon Bedrock, Google AI Studio)")
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    { skillName: "Python", fontAwesomeClassname: "fab fa-python" },
    { skillName: "SQL", fontAwesomeClassname: "fas fa-database" },
    { skillName: "Scala", fontAwesomeClassname: "fas fa-code" },
    { skillName: "Apache Spark", fontAwesomeClassname: "fas fa-bolt" },
    { skillName: "Hadoop", fontAwesomeClassname: "fas fa-server" },
    { skillName: "C++", fontAwesomeClassname: "fas fa-code" },
    { skillName: "C#", fontAwesomeClassname: "fas fa-code" },
    { skillName: "TypeScript / React", fontAwesomeClassname: "fab fa-react" },
    { skillName: "Node.js", fontAwesomeClassname: "fab fa-node-js" },
    { skillName: "Git / GitHub", fontAwesomeClassname: "fab fa-git-alt" },
    { skillName: "Jenkins / CI-CD", fontAwesomeClassname: "fas fa-cogs" },
    { skillName: "AWS", fontAwesomeClassname: "fab fa-aws" },
    { skillName: "Unity", fontAwesomeClassname: "fab fa-unity" },
    { skillName: "AR / VR", fontAwesomeClassname: "fas fa-vr-cardboard" }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Singapore Institute of Technology – DigiPen Institute of Technology",
      logo: require("./assets/images/education/sit_logo.png"),
      subHeader: "Bachelor of Science with Honours in Computer Science in Interactive Media and Game Development",
      duration: "August 2023 - April 2027",
      // duration: "28 August 2023 - 9 April 2027",
      descBullets: [
        "Capstone project at DBS Bank on automated data ingestion and quality engineering for regulatory reporting.",
        "Technical lead of two custom-engine game projects, Ukemochi and Machina."
      ]
    },
    {
      schoolName: "Nanyang Polytechnic",
      logo: require("./assets/images/education/nyp_logo.jpg"),
      subHeader: "Diploma in Game Development & Technology",
      duration: "April 2018 - March 2021",
      // duration: "16 April 2018 - 18 March 2021"
      descBullets: [
        "Distinction in Business for Digital Media Industry and Principles of Game Design",
      ]
    },
    {
      schoolName: "Institute of Technical Education",
      logo: require("./assets/images/education/ite_logo.jpg"),
      subHeader: "Higher Nitec in Games Programming & Development",
      duration: "April 2016 - March 2018",
      // duration: "7 April 2016 - 20 March 2018"
    }
    ,
    {
      schoolName: "Institute of Technical Education",
      logo: require("./assets/images/education/ite_logo.jpg"),
      subHeader: "Nitec in Social Media & Web Development",
      duration: "January 2014 - December 2015",
      // duration: "12 January 2014 - 11 December 2015"
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: false, //Set it to true to show Proficiency Section
  experience: [
    { Stack: "Data Engineering (Spark / Scala / SQL)", progressPercentage: "70%" },
    { Stack: "Python / Test Automation", progressPercentage: "75%" },
    { Stack: "Gameplay & Engine Programming", progressPercentage: "85%" },
    { Stack: "C++ / C#", progressPercentage: "85%" },
    { Stack: "Unity Development", progressPercentage: "90%" },
    { Stack: "CI/CD & DevOps Tooling", progressPercentage: "65%" }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Software Engineer Intern",
      company: "DBS Bank",
      companylogo: require("./assets/images/experiences/dbs_logo.jpg"),
      date: "May 2026 – Present",
      desc: "Building a distributed data ingestion platform and internal testing tools for regulatory data workflows, replacing manual, error-prone processes with automated, auditable pipelines.",
      descBullets: [
        "Building a batch ingestion platform (Apache Spark, Scala, Hadoop) that consolidates dozens of data sources, completing in a fraction of the previous time what used to take a full working day of manual preparation.",
        "Designed a modular architecture with quarantine routing, automated reconciliation so no record is silently dropped, exact decimal handling for financial figures, 100+ automated tests and CI/CD deployment.",
        "Built a web-based testing platform (Python, SparkSQL, MariaDB) that cut each test run from 5 to 10 minutes to under 2 for a 3-engineer team, then handed it over for production maintenance."
      ]
    },
    {
      role: "Game Developer (Self Employed)",
      company: "Dnasok Games",
      companylogo: require("./assets/images/experiences/dnasokgames_logo.jpg"),
      date: "October 2021 – March 2026",
      desc: "Solo indie studio: designing, building, publishing and maintaining games end to end in Unity.",
      descBullets: [
        "Shipped Tiny Arcade Racers on Steam (2022) and Google Play (2026) with 200+ copies sold and 100K+ store page visits, and published Orion Chasers on Google Play.",
        "Owned the full lifecycle alone: gameplay systems, AI opponents, UI/UX, testing, store setup, releases and post-launch updates.",
        "Optimised performance and controls for both PC and Android."
      ]
    },
    {
      role: "Protective Security Command Trooper",
      company: "Singapore Police Force",
      companylogo: require("./assets/images/experiences/spf_logo.jpg"),
      date: "May 2021 – May 2023",
      desc: "Served as a Protective Security Command Trooper, safeguarding critical infrastructure and supporting national security operations under high-pressure conditions.",
      descBullets: [
        "Conducted high-visibility police patrols at security-sensitive locations and safeguarded key installations and government buildings.",
        "Protected and secured Critical Infrastructure (CIs) during peacetime, heightened threat levels, and national emergencies.",
        "Supported major national and public events by responding to security incidents and ensuring public safety."
      ]
    },
    {
      role: "Software Engineer Intern",
      company: "VizioFly - Virtual Reality Singapore",
      companylogo: require("./assets/images/experiences/viziofly_logo.jpg"),
      date: "June 2020 – August 2020",
      desc: "Developed immersive AR/VR experiences in Unity for corporate, tourism, and education clients, with a focus on UI/UX and cross-platform performance.",
      descBullets: [
        "Contributed to immersive AR/VR development for corporate, tourism, and educational clients, building interactive media content using Unity and C#.",
        "Designed and implemented responsive UI elements that prioritized user experience and device compatibility across desktop and mobile platforms.",
        "Identified and resolved bugs, optimized performance, and contributed to version updates for key product releases."
      ]
    },
    {
      role: "Software Engineer Intern",
      company: "Viswire",
      companylogo: require("./assets/images/experiences/viswire_logo.jpg"),
      date: "October 2017 – December 2017",
      desc: "Developed real-time simulation systems in Unity for professional training and research, emphasizing visual accuracy and interactivity.",
      descBullets: [
        "Assisted in developing real-time simulation systems for professional training and research, focusing on visual realism and performance efficiency.",
        "Built and tested core simulation features in Unity, with a strong emphasis on accuracy, latency minimization, and user interactivity.",
        "Engaged in full-cycle development including feature prototyping, testing, debugging, and deployment."
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Featured Projects",
  subtitle: "GAME AND SOFTWARE PROJECTS: PERSONAL, ACADEMIC, AND HACKATHON",
  projects: [
    {
      slug: "corals-voice",
      image: require("./assets/images/projects/coral's-voice/CV_logo.png"),
      projectName: "Coral's Voice",
      projectDesc: "A calm 2.5D music-puzzle game about bringing a silent reef back to song, built for thatgamejam #02. Sole programmer on a team of three; playable in the browser.",
      detail: {
        tagline: "Answer each totem. Wake the reef.",
        genre: "Puzzle / Story",
        engine: "Unity 6 (URP)",
        platform: "Web (WebGL) · Windows",
        team: "3-Person Game Jam Team (1 Programmer, 1 Artist, 1 Audio Designer)",
        duration: "October 2026 – November 2026",
        role: "Sole Programmer",
        overview:
          "A marine scientist follows her mentor's unfinished recording to a reef that has gone silent. Ancient shell totems each hold one note of a forgotten song. Players fire three kinds of notes at the totems, play the restored melody back at a beacon and watch colour and life return across three levels and a finale. Notes stick where they land until recalled, and ammo equals the number of totems, so the puzzle is deciding where to place and reuse each note. Made in the two-week thatgamejam #02 (24 October to 8 November 2026), which had 500+ entries. It was my first time designing a sound-based puzzle mechanic and my first time using Unity MCP. Code was AI-assisted using Kiro with a Unity MCP integration and a spec-driven workflow; story, art, audio and music are team-made or licensed, and this is disclosed on the game page.",
        contributions: [
          "Designed and programmed the sound-based puzzle mechanic through many experimental iterations: note types, sticky and recallable notes, melody evaluation, beacons and melody doors",
          "Designed and balanced the puzzle mechanics and levels, using Unity MCP to speed up implementation and the integration of art and audio so more time went into design than plumbing",
          "Kept gameplay rules in plain C# classes covered by 56 automated tests (43 EditMode, 13 PlayMode), with thin MonoBehaviours for input, visuals and audio",
          "Built the game with spec-driven development (constitution, spec, plan and tasks) using Kiro connected to Unity through MCP",
          "Implemented the locked 2.5D camera, URP visual effects, a custom audio manager and a field journal that tells the story between levels",
          "Shipped WebGL and Windows builds with a tagged v1.0.0 release and a documented repository",
          "Collaborated with the artist and audio designer, whose vocal effect on the note clips became Coral's singing voice"
        ],
        techStack: ["C#", "Unity 6", "URP", "Unity Input System", "Unity Test Framework", "Kiro", "Unity MCP", "Git"],
        videos: [
          { label: "Gameplay Showcase", youtubeId: "RFWDx18ShRk" }
        ],
        screenshots: [
          require("./assets/images/projects/coral's-voice/CV_start.png"),
          require("./assets/images/projects/coral's-voice/CV_screenshot1.png"),
          require("./assets/images/projects/coral's-voice/CV_screenshot2.png"),
          require("./assets/images/projects/coral's-voice/CV_screenshot3.png"),
          require("./assets/images/projects/coral's-voice/CV_screenshot4.png"),
          require("./assets/images/projects/coral's-voice/CV_screenshot5.png"),
        ],
        links: [
          { name: "Play on itch.io", url: "https://dnasok.itch.io/corals-voice" },
          { name: "GitHub Repository", url: "https://github.com/dnasok/Corals-Voice" },
          { name: "Gameplay Showcase", url: "https://youtu.be/RFWDx18ShRk" }
        ]
      },
      footerLink: [
        { name: "Play on itch.io", url: "https://dnasok.itch.io/corals-voice" },
        { name: "GitHub Repository", url: "https://github.com/dnasok/Corals-Voice" },
        { name: "Gameplay Showcase", url: "https://youtu.be/RFWDx18ShRk" }
      ]
    },
    {
      slug: "wildsight",
      image: require("./assets/images/projects/wildsight/wildsight_logo.png"),
      projectName: "WildSight",
      projectDesc: "Voice-first companion app for low-vision zoo visitors: point the camera at an animal, ask a question by voice and hear a grounded answer. 1st place at the NexGen Tech Talent Day Hackathon.",
      detail: {
        tagline: "Point. Ask. Listen.",
        genre: "Accessibility / AI Mobile App",
        engine: "React Native (Expo) + Node.js / Express",
        platform: "Mobile (iOS / Android)",
        team: "4-Person Hackathon Team (formed on the day)",
        duration: "July 2026 (90-minute hackathon, extended MVP)",
        role: "Developer",
        overview:
          "Built for the Mandai Wildlife Group challenge at the NexGen Tech Talent Day Hackathon (IMDA, NTUC e2i, AWS). A visitor holds one button while asking a question about the animal in front of the camera, and the app answers aloud using Amazon Bedrock image reasoning and speech transcription, grounded on approved animal facts. Includes an honest offline demo mode, input validation and upload limits.",
        contributions: [
          "Built the end-to-end flow: camera capture, voice recording, upload, transcription, image analysis and spoken response",
          "Grounded answers on approved facts with a strict safety prompt and response-length guard",
          "Added accessibility features: haptic feedback, spoken status cues and screen-reader support",
          "Wrote unit and API-boundary tests and security notes for uploads and privacy"
        ],
        techStack: ["TypeScript", "React Native", "Expo", "Node.js", "Express", "Amazon Bedrock", "AWS"],
        videos: [],
        screenshots: [
          require("./assets/images/projects/wildsight/wildsight_screenshot1.png"),
          require("./assets/images/projects/wildsight/wildsight_screenshot2.png"),
          require("./assets/images/projects/wildsight/wildsight_screenshot3.png"),
          require("./assets/images/projects/wildsight/wildsight_screenshot4.png")
        ],
        links: [{ name: "GitHub Repository", url: "https://github.com/dnasok/WildSight" }]
      },
      footerLink: [{ name: "GitHub Repository", url: "https://github.com/dnasok/WildSight" }]
    },
    {
      slug: "machina",
      image: require("./assets/images/projects/machina/machina_logo.png"),
      projectName: "Machina",
      projectDesc: "A first-person steampunk puzzle-platformer where players sacrifice life essence to power a weapon enabling teleportation, blinding light, and enemy manipulation. Tech Lead of a 15-member multidisciplinary team.",
      detail: {
        tagline: "Sacrifice to survive. Escape the facility.",
        genre: "First-Person Puzzle Platformer",
        engine: "Ermine Engine (Custom C++ Engine by Ermine Works)",
        platform: "PC",
        team: "15-Person Multidisciplinary Academic Team (9 Programmers, 3 Designers, 3 Artists)",
        duration: "September 2025 – April 2026",
        role: "Technical Lead",
        overview:
          "Machina is a first-person steampunk puzzle-platformer set in an experimental facility, where players sacrifice their own life essence to power a weapon that enables teleportation, blinding light, and enemy manipulation in order to escape. Built on the Ermine Engine — a custom C++ game engine developed by DigiPen students featuring ECS architecture, PBR rendering, Jolt physics, C# scripting, a real-time ImGui editor, and a full asset pipeline. As Tech Lead of a 15-member multidisciplinary team spanning programmers, designers, and artists, I was responsible for both technical direction and hands-on development, ensuring the project remained stable, scalable, and production-ready throughout.",
        contributions: [
          "Led technical decision-making and coordinated development across programmers, designers, and artists on a 15-person team",
          "Designed and implemented asset management workflows to streamline iteration and reduce integration issues",
          "Developed and improved internal tools, including an animation editor and enhancements to the engine editor interface and UX",
          "Contributed to level design, focusing on puzzle readability, player flow, and mechanical clarity",
          "Improved engine usability and stability by refining editor systems and resolving complex runtime issues",
          "Actively supported teammates through debugging, profiling, testing, and code reviews"
        ],
        techStack: ["C++", "Ermine Engine", "ECS", "C# Scripting", "Jolt Physics", "PBR / OpenGL", "ImGui", "FMOD", "Git"],
        videos: [
          { label: "Game Trailer", youtubeId: "nZZCTPWUmuY" },
          { label: "Gameplay Showcase", youtubeId: "o_VmUnK94wQ" }
        ],
        screenshots: [
          require("./assets/images/projects/machina/machina_start.png"),
          require("./assets/images/projects/machina/machina_screenshot1.png"),
          require("./assets/images/projects/machina/machina_screenshot2.png"),
          require("./assets/images/projects/machina/machina_screenshot3.png"),
          require("./assets/images/projects/machina/machina_screenshot4.png")
        ],
        links: [
          { name: "GitHub Repository", url: "https://github.com/kirroko/Ermine-Engine" },
          { name: "Game Trailer", url: "https://youtu.be/nZZCTPWUmuY" },
          { name: "Gameplay Showcase", url: "https://youtu.be/o_VmUnK94wQ" }
        ]
      },
      footerLink: [
        { name: "GitHub Repository", url: "https://github.com/kirroko/Ermine-Engine" },
        { name: "Game Trailer", url: "https://youtu.be/nZZCTPWUmuY" },
        { name: "Gameplay Showcase", url: "https://youtu.be/o_VmUnK94wQ" }
      ]
    },
    {
      slug: "ukemochi",
      image: require("./assets/images/projects/ukemochi/ukemochi_start.png"),
      projectName: "Ukemochi",
      projectDesc: "2D action game built on a custom C++ engine. Play as Mochi, a fox chef slashing through corrupted foes to save a starving world. Tech Lead of an 8-person multidisciplinary team.",
      detail: {
        tagline: "Slash. Harvest. Save the world.",
        genre: "2D Action",
        engine: "CR Engine (Custom C++ Engine by Cozy Raccoons)",
        platform: "PC",
        team: "8-Person Multidisciplinary Academic Team (6 Programmers, 2 Artists)",
        duration: "September 2024 – April 2025",
        role: "Technical Lead",
        overview:
          "Step into the paws of Mochi, a fearless fox chef on a wild culinary adventure! In this fast-paced 2D action game, slash through corrupted foes, snatch up lost souls, and unravel deliciously dark secrets. Brave treacherous dungeons, dodge handcrafted hazards, and cook up a plan to save a starving world by tracking down the leftovers of a long-lost deity. Built entirely on a custom C++ engine developed from the ground up by the team. Featured in the DigiPen Game Gallery, selected for the SGGA SG60 Games showcase and displayed at Singapore Comic Con 2025.",
        contributions: [
          "Led an 8-member multidisciplinary team as Technical Lead, overseeing architecture and engine development",
          "Designed and built a custom C++ game engine from the ground up to support scalable gameplay systems",
          "Implemented core engine systems: Math Library, Physics Engine, Collision System, and Transformation System",
          "Built gameplay-level systems: Dungeon Manager, Soul Manager, and In-Game UI",
          "Integrated engine tools with gameplay systems to enable real-time combat, dynamic dungeon layouts, and smooth player interactions",
          "Collaborated closely with designers and artists to translate creative vision into performant, production-ready systems"
        ],
        techStack: ["C++", "CR Engine", "OpenGL", "ImGui", "FMOD", "Git"],
        videos: [
          { label: "Game Trailer", youtubeId: "0_TAAYTXHKI" },
          { label: "Gameplay Showcase", youtubeId: "nMMa7cYqeYU" },
          { label: "Engine Showcase", youtubeId: "RvnJPcnqqn0" }
        ],
        screenshots: [
          require("./assets/images/projects/ukemochi/ukemochi_start.png"),
          require("./assets/images/projects/ukemochi/ukemochi_screenshot1.png"),
          require("./assets/images/projects/ukemochi/ukemochi_screenshot2.png"),
          require("./assets/images/projects/ukemochi/ukemochi_screenshot3.png")
        ],
        links: [
          { name: "GitHub Repository", url: "https://github.com/kirroko/CREngine" },
          { name: "DigiPen Game Gallery", url: "https://games.digipen.edu/games/ukemochi" },
          { name: "SG60 Games Feature", url: "https://sgga.org.sg/sg60-games" },
          { name: "Game Trailer", url: "https://youtu.be/0_TAAYTXHKI" },
          { name: "Gameplay Showcase", url: "https://youtu.be/nMMa7cYqeYU" },
          { name: "Engine Showcase", url: "https://youtu.be/RvnJPcnqqn0" }
        ]
      },
      footerLink: [
        { name: "GitHub Repository", url: "https://github.com/kirroko/CREngine" },
        { name: "DigiPen Game Gallery", url: "https://games.digipen.edu/games/ukemochi" },
        { name: "SG60 Games Feature", url: "https://sgga.org.sg/sg60-games" },
        { name: "Game Trailer", url: "https://youtu.be/0_TAAYTXHKI" },
        { name: "Gameplay Showcase", url: "https://youtu.be/nMMa7cYqeYU" },
        { name: "Engine Showcase", url: "https://youtu.be/RvnJPcnqqn0" }
      ]
    },
    {
      slug: "orion-chasers",
      image: require("./assets/images/projects/orion-chasers/OC_logo.png"),
      projectName: "Orion Chasers",
      projectDesc: "Space-themed endless runner where players guide Orion the Astronaut through a sci-fi environment, collecting gems and dodging obstacles for the highest score. Published on Google Play.",
      detail: {
        tagline: "Run further. Collect more. Beat your score.",
        genre: "Endless Runner",
        engine: "Unity",
        platform: "Android (Google Play)",
        team: "Solo / Indie",
        duration: "June 2022 – September 2022",
        role: "Solo Developer",
        overview:
          "Orion Chasers is a space-themed endless runner developed and published independently by Dnasok Games. Play as Orion the Astronaut exploring a sci-fi horizon — run as far as possible, collect rare gems across 8 handcrafted layouts, and dodge deadly obstacles to achieve the highest score. Released on Google Play Store for Android on September 11, 2022.",
        contributions: [
          "Designed and built the full endless runner loop: 8 distinct layouts each with unique collectables and obstacles, managed by a Layout Manager and Game Flow Manager",
          "Implemented dual input support via an Input Manager handling both standalone and mobile touch controls",
          "Built the Player Controller and Camera Manager with smooth movement and responsive feel for mobile",
          "Integrated player animations and a curved world shader for the signature arc-horizon visual effect",
          "Developed all game menus: Main Menu, Game, Pause/Options, Results, and Credits panels",
          "Implemented a Save & Load system for persistent high scores and an Audio Manager for music and SFX",
          "Integrated Google AdMob interstitial ads and handled the full Google Play publishing pipeline"
        ],
        techStack: ["C#", "Unity", "Google AdMob", "Google Play SDK", "Git"],
        videos: [
          { label: "Game Trailer", youtubeId: "QQ5hHTTyYzQ" }
        ],
        screenshots: [
          require("./assets/images/projects/orion-chasers/OC_start.png"),
          require("./assets/images/projects/orion-chasers/OC_screenshot1.png"),
          require("./assets/images/projects/orion-chasers/OC_screenshot2.png"),
          require("./assets/images/projects/orion-chasers/OC_screenshot3.png")
        ],
        links: [
          { name: "Game Trailer", url: "https://youtu.be/QQ5hHTTyYzQ" },
          { name: "Google Play", url: "https://play.google.com/store/apps/details?id=com.DnasokGames.OrionChasers" }
        ]
      },
      footerLink: [
        { name: "Game Trailer", url: "https://youtu.be/QQ5hHTTyYzQ" },
        { name: "Google Play", url: "https://play.google.com/store/apps/details?id=com.DnasokGames.OrionChasers" }
      ]
    },
    {
      slug: "tiny-arcade-racers",
      image: require("./assets/images/projects/tiny-arcade-racers/TAR_logo.png"),
      projectName: "Tiny Arcade Racers",
      projectDesc: "Top-down 2.5D arcade racing game with AI opponents, time trials, and vehicle customization. Independently developed and shipped on Steam and Google Play.",
      detail: {
        tagline: "Race. Customise. Compete.",
        genre: "Arcade Racing",
        engine: "Unity",
        platform: "PC (Steam) · Android (Google Play)",
        team: "Solo / Indie",
        duration: "October 2021 – May 2022",
        role: "Solo Developer",
        overview:
          "Tiny Arcade Racers is a top-down 2.5D arcade racing game. Players can compete against AI drivers in the World Tour, race for their best time in Time Trial, or customise their vehicle colours in the in-game garage. Developed and published independently under Dnasok Games for both Windows and Android.",
        contributions: [
          "Developed and published Tiny Arcade Racers as a commercial indie project: released on Steam in May 2022 with 200+ copies sold and 100K+ store page visits, and on Google Play in 2026",
          "Designed and programmed all core gameplay mechanics: racing AI, lap tracking, vehicle physics, and World Tour mode",
          "Built Time Trial mode with ghost car recording and playback for competitive time chasing",
          "Implemented the in-game garage system for vehicle colour customisation",
          "Optimised performance across both PC and mobile platforms for responsive, consistent gameplay",
          "Handled the complete publishing pipeline for Steam (Steamworks) and Google Play including store pages, builds, and compliance"
        ],
        techStack: ["C#", "Unity", "Steamworks SDK", "Google Play SDK", "Git"],
        videos: [
          { label: "Game Trailer", youtubeId: "FiQC6qBMrrQ" }
        ],
        screenshots: [
          require("./assets/images/projects/tiny-arcade-racers/TAR_start.png"),
          require("./assets/images/projects/tiny-arcade-racers/TAR_screenshot1.png"),
          require("./assets/images/projects/tiny-arcade-racers/TAR_screenshot2.png"),
          require("./assets/images/projects/tiny-arcade-racers/TAR_screenshot3.png"),
          require("./assets/images/projects/tiny-arcade-racers/TAR_screenshot4.png")
        ],
        links: [
          { name: "Game Trailer", url: "https://youtu.be/FiQC6qBMrrQ" },
          { name: "Steam", url: "https://store.steampowered.com/app/1989780" },
          { name: "Google Play", url: "https://play.google.com/store/apps/details?id=com.DnasokGames.TinyArcadeRacers" }
        ]
      },
      footerLink: [
        { name: "Game Trailer", url: "https://youtu.be/FiQC6qBMrrQ" },
        { name: "Steam", url: "https://store.steampowered.com/app/1989780" },
        { name: "Google Play", url: "https://play.google.com/store/apps/details?id=com.DnasokGames.TinyArcadeRacers" }
      ]
    },
    {
      slug: "betike",
      image: require("./assets/images/projects/betike/betike-logo.png"),
      projectName: "Betike",
      projectDesc: "Mixed Reality furniture design software that lets users create, customize, and preview furniture catalogues in real-time 3D spaces.",
      detail: {
        tagline: "Design it. Place it. Experience it.",
        genre: "Mixed Reality Design Tool",
        engine: "Unity",
        platform: "Oculus Quest · PC",
        team: "6-Person Multidisciplinary Academic Team (3 Programmers, 3 Artists)",
        duration: "March 2020 – May 2020",
        role: "Physics, UI, and Graphics Programmer",
        overview:
          "Betike is a Mixed Reality design tool that helps furniture designers and consumers visualize products in real-time 3D spaces before purchase. Users can design room layouts, place and customize furniture, adjust indoor and outdoor lighting, save their work, and switch between Mixed Reality and Virtual Reality experiences.",
        contributions: [
          "Implemented physics systems and player controls for interacting with objects in virtual spaces",
          "Developed UI systems for room selection, loading saved work, and displaying instructions",
          "Implemented graphics features including the Lightweight Render Pipeline, lighting, shadows, and post-processing",
          "Built room layouts, furniture interactions, material and colour customization, and lighting controls",
          "Implemented prefab lightmapping and optimized the project for Oculus Quest and PC platforms",
          "Developed save and load functionality, refactored code, documented systems with Doxygen, and recorded demo videos"
        ],
        techStack: ["C#", "Unity", "Mixed Reality", "Virtual Reality", "Oculus Quest", "Lightweight Render Pipeline"],
        videos: [
          { label: "Demo Showcase", youtubeId: "4CqQBswnpzw" }
        ],
        screenshots: [
          require("./assets/images/projects/betike/betike_start.png"),
          require("./assets/images/projects/betike/betike_screenshot1.png"),
          require("./assets/images/projects/betike/betike_screenshot2.png")
        ],
        links: [
          { name: "Demo Showcase", url: "https://youtu.be/4CqQBswnpzw" }
        ]
      },
      footerLink: [
        { name: "Demo Showcase", url: "https://youtu.be/4CqQBswnpzw" }
      ]
    },
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements & Certifications"),
  subtitle: "Certifications, Academic Excellence and Recognition",

  achievementsCards: [
    {
      title: "MongoDB Certified Developer, Associate (C100DEV)",
      subtitle: "MongoDB · Issued September 2026",
      image: require("./assets/images/achievements/MongoDB-Certified-Associate-Developer.png"),
      imageAlt: "MongoDB Certified Developer, Associate Badge",
      footerLink: [
        {
          name: "Show Credential",
          url: "https://learn.mongodb.com/c/zspcJ8P2SvaSwhLPFPyMQg"
        }
      ]
    },
    {
      title: "Google Professional Certificates",
      subtitle: "Google · July–September 2026",
      image: require("./assets/images/achievements/google_logo.png"),
      imageAlt: "Google Logo",
      footerLink: [
        {
          name: "Data Analytics Certificate",
          url: "https://www.coursera.org/account/accomplishments/specialization/ER9JZZ5FBU2Z"
        },
        {
          name: "AI Professional Certificate",
          url: "https://www.coursera.org/account/accomplishments/specialization/69XF8KAN1OMU"
        },
        {
          name: "IT Support Professional Certificate",
          url: "https://www.coursera.org/account/accomplishments/specialization/M4EM6MVQQ1XY"
        },
        {
          name: "Agile Essentials",
          url: "https://www.coursera.org/account/accomplishments/specialization/DN7WC8LI7WKL"
        }
      ]
    },
    {
      title: "Champion – NexGen Tech Talent Day Hackathon",
      subtitle:
        "IMDA, NTUC's e2i, Amazon Web Services, Mandai Wildlife Group · Issued July 2026",
      image: require("./assets/images/achievements/nexgen-tech-talent-day-hackathon.png"),
      imageAlt: "NexGen Tech Talent Day Hackathon Logo",
      footerLink: [
        {
          name: "Show Certificate",
          url: "https://drive.google.com/file/d/1NXsGAR9bHxNqNMnfcJPH0Ny3RvMsS6MB/view?usp=sharing"
        },
        {
          name: "GitHub Repository",
          url: "https://github.com/dnasok/WildSight"
        }
      ]
    },
    {
      title: "GitHub Foundations",
      subtitle:
        "Microsoft · Issued July 2026 · Expires July 2028",
      image: require("./assets/images/achievements/github-foundations.png"),
      imageAlt: "Microsoft / GitHub Logo",
      footerLink: [
        {
          name: "Show Credential",
          url: "https://learn.microsoft.com/api/credentials/share/en-gb/dnasok/CD49961ECD8CCD46?sharingId=241BB7760858284E"
        }
      ]
    },
    {
      title: "Distinction in Business for Digital Media Industry and Principles of Game Design",
      subtitle: "Nanyang Polytechnic · March 2021 & September 2018",
      image: require("./assets/images/education/nyp_logo.jpg"),
      imageAlt: "Nanyang Polytechnic Logo",
      footerLink: []
    },
    {
      title: "Unity Certified Associate: Game Developer",
      subtitle: "Unity · Issued March 2021 · Expired March 2024",
      image: require("./assets/images/achievements/unity-certified-associate-game-developer.png"),
      imageAlt: "Unity Logo",
      footerLink: [
        {
          name: "Show Credential",
          url: "https://www.youracclaim.com/badges/e4a4c880-6362-457a-ad51-63d348871792?source=linked_in_profile"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle: "",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "",
      title: "",
      description: ""
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(""),

  talks: [
    {
      title: "",
      subtitle: "",
      slides_url: "",
      event_url: ""
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji(""),
  subtitle: "",

  // Please Provide with Your Podcast embeded Link
  podcast: [""],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",
  display: false // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me"),
  subtitle:
    "Feel free to send me a message if you are interested in learning more about my work or how we can collaborate on an upcoming project :)",
  //number: "+65 9766 5607",
  email_address: "lum_ko_sand@outlook.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
