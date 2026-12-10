/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId = 'home' | 'about' | 'contact';

export interface TeamMember {
  name: string;
  role: string;
  country: string;
  countryCode: string;
  image: string;
  bio?: string;
}

export interface ValueItem {
  title: string;
  tagline: string;
  color: string;
  description: string;
}

export interface ContactSubmission {
  id: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
  googleSheetsStatus?: 'confirmed' | 'pending' | 'failed';
  whatsappOpened?: boolean;
}

export const PLU_CONTACT = {
  businessName: 'People Like Us (PLU)',
  phoneDisplay: '08131326315',
  phoneTel: '+2348131326315',
  whatsappDisplay: '+2348131326315',
  whatsappInternational: '+2348131326315',
  whatsappRaw: '2348131326315',
  whatsappClickToChatUrl: 'https://wa.me/2348131326315',
  email: 'info@peoplelikeus.org',
  location: 'Lagos, Nigeria · Pan-African Hubs (Cameroon & Rwanda)'
} as const;

export const OFFICIAL_TEAM: TeamMember[] = [
  {
    name: 'Victor Aberejesu (ABERE)',
    role: 'Founder / Team Lead',
    country: 'Nigeria',
    countryCode: 'NGA',
    image: '/assets/images/team_victor_abere.png',
    bio: 'Founder and Team Lead of People Like Us. Passionate about empowering data analysts to think deeply, ask the right questions, and translate complex data into real decisions.'
  },
  {
    name: 'Faith Olayiwola',
    role: 'Program Coordinator',
    country: 'Nigeria',
    countryCode: 'NGA',
    image: '/assets/images/team_faith_olayiwola.png',
    bio: 'Directs community learning tracks and monthly cohort schedules to ensure every analyst receives consistent guidance and growth.'
  },
  {
    name: 'Aminat Ogunlesi',
    role: 'Documentation Lead',
    country: 'Nigeria',
    countryCode: 'NGA',
    image: '/assets/images/team_aminat_ogunlesi.png',
    bio: 'Maintains documentation standards, knowledge repositories, and curated thinking frameworks across community projects.'
  },
  {
    name: 'Roqeebat Mustapha',
    role: 'Community Manager',
    country: 'Nigeria',
    countryCode: 'NGA',
    image: '/assets/images/team_roqeebat_mustapha.png',
    bio: 'Champions member engagement, creates welcoming peer spaces, and fosters vibrant discussions where no analyst walks alone.'
  },
  {
    name: 'Epole Giselle',
    role: 'Quality Assurance Lead 1',
    country: 'Cameroon',
    countryCode: 'CMR',
    image: '/assets/images/team_epole_giselle.png',
    bio: 'Oversees analytical rigor and project deliverables, ensuring learning challenges meet professional industry standards.'
  },
  {
    name: 'Oluwasegun Kolade',
    role: 'Ass. Program Coordinator',
    country: 'Nigeria',
    countryCode: 'NGA',
    image: '/assets/images/team_oluwasegun_kolade.png',
    bio: 'Assists in coordinating hands-on data challenges, cohort peer reviews, and bi-weekly learning check-ins.'
  },
  {
    name: 'Olayinka Samuel',
    role: 'Social Media Manager',
    country: 'Nigeria',
    countryCode: 'NGA',
    image: '/assets/images/team_olayinka_samuel.png',
    bio: 'Shares community stories, spotlighting member breakthroughs, upcoming webinars, and public analytical discussions.'
  },
  {
    name: 'Gatete Jimmy',
    role: 'Quality Assurance Co-Lead',
    country: 'Rwanda',
    countryCode: 'RWA',
    image: '/assets/images/team_gatete_jimmy.png',
    bio: 'Co-leads evaluation frameworks and practical problem assessments, upholding the community standard of proven excellence.'
  }
];

export const OFFICIAL_VALUES: ValueItem[] = [
  {
    title: 'Growth',
    tagline: 'We keep learning and improving, no matter our level.',
    color: '#33FF32',
    description: 'Whether you are just taking your first steps into data or already leading projects, growth is a permanent mindset. We celebrate incremental progress and continuous development.'
  },
  {
    title: 'Depth',
    tagline: 'We think beyond tools, understanding problems before solving them.',
    color: '#000078',
    description: 'Technical tools execute instructions, but human judgment frames the challenge. We prioritize root-cause questioning, context exploration, and rigorous analytical thinking.'
  },
  {
    title: 'Impact',
    tagline: 'We do work that leads to real decisions and real value.',
    color: '#00BFBF',
    description: 'Data analysis is only as valuable as the decisions it clarifies. We train our members to communicate clearly and deliver tangible outcomes for businesses and communities.'
  },
  {
    title: 'Collaboration',
    tagline: 'We learn, work and look out for each other.',
    color: '#000078',
    description: 'We believe that analytical growth is accelerated when shared. We sharpen each other through constructive feedback, shared resources, and mutual accountability.'
  }
];

export const CODE_OF_CONDUCT = [
  {
    title: 'Participate fully',
    body: 'This is a community built on contribution, not observation. Share ideas, join discussions, and show up for activities.'
  },
  {
    title: 'Stay consistent',
    body: 'Growth here depends on presence. If life gets in the way, tell us. Long, unexplained silence affects your place in the community.'
  },
  {
    title: 'Add value, not noise',
    body: "Skip irrelevant posts, spam, and links dropped only for attention. Every contribution should be worth someone's time."
  },
  {
    title: 'Help others grow',
    body: 'Share what you know. Guide someone newer than you. Your experience is part of what makes PLU work.'
  },
  {
    title: 'Stay open',
    body: 'Welcome feedback, question your own thinking, and keep improving how you approach problems.'
  },
  {
    title: 'Treat each other with respect',
    body: 'Disagree with ideas, not people. Every member, at every level and from every background, deserves to be heard.'
  }
];
