export type ServiceIcon =
  | "systems"
  | "network"
  | "performance"
  | "industrial"
  | "multimedia"
  | "backend"
  | "platform";

export type Service = {
  number: string;
  title: string;
  summary: string;
  capabilities: string[];
  icon: ServiceIcon;
  note?: string;
};

export type ServiceGroup = {
  label: string;
  services: Service[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    label: "Systems & infrastructure",
    services: [
      {
        number: "01",
        title: "Systems Programming",
        summary:
          "Software that works close to the machine, where memory, time, and resources are design constraints rather than afterthoughts.",
        capabilities: [
          "C / C++",
          "Linux systems",
          "High-performance",
          "Concurrency",
          "Memory & resources",
          "Cross-platform",
          "Low-level integration",
        ],
        icon: "systems",
      },
      {
        number: "02",
        title: "Network Programming & Distributed Systems",
        summary:
          "Network services and distributed architectures built for concurrency, correct communication, and predictable behavior under load.",
        capabilities: [
          "TCP/IP",
          "High-concurrency services",
          "IPC",
          "Protocols",
          "Client–server",
          "Distributed architecture",
          "Reliability",
        ],
        icon: "network",
      },
      {
        number: "03",
        title: "Performance Engineering",
        summary:
          "Measure first, then make demanding software faster, leaner, and more scalable without trading away correctness.",
        capabilities: [
          "Profiling",
          "CPU & memory",
          "Synchronization",
          "Low latency",
          "Resource utilization",
          "Bottleneck analysis",
          "GPU acceleration",
        ],
        icon: "performance",
      },
      {
        number: "04",
        title: "Backend & Platform Engineering",
        summary:
          "The services and infrastructure that hold a product together: clear APIs, sound data flow, and dependable deployment.",
        capabilities: [
          "REST APIs",
          "Microservices",
          "C++ / Rust / Go",
          "Auth integration",
          "Distributed services",
          "RPC & serialization",
          "Database integration",
          "Containers",
        ],
        icon: "backend",
      },
    ],
  },
  {
    label: "Applied engineering",
    services: [
      {
        number: "05",
        title: "Industrial & Control Systems",
        summary:
          "Software for connected industrial environments, from real-time data flow to monitoring and control applications.",
        capabilities: [
          "Distributed control",
          "Modbus & MQTT",
          "PLC integration",
          "Monitoring & control",
          "Real-time data",
          "Hardware/software integration",
        ],
        icon: "industrial",
        note: "Software integration only — Mimora does not manufacture industrial hardware or PLC devices.",
      },
      {
        number: "06",
        title: "Multimedia & GPU Engineering",
        summary:
          "Pipelines and applications that move pixels, frames, and media efficiently across CPU and GPU.",
        capabilities: [
          "GPU-accelerated processing",
          "OpenCL / CUDA / Metal",
          "Video pipelines",
          "Multimedia applications",
          "Cross-platform plugins",
          "CPU/GPU optimization",
          "Media workflow integration",
        ],
        icon: "multimedia",
      },
      {
        number: "07",
        title: "Cross-platform Applications",
        summary:
          "Native applications that feel at home on every desktop, mobile platform, and engineering workstation.",
        capabilities: [
          "Qt & Qt/QML",
          "Desktop applications",
          "Mobile integration",
          "Cross-platform architecture",
          "Native system integration",
          "Developer tools",
        ],
        icon: "platform",
      },
    ],
  },
];
