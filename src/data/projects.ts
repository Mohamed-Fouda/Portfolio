import ProjectBank from "../assets/ProjectBank.jpeg";

export interface Project {
  title: string;
  description: string;
  href: string;
  image: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    title: "Emulation of Financial Institutions Banking",
   description: 
   "Overview: The project focuses on designing and emulating a secure, reliable, and robust network infrastructure specifically tailored for a financial institution or bank. • Key Challenges Addressed: The presentation tackles common networking issues such as the single-point-of-failure drawbacks of centralized network designs, latency and throughput problems, routing loops and instability, and the security risks associated with unconfigured Site-to-Site and Remote Access VPNs. • Proposed Solutions: To resolve these challenges, the network design implements a Hierarchical Network Design to improve reliability and performance, the Cyclic Redundancy Check (CRC) Algorithm for early error detection, the EIGRP Routing Protocol for fast convergence, DMVPN for scalable site-to-site connections, and the PPTP Protocol for secure remote access. • Objectives & Security: The primary business goals are to protect sensitive financial data, ensure 24/7 availability, maintain optimal network performance, and remain cost-effective. The project extensively utilizes Cisco ASA Firewalls to enforce strict network security policies, providing stateful firewall inspection, intrusion prevention systems (IPS), and advanced malware protection.",
    href: "https://github.com/Mohamed-Fouda/Emulation-of-Financial-Institutions-Banking",
    image: ProjectBank,
    tags: [
      " Cisco packet tracer",
      "Hierarchical Network Design",
      "Routing Protocol(EIGRP)",
      "VPN:(DMVPN),(PPTP),(SSH)",
      "CRC (Cyclic Redundancy Check)",
      "Firewalls",
      "Routers & Switches",
      "VLANs",
      "DHCP",
    ],
  },
];
