import type { IconType } from 'react-icons';
import { 
  SiCplusplus,  
  SiPython, 
  SiHtml5, 
  SiGit, 
  SiGithub,
  SiCisco 
} from 'react-icons/si';

// استيراد أيقونات جافا و CSS من FontAwesome
import { FaJava, FaCss3Alt } from 'react-icons/fa';

export interface Technology {
    name: string;
    category: string;
    icon: IconType;
    color: string;
}

export const technologies: Technology[] = [
    // Programming Languages
    { name: 'C++', category: 'Programming Language', icon: SiCplusplus, color: '#00599C' },
    { name: 'Python', category: 'Programming Language', icon: SiPython, color: '#3776AB' },
    { name: 'Java', category: 'Programming Language', icon: FaJava, color: '#f89820' }, 
    
    // Markup & Styling
    { name: 'HTML', category: 'Markup', icon: SiHtml5, color: '#E34F26' },
    { name: 'CSS', category: 'Styling', icon: FaCss3Alt, color: '#1572B6' }, // <-- تم استخدام FaCss3Alt لحل المشكلة

    // Networking / Tools
    { name: 'Cisco Packet Tracer', category: 'Networking', icon: SiCisco, color: '#1BA0D7' },

    // Version Control
    { name: 'Git', category: 'Version Control', icon: SiGit, color: '#F05032' },
    { name: 'GitHub', category: 'Version Control Platform', icon: SiGithub, color: '#FFFFFF' },
];