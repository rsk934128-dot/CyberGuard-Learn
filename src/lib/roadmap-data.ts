import type { ComponentType } from "react";
import { Network, Terminal, Code, Globe, ShieldCheck, Search, Youtube, Lightbulb } from "lucide-react";

export type Resource = {
  label: string;
  url: string;
  icon?: ComponentType<any>;
};

export type Task = {
  title: string;
  description?: string;
  resources?: Resource[];
  code?: string;
};

export type Step = {
  id: string;
  title: string;
  duration: string;
  icon: ComponentType<any>;
  description: string;
  tasks: Task[];
};

const createYoutubeSearchUrl = (query: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
const createGoogleSearchUrl = (query: string) => `https://www.google.com/search?q=${encodeURIComponent(query)}`;

export const roadmapData: Step[] = [
  {
    id: "step-1",
    title: "Networking & Linux Basics",
    duration: "১ম – ২য় মাস",
    icon: Network,
    description: "ইন্টারনেট, নেটওয়ার্ক এবং Linux অপারেটিং সিস্টেম কিভাবে কাজ করে তার বেসিক জ্ঞান অর্জন করা।",
    tasks: [
      {
        title: "Computer Networking কনসেপ্ট বুঝা",
        description: "যা বুঝতে হবে: IP address, MAC address, Router, Switch, Modem, Port (80, 443, 22), LAN, WAN, Internet.",
        resources: [
          { label: "Networking Tutorial", url: createYoutubeSearchUrl("Computer Networking Bangla tutorial"), icon: Youtube },
          { label: "What is IP address?", url: createYoutubeSearchUrl("What is IP address Bangla"), icon: Youtube },
          { label: "What is DNS?", url: createYoutubeSearchUrl("What is DNS Bangla"), icon: Youtube },
          { label: "HTTP vs HTTPS", url: createYoutubeSearchUrl("What is HTTP HTTPS Bangla"), icon: Youtube },
        ],
      },
      {
        title: "Linux বেসিক কমান্ড শিখা",
        description: "আপনার 4GB RAM আছে, তাই VirtualBox + Linux আরামসে চলবে। প্রথমে VirtualBox ও Ubuntu ইনস্টল করুন।",
        resources: [
          { label: "Install VirtualBox", url: createYoutubeSearchUrl("Install VirtualBox Windows Bangla"), icon: Youtube },
          { label: "Install Ubuntu", url: createYoutubeSearchUrl("Install Ubuntu in VirtualBox Bangla"), icon: Youtube },
          { label: "Linux Command Line", url: createYoutubeSearchUrl("Linux command line Bangla"), icon: Youtube },
        ],
        code: `# যে কমান্ডগুলো প্র্যাকটিস করবেন:\nls, cd, pwd\nmkdir, rm, cp, mv\ncat, nano\nsudo, apt update, apt install`
      },
    ],
  },
  {
    id: "step-2",
    title: "Python & Web Basics",
    duration: "৩য় – ৪র্থ মাস",
    icon: Code,
    description: "প্রোগ্রামিং এবং ওয়েব টেকনোলজির ভিত্তি স্থাপন করা, যা ছাড়া সার্ভার, টুল বা অটোমেশন বোঝা কঠিন।",
    tasks: [
      {
        title: "Python Programming শিখা",
        description: "Python Ethical Hacking-এর জন্য খুবই ভালো ভাষা। একটি ভালো বাংলা সিরিজ বেছে নিয়ে শেষ করুন। শিখবেন: variable, data type, if/else, loop, list, function, file read/write.",
        resources: [
          { label: "Python Tutorial", url: createYoutubeSearchUrl("Python Bangla tutorial for beginners"), icon: Youtube },
        ],
        code: `# ছোট এক্সারসাইজ:\n- টেবিল প্রিন্ট\n- ক্যালকুলেটর\n- গেসিং গেম`
      },
      {
        title: "Web Basics (HTML, CSS, JS)",
        description: "Ethical Hacking মানে Web Security শেখা খুব গুরুত্বপূর্ণ। লক্ষ্য: HTML ট্যাগ, CSS স্টাইলিং এবং JavaScript কীভাবে কাজ করে তার বেসিক ধারণা নেওয়া।",
        resources: [
          { label: "HTML Tutorial", url: createYoutubeSearchUrl("HTML Bangla tutorial"), icon: Youtube },
          { label: "CSS Tutorial", url: createYoutubeSearchUrl("CSS Bangla tutorial"), icon: Youtube },
          { label: "JavaScript Basics", url: createYoutubeSearchUrl("JavaScript Bangla basic tutorial"), icon: Youtube },
        ],
      },
    ],
  },
  {
    id: "step-3",
    title: "Security Concepts & Legal Practice",
    duration: "৫ম – ৬ষ্ঠ মাস",
    icon: ShieldCheck,
    description: "এখন থেকে আসল মজা: Security-র জগতে প্রবেশ এবং বৈধভাবে হ্যাকিং অনুশীলন করা।",
    tasks: [
      {
        title: "OWASP Top 10 সম্পর্কে ধারণা নেওয়া",
        description: "Web Application-এর সবচেয়ে সাধারণ ১০টি দুর্বলতা সম্পর্কে জানুন। নামগুলো চিনুন: SQL Injection, Cross-Site Scripting (XSS), CSRF, Broken Authentication ইত্যাদি।",
        resources: [
          { label: "OWASP Top 10", url: createGoogleSearchUrl("OWASP Top 10 Bangla"), icon: Search },
        ],
      },
      {
        title: "PortSwigger Web Security Academy",
        description: "এখানে বিভিন্ন ল্যাবে গেমের মতো হ্যাকিং প্র্যাকটিস করুন। এটি সম্পূর্ণ লিগাল। SQL Injection, XSS এর ল্যাবগুলো দিয়ে শুরু করতে পারেন।",
        resources: [
          { label: "Web Security Academy", url: "https://portswigger.net/web-security", icon: Globe },
        ],
      },
      {
        title: "TryHackMe প্ল্যাটফর্মে অনুশীলন",
        description: "ফ্রি একাউন্ট খুলে “Introduction”, “Pre-Security”, “Web Fundamentals” রুমগুলো দিয়ে শুরু করুন।",
        resources: [
          { label: "TryHackMe", url: "https://tryhackme.com", icon: Globe },
          { label: "Bangla Walkthrough", url: createYoutubeSearchUrl("TryHackMe Bangla walkthrough"), icon: Youtube },
        ],
      },
    ],
  },
  {
    id: "step-4",
    title: "Next Steps & Specialization",
    duration: "৬ মাস পর থেকে",
    icon: Lightbulb,
    description: "বেসিক সম্পন্ন করার পর, এখন প্রফেশনাল লেভেলের দিকে মনোযোগ দেওয়ার সময়।",
    tasks: [
        {
            title: "সার্টিফিকেশন কনসেপ্ট বোঝা",
            description: "ক্যারিয়ার গড়তে চাইলে এই সার্টিফিকেশনগুলোর সিলেবাস ও কনসেপ্টগুলো নিয়ে পড়াশোনা শুরু করতে পারেন।",
            resources: [
                { label: "CompTIA Security+", url: createGoogleSearchUrl("CompTIA Security+ concepts"), icon: Search },
                { label: "CEH Concepts", url: createGoogleSearchUrl("Certified Ethical Hacker concepts"), icon: Search },
                { label: "OSCP Path", url: createGoogleSearchUrl("OSCP learning path"), icon: Search },
            ],
        },
        {
            title: "গভীরভাবে Penetration Testing শেখা",
            description: "বেসিক ধারণা পাকা হলে, এবার আরও অ্যাডভান্সড টুলস এবং টেকনিক যেমন Metasploit, Burp Suite Pro, এবং বিভিন্ন exploit development-এর দিকে মনোযোগ দিন।",
        },
        {
            title: "নৈতিকতা ও আইন মেনে চলা",
            description: "যতই স্কিল বাড়ুক, নিয়ত ঠিক রাখুন। অনুমতি ছাড়া কারো সিস্টেমে প্রবেশ করা থেকে বিরত থাকুন। সাইবার ক্রাইম একটি গুরুতর অপরাধ।",
        }
    ]
  }
];
