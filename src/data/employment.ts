export interface Job {
  title: string;
  role: string;
  type: string;
  period: string;
  description: string;
  link: string | null;
}

export const jobs: Job[] = [
  {
    title: 'Information Systems Institute ISI in Egyptian army',
    role: 'Network Programmer and IT',
    type: 'Army-employed',
    period: 'Jun 2025 - Jun 2026',
description: '• Developing and working on the network to achieve the best results by preventing data delays and resolving routing loops and VPN issues, and fixing bugs/issues. • Network management: Designing and linking confidential device information and ensuring secure and efficient communication. • Assisted in the configuration of network systems including routers and switches, improving overall network speed by +25%.',   
     link: '',
  },
  {
    "title": "Cisco Networking Academy program",
    "role": "Network programming CCNAv7: Switching, Routing, and Wireless Essentials",
    "type": "Internship · Remote",
    "period": "Jan 2022 - Mar 2022 ",
    "description": "• Build a small to medium-sized LAN, segment it using VLANs, and secure its ports. • Connecting separate branches together using static routers, making the network work without interruption even if some cables or routers fail (Redundancy). • Activating services such as DHCP to facilitate network management.",   
     link: null,
  },
  {
    "title": "Cisco Networking Academy program",
    "role": "Network programming CCNAv7: Enterprise Networking,Security, and Automation",
    "type": "Internship · Remote",
    "period": "Apr 2022 - May 2022 ",
    link: null,
    "description": "• Managing an enterprise network that uses the OSPF dynamic routing protocol. • Designing and troubleshooting advanced Access Control Lists (ACLs) for network security. • Connect remote branches using secure VPN technologies.",
  },
  
  {
    "title": "Huawei ICT Academy",
    "role": "HCIA-Datacom,HCIA-Security",
    "type": "Internship · Remote",
    "period": "Jun 2023 - Oct 2023 ",
    link: null,
    "description": "The practical and technical application of the eNSP program covers the fundamentals of IP protocol (IPv4 , IPv6), routing and switching, WLAN, Huawei Next-Generation Firewalls, security policies, network access control, encryption technologies, and Virtual Private Networks (VPNs) such as IPSec VPN and SSL VPN. Finally, it covers attack defense technologies",
  }
  
];
