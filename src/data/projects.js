import splitUpPreview from "../assets/splitup.png";

const splitUpUrl = "https://splitup-webapp.vercel.app/";

export const projects = [
{
    id: "splitup",
    fileName: "splitup.project.md",
    title: "SplitUp",
    tagline: "Account-free bill splitting with receipt scanning and PayNow QR codes",
    stack: ["React", "JavaScript", "Tesseract.js", "Web Crypto API", "Vercel"],
    description: "I built SplitUp so friends could settle a shared meal without signing up or keeping a running balance. One person scans the receipt, assigns each dish to the people who shared it and sends a single link to the group. Each friend picks their name to see their share and an optional PayNow QR code.",
    links: [
      { label: "Live app", url: splitUpUrl },
    ],
    preview: {
        src: splitUpPreview,
        alt: "SplitUp sample dinner showing item assignments and a S$72.60 bill divided among four friends",
        url: splitUpUrl,
        label: "Try the sample bill",
    },
    sections: [
        {
            title: "How it works",
            bullets: [
                "Receipt scanning runs in the browser. The app corrects perspective and compares OCR results against the printed total so users can review likely mistakes.",
                "The app distributes charges and discounts proportionally. For overseas meals, it converts the total to SGD and allocates rounding differences so every cent is accounted for.",
                "Each link carries an encrypted bill snapshot and its key. Anyone with the link can view the split, while the receipt image stays on the original device."
            ]
        }
    ],
},
{
    id: "daily-code",
    fileName: "daily-code.project.md",
    title: "Daily Code",
    tagline: "AI-assisted coding practice with execution-validated questions and Kubernetes Jobs",
    stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Docker Compose", "Kubernetes (kind)", "Calico", "Qwen / Llama"],
    description: `A personal coding platform designed to make consistent practice approachable. Learners can follow a daily challenge or choose a topic-based side quest, solve it in Python, C++ or Java, and earn credit toward the same daily streak.

The central engineering feature is an AI question-generation pipeline that checks reference implementations in isolated execution environments before making an exercise available. Visible grading cases and guided AI coaching help learners understand their results.`,
    links: [
      { label: "GitHub", url: "https://github.com/yhnothere/Daily-Code" },
    ],
    video: { type: "drive", driveFileId: "1uiGzX_iH-SsKHbiIPkKPOChP2nhFrLNN" },
    sections: [
        {
            title: "The learning experience",
            bullets: [
                "Daily challenges and topic practice in Arrays, Hashmaps, and Searching & Sorting, with Easy and Medium options.",
                "Python, C++ and Java editors with language-server support, saved drafts, submission history and per-case execution timings.",
                "Seven visible grading cases for generated questions. Accepted submissions from either route count toward one streak day, using a Singapore-midnight reset.",
                "Local AI coaching for partial hints and code-specific complexity explanations, with response validation and guardrails against complete solutions."
            ]
        },
        {
            title: "Generation pipeline",
            body: "Generation runs in the background with progress updates. A candidate is published only after its validation checks pass.",
            steps: [
                "Generate a structured problem, examples, an efficient reference implementation and a separate brute-force implementation.",
                "Check the response format, Python syntax and required entry point without executing generated code on the host.",
                "Run both implementations on seven grading inputs and seven additional validation inputs in isolated containers or Kubernetes Jobs.",
                "Compare all 14 results and verify the stated example outputs. Reject execution failures, disagreements and invalid outputs.",
                "Feed rejection details into a bounded repair loop: at most three attempts, with a fallback model on the final attempt.",
                "Save validated questions and private audit records in PostgreSQL. Keep reference code out of public API responses and coach context."
            ]
        },
        {
            title: "Docker and Kubernetes architecture",
            body: "The application runs in a local, single-node kind cluster. Docker Compose manages the AI inference containers outside Kubernetes.",
            architecture: [
                ["Frontend", "React and Monaco, served by nginx in a Deployment; local port-forward access."],
                ["Backend", "FastAPI Deployment and Service, with schema initialization and readiness/liveness probes."],
                ["Storage", "PostgreSQL StatefulSet and persistent volume for questions and submission history."],
                ["Execution", "Short-lived Jobs in a separate runner namespace, with deadlines, resource limits, non-root execution and automatic cleanup."],
                ["Isolation", "Calico-enforced deny-all runner NetworkPolicy, checked with reachable positive controls before execution is enabled."],
                ["Local inference", "Qwen2.5-Coder-7B with a Llama 3.1 8B fallback, served through llama.cpp on a private Docker network."]
            ]
        },
        {
            title: "Validation and engineering lessons",
            bullets: [
                "A live generated Hashmaps exercise passed 14 differential comparisons across four real Kubernetes Jobs. Earlier candidates were rejected for invalid Python and disagreement between implementations.",
                "Automated tests cover rejected candidates, bounded retries, private reference-data handling, history integration, runner cleanup and backup validation. Frontend type checks and production builds were also run.",
                "Diagnosed a case where model health checks passed on Windows but failed inside Kubernetes: the Pod address range overlapped Docker Desktop's host address. Private Docker-network endpoints restored the connection path without replacing the database.",
                "Added Windows launchers for Docker readiness and app startup, service-status reporting, and versioned database backup/restore with a pre-restore safety backup."
            ]
        },
        {
            title: "Scope and tradeoffs",
            body: "This is a personal local application, not a public multi-user judge. Execution checks establish consistency, not proof of correctness, optimality or independence between AI-written solutions. The runner's result protocol is not tamper-proof. Generation currently uses one backend process; restarting it interrupts in-flight work. The initial question format accepts an integer list and returns one integer."
        }
    ]
},

{
    id: "3d-game-engine",
    fileName: "3d-game-engine.project.md",
    title: "Alchemication",
    tagline: "C++ Game Engine with ECS (Entity Component System) Architecture",
    stack: ["C++", "Visual Studio", "NVIDIA PhysX"],
    description: `Architected a custom 3D game engine utilizing an Entity Component System (ECS) architecture. 
Integrated NVIDIA PhysX for complex rigid body dynamics, collision detection, and constraint solving, 
alongside GPU-accelerated particle simulations using NVIDIA Flex. Built real-time physics debug visualization tools.`,
    links: [
        { label: "GitHub", url: "https://github.com/jazwinn/Kos-Engine-2.0" },
    ],
    video: {
        type: "drive", 
        driveFileId: "1eCP_DxglzMFaqQlqQTZqURqVy2Wmduft", 
    },
},
{
    id: "2d-game-engine",
    fileName: "2d-game-engine.project.md",
    title: "Slip Away",
    tagline: "Object-oriented 2D engine with a custom-built physics library",
    stack: ["C++", "Visual Studio", "OpenGL"],
    description: `Designed and engineered a proprietary 2D game engine from scratch to power the platformer "Slip Away." 
Bypassed external physics engines to architect a custom physics library, implementing advanced collision detection algorithms 
and rigid body dynamics based on industry-standard real-time collision research.`,
    links: [
      
    ],
    video: {
      type: "youtube",
      youtubeId: "B4lyOpSkRWo",
    },
},
{
    id: "mobile-computing-project",
    fileName: "ml-grocery-assistant.project.md",
    title: "ML-Powered Grocery Recipe Assistant",
    tagline: "Android app using on-device Computer Vision and local LLMs with RESTful APIs for recipe generation",
    stack: ["Android Studio", "Kotlin", "Google ML Kit", "Spoonacular API"],
    description: `An Android application that combines on-device computer vision and local LLM inferencing. 
Utilizes Google ML Kit for real-time ingredient detection from camera feeds. Features an offline pipeline 
using Llama 3.2 via Ollama and the Spoonacular API to synthesize detected inventory into custom culinary instructions.`,
    links: [
      { label: "GitHub", url: "https://github.com/yhnothere/MobileComputingProject" },
    ],
    video: {
      type: "drive",
      driveFileId: "1-JSnIzrhZr7SK__mSc2ijankkq9zkfHJ", 
    },
},
{
    id: "cloud-computing-project",
    fileName: "coffee-sommelier-storepage.project.md",
    title: "Serverless Coffee Sommelier",
    tagline: "Vercel-hosted web application featuring an AI recommendation bot",
    stack: ["Vercel Serverless", "Next.js", "Amazon EC2", "DynamoDB", "Amazon Cognito", "Llama 3.2 (Ollama)"],
    description: `A scalable, serverless web application deployed on Vercel designed for a coffee bean storefront. 
Integrates a locally hosted LLM functioning as an AI sommelier to recommend beans via advanced prompting. 
Backed by a data pipeline using DynamoDB and secured with Amazon Cognito for robust user authentication.`,
    links: [
      { label: "GitHub", url: "https://github.com/yhnothere/CloudComputingProject" },
    ],
    video: {
      type: "drive",
      driveFileId: "12pIghe5GkXmcLDik0XcDnznSIwQjg45Z", 
    },
},
{
    id: "procedural-generation",
    fileName: "procedural-generation.project.md",
    title: "3D Procedural Environment Generation",
    tagline: "Algorithmic generation using cellular automata and BSP",
    stack: ["C++", "Algorithms", "Data Structures", "AI"],
    description: `An advanced algorithmic project focusing on procedural generation of complex 3D environments. 
Engineered a pipeline utilizing 3D cellular automata, Perlin worms, and Binary Space Partitioning (BSP) to dynamically 
generate and optimize spatial data structures. Demonstrates strong fundamentals in applied mathematics and algorithm design.`,
    links: [
      { label: "GitHub", url: "https://github.com/jazwinn/Procedural-Cave-Generation" },
    ],
},
];  