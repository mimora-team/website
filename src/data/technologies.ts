export type TechnologyGroup = {
  label: string;
  items: string[];
};

export const technologyGroups: TechnologyGroup[] = [
  {
    label: "Languages",
    items: ["C", "C++", "Rust", "Go", "Python", "TypeScript"],
  },
  {
    label: "Platforms",
    items: ["Linux", "Windows", "macOS", "Android"],
  },
  {
    label: "Frameworks",
    items: ["Qt", "Qt/QML", "Node.js", "NestJS"],
  },
  {
    label: "Networking & communication",
    items: ["TCP/IP", "IPC", "WebRTC", "Matrix", "MQTT", "Modbus"],
  },
  {
    label: "Graphics & acceleration",
    items: ["OpenCL", "CUDA", "Metal"],
  },
  {
    label: "Infrastructure & tooling",
    items: ["Docker", "CMake", "Git", "Protobuf", "Cap'n Proto"],
  },
];
