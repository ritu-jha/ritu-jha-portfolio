// All site content lives here. Edit this file to update the website.

export const profile = {
  name: "Ritu Jha",
  role: "Software Engineer 2",
  company: "Microsoft Azure AI",
  location: "Seattle, WA",
  email: "ritujha1495@gmail.com",
  linkedin: "https://www.linkedin.com/in/ritu--jha/",
  github: "https://github.com/ritu-jha",
  resume: "/Ritu_Jha_Resume.pdf",
  photo: "/ritu.jpg",
  rotating: [
    "LLM inference platforms",
    "GPU capacity at global scale",
    "multi-LoRA model serving",
    "event-driven control planes",
    "AI agents for production ops",
  ],
};

export const stats = [
  { value: "7+", label: "years building large-scale systems" },
  { value: "10x", label: "more LoRA adapters per GPU deployment" },
  { value: "15x", label: "customer onboarding scale at LinkedIn" },
  { value: "70%", label: "alert noise cut in a monitoring revamp" },
];

export const about = [
  "I build the infrastructure that runs AI at scale. At Microsoft Azure AI, I own control-plane systems behind Azure OpenAI, Azure AI Foundry and Azure Machine Learning: how a large language model is deployed, how every request reaches a healthy GPU engine, how scarce GPU capacity is discovered and shared, and how changes roll out safely across every production region.",
  "I like the problems that sit between teams. I write the options down, ship something partners can integrate against early, and stay with the system in production through rollout and on-call. Before Microsoft, I spent three years at LinkedIn building Spark, Kafka and Hadoop data platforms, and my team won LinkedIn's AI DataHack with a deep learning interview feedback tool.",
];

export const pipeline = [
  {
    id: "client",
    title: "Customer request",
    body: "An app calls Azure OpenAI or a model deployed on Azure AI Foundry.",
  },
  {
    id: "route",
    title: "Global routing",
    body: "Traffic routing uses live GPU capacity data from the discovery API I designed and shipped.",
  },
  {
    id: "control",
    title: "Inference control plane",
    body: "My event-driven services create, scale, migrate and route model endpoints without downtime.",
  },
  {
    id: "gpu",
    title: "GPU engines",
    body: "Very large LLMs span hundreds of GPUs; multi-LoRA lets many fine-tuned models share one deployment.",
  },
];

export const featured = [
  {
    title: "Elastic serving for very large LLMs",
    tag: "Microsoft Azure AI",
    body: "Own the control plane for LLMs that span hundreds of GPUs: event-driven .NET services on Orleans, Cosmos DB and Kubernetes that create, scale and route endpoints. Deployments grew more than 100x in five months.",
    tech: ["C#", ".NET", "Orleans", "Cosmos DB", "Kubernetes"],
  },
  {
    title: "GPU capacity discovery",
    tag: "Ambiguity to production",
    body: "Three teams each assumed another owned it. I wrote the options doc, shipped a stub API so the routing team could integrate early, then delivered the API and a regional sync worker to every production region in three weeks.",
    tech: ["API design", "Distributed systems", "Observability"],
  },
  {
    title: "Multi-LoRA serving and Inference Pools",
    tag: "GPU efficiency",
    body: "Compressed adapter metadata that was capped by a database document limit, raising LoRA mounts per deployment 10x, and built the control plane for pooled GPU capacity shared by many fine-tuned models.",
    tech: ["LoRA", "Fine-tuning", "GPU utilization"],
  },
  {
    title: "NVIDIA NIM on Azure AI Foundry",
    tag: "Launched at NVIDIA GTC 2025",
    body: "Delivered the control-plane integration on a compressed timeline: contracts, Marketplace registration and billing for GPU-optimized foundation models.",
    tech: ["NVIDIA NIM", "Azure AI Foundry", "Marketplace"],
  },
  {
    title: "Shadow traffic and safe rollout",
    tag: "Zero customer impact",
    body: "Led mirrored traffic from design to deployment, copying live inference requests to a new GPU deployment so model and engine changes are validated on real load first. Built live endpoint migration with audited operator tooling.",
    tech: ["Canary", "Traffic mirroring", "Safe deployment"],
  },
  {
    title: "AI agents for incident response",
    tag: "AI-assisted engineering",
    body: "Built agent skills for Azure SRE Agent and GitHub Copilot that turn production logs and past incidents into evidence-backed root-cause reports for LLM serving incidents.",
    tech: ["AI Agents", "MCP", "GitHub Copilot", "Kusto"],
  },
];

export type Role = {
  company: string;
  title: string;
  team?: string;
  dates: string;
  location: string;
  points: string[];
};

export const experience: Role[] = [
  {
    company: "Microsoft",
    title: "Software Engineer 2",
    team: "Azure AI, Azure OpenAI Inference Control Plane",
    dates: "Aug 2025 - Present",
    location: "Redmond, WA",
    points: [
      "Own the control plane for elastic serving of LLMs spanning hundreds of GPUs.",
      "Led GPU capacity discovery from an open cross-team question to production in every region; accountable owner for partner teams.",
      "Drove production readiness of a new regional LLM serving control plane; code owner for the service.",
      "Led root-cause analysis for GPU serving incidents, including a fleet-wide database partition-split bug.",
    ],
  },
  {
    company: "Microsoft",
    title: "Software Engineer",
    team: "Azure Machine Learning, Managed Inference",
    dates: "Feb 2023 - Aug 2025",
    location: "Redmond, WA",
    points: [
      "Delivered the NVIDIA NIM integration on Azure AI Foundry for its NVIDIA GTC 2025 launch.",
      "Led shadow (mirrored) traffic; scaled multi-LoRA serving 10x; built the Inference Pools control plane.",
      "Feature owner for Workspace Managed VNet; secured pipelines with federated credentials. Promoted to Software Engineer 2.",
    ],
  },
  {
    company: "Microsoft",
    title: "Software Engineer Intern",
    team: "Azure Machine Learning",
    dates: "Jun 2022 - Sep 2022",
    location: "Redmond, WA",
    points: [
      "Took an open question to a design, a working proof of concept and a demo in about ten weeks.",
    ],
  },
  {
    company: "LinkedIn",
    title: "Software Engineer",
    dates: "Jul 2018 - Aug 2021",
    location: "Bengaluru, India",
    points: [
      "Re-architected the ATS data-migration pipeline on Spark, Kafka, Gobblin and Azkaban, scaling customer onboarding 15x (100 to 1,500 companies).",
      "Won LinkedIn's AI DataHack with Smart Feedback, a deep learning interview feedback pipeline.",
      "Led a monitoring revamp that cut alert noise 70% and fixed 200+ broken graphs.",
      "Built Hadoop grid automation behind data pipelines for features such as People You May Know.",
    ],
  },
];

export const earlier = [
  { company: "Smartprix", title: "Software Development Intern", dates: "2017", note: "Full-stack coding-test platform; pre-placement job offer" },
  { company: "Google", title: "Facilitator, Applied CS with Android", dates: "2016 - 2017", note: "Led workshops and hackathons on algorithms and AI" },
  { company: "IIT Delhi", title: "Research Intern", dates: "2015 - 2016", note: "Optimized the Tejas micro-architectural simulator" },
  { company: "Localinger", title: "Android and Web Development Intern", dates: "2015", note: "Built a hyper-local resale marketplace app" },
];

export const projects: { title: string; badge: string; body: string; tech: string[]; link?: string }[] = [
  {
    title: "Smart Interview Feedback",
    badge: "LinkedIn AI DataHack winner",
    body: "A deep learning pipeline that transcribes interview audio, detects questions, summarizes answers and drafts feedback, targeting the ~36K person-hours a year spent writing interview feedback.",
    tech: ["Deep Learning", "Speech-to-text", "NLP"],
  },
  {
    title: "Co-author Relationship Prediction",
    badge: "M.Tech thesis",
    body: "Optimized a deep belief network for link prediction in a co-authorship network, reaching 93% accuracy vs. SVM (85%), Random Forest (83%) and a standard neural network (70%).",
    tech: ["Deep Learning", "Graph features", "Python"],
  },
  {
    title: "Heart Disease Prediction with a PSO-optimized DBN",
    badge: "Published, ICTCS 2019",
    link: "https://github.com/ritu-jha/IMPROVISED-NATURE-INSPIRED-DEEP-BELIEF-NETWORK-AND-ITS-APPLICATION-IN-HEART-DISEASE-",
    body: "Used Particle Swarm Optimization to tune deep belief network layers, reaching 90% and 94% accuracy on standard heart-disease datasets. Won Best B.Tech Project.",
    tech: ["Deep Belief Networks", "Optimization", "Healthcare ML"],
  },
  {
    title: "Apartment and Roommate Finder",
    badge: "Best Tech Award, UCI",
    link: "https://github.com/ritu-jha/roommate-finder-client-master",
    body: "A web app with an AI/ML recommendation engine that suggests like-minded roommates nearby based on budget, move-in date, lifestyle habits and interests.",
    tech: ["React", "MongoDB", "Recommendations", "Google Maps API"],
  },
];

export const skills = [
  { group: "AI Infrastructure", items: ["LLM Inference", "Model Serving", "Multi-GPU Serving", "Multi-LoRA", "NVIDIA NIM", "GPU Capacity", "Inference Routing", "Shadow Traffic", "MLOps"] },
  { group: "Generative AI", items: ["RAG", "LLM Evals", "Agentic AI", "AI Agents", "Prompt Engineering", "MCP", "GitHub Copilot"] },
  { group: "Machine Learning", items: ["PyTorch", "TensorFlow", "scikit-learn", "Pandas", "NumPy", "Deep Learning", "NLP", "Transfer Learning", "Fine-Tuning (LoRA)"] },
  { group: "Cloud & Distributed", items: ["Microsoft Azure", "Azure OpenAI", "Azure AI Foundry", "Azure ML", "Kubernetes", "Orleans", "Microservices", "Event-Driven Architecture", "System Design"] },
  { group: "Data", items: ["Spark", "Kafka", "Hadoop", "Azure Data Factory", "Cosmos DB", "MongoDB", "MySQL", "Prometheus", "Grafana", "Kusto"] },
  { group: "Languages", items: ["C#", "Python", "Java", "C++", "C", "SQL", "JavaScript"] },
];

export const education = [
  { school: "University of California, Irvine", degree: "Master of Computer Science", detail: "GPA 3.86/4.0", dates: "2021 - 2022" },
  { school: "IIIT Gwalior", degree: "Integrated B.Tech + M.Tech, Information Technology", detail: "GPA 3.85/4.0", dates: "2013 - 2018" },
];

export const certifications = [
  "Microsoft AI & ML Engineering Professional Certificate",
  "Red Hat Certified Engineer (RHCE), RHEL 7",
  "Red Hat Certified System Administrator (RHCSA), RHEL 7",
  "Advanced Java, NIIT Limited",
];

export const publication = {
  title: "Heart Disease Prediction using Deep Belief Network Optimized by Particle Swarm Optimization",
  venue: "Proceedings of ICTCS 2019, CRC Press (Taylor & Francis)",
};

export const awards = [
  "Winner, LinkedIn AI DataHack",
  "Top Projects, LinkedIn Women in Tech Engineering Tech Fair 2019",
  "UCI ICS BRAID Scholarship for the Grace Hopper Celebration, 2021 and 2022",
  "INSPIRE Merit Scholarship, Government of India",
  "CSIR Program for Youth on Leadership in Science (CPYLS)",
  "Best Athlete (Girls) and Legendary Player (Athletics), Twaran",
];

export const afterWork = {
  title: "Where you'll find me after work",
  photos: [
    { src: "/after-work-spartan.jpg", position: "57% 50%", width: 1179, height: 775, caption: "Spartan 10K Obstacle Course Race", tag: "Race day", alt: "Ritu Jha climbing over a beam obstacle at a Spartan 10K obstacle course race" },
    { src: "/after-work-rainier.jpg", position: "50% 50%", width: 1179, height: 1159, caption: "Hiking the Skyline Trail, Mt. Rainier", tag: "Trail day", alt: "Ritu Jha with arms outstretched on the Skyline Trail in front of Mt. Rainier" },
    { src: "/after-work-snow.jpg", position: "50% 50%", width: 1179, height: 1450, caption: "Snowshoeing on a frozen lake in 100% snow", tag: "Snowy day", alt: "Ritu Jha snowshoeing on a frozen lake with arms outstretched in falling snow" },
  ],
};
