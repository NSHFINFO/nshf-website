import {
  Accessibility,
  BookOpen,
  Boxes,
  BriefcaseMedical,
  HandHeart,
  HeartHandshake,
  Home,
  PawPrint,
  ShieldCheck,
  Soup,
  Sparkles,
  SunMedium,
  Users,
} from 'lucide-react';

const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const organization = {
  shortName: 'NSHF',
  name: 'Nani Ko Sapana Humanity Foundation',
  meaning: "A Little Girl's Dream",
  eyebrow: 'Independent nonprofit humanitarian organization in Nepal',
  tagline: "A Big Dream Born From a Little Orphan's Heart",
  supportingTagline: 'Serving Humanity with Compassion, Dignity and Hope.',
  closingSlogan: 'Be Kind. Give Hope. Change Lives.',
  quote: 'My pain became my promise. My promise became my purpose.',
};

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Our Work', href: '#work' },
  { label: 'How We Work', href: '#approach' },
  { label: 'Get Involved', href: '#get-involved' },
  { label: 'Contact', href: '#contact' },
];

export const heroSlides = [
  {
    image: asset('images/hero-hope.svg'),
    label: "A Little Girl's Dream",
    title: "A Big Dream Born From a Little Orphan's Heart",
    description:
      'Turning a childhood promise into compassionate action for vulnerable individuals and communities throughout Nepal.',
    primary: { label: 'Discover Our Story', href: '#story' },
    secondary: { label: 'Support Our Mission', href: '#get-involved' },
  },
  {
    image: asset('images/hero-humanitarian.svg'),
    label: 'Compassion in Action',
    title: 'Practical Support Where It Is Needed Most',
    description:
      'Food, clothing, hygiene supplies, emergency relief, and community assistance delivered with dignity and respect.',
    primary: { label: 'Explore Our Work', href: '#work' },
    secondary: { label: 'Donate', href: '#contact' },
  },
  {
    image: asset('images/hero-education.svg'),
    label: 'Education and Opportunity',
    title: 'Every Child Deserves Hope',
    description:
      'Helping vulnerable children continue learning through school supplies, educational materials, and community support.',
    primary: { label: 'Support Education', href: '#work' },
    secondary: { label: 'Volunteer With Us', href: '#get-involved' },
  },
  {
    image: asset('images/hero-community.svg'),
    label: 'Volunteer-Powered',
    title: 'Together, We Can Change Lives',
    description:
      'Young Nepali volunteers, local communities, and caring partners working together to create lasting change.',
    primary: { label: 'Get Involved', href: '#get-involved' },
    secondary: { label: 'Partner With Us', href: '#contact' },
  },
  {
    image: asset('images/hero-promise.svg'),
    label: "The Founder's Promise",
    title: 'Pain Became Promise. Promise Became Purpose.',
    description:
      'A deeply personal story of loss, resilience, service, and the belief that even the smallest act of kindness can transform a life.',
    primary: { label: 'Read Our Story', href: '#story' },
    secondary: { label: "Founder's Message", href: '#founder' },
  },
];

export const values = [
  {
    title: 'Compassion',
    text: 'We serve every person with kindness, empathy, and respect.',
    icon: HandHeart,
  },
  {
    title: 'Integrity',
    text: 'We act honestly, responsibly, and transparently.',
    icon: ShieldCheck,
  },
  {
    title: 'Humanity',
    text: 'Every life has equal value and deserves dignity.',
    icon: HeartHandshake,
  },
  {
    title: 'Service',
    text: 'Helping others is at the heart of everything we do.',
    icon: Users,
  },
  {
    title: 'Hope',
    text: 'We believe hope inspires change and brighter futures.',
    icon: SunMedium,
  },
  {
    title: 'Unity',
    text: 'Together, we achieve more than any one person can alone.',
    icon: Sparkles,
  },
];

export const workAreas = [
  {
    title: 'Humanitarian Assistance',
    text: 'Food, clothing, hygiene supplies, and essential necessities for individuals and families experiencing hardship.',
    icon: HandHeart,
  },
  {
    title: 'Education Support',
    text: 'School supplies, learning materials, and educational assistance that help children continue learning.',
    icon: BookOpen,
  },
  {
    title: 'Food Security',
    text: 'Food distribution and nutrition initiatives for families and communities experiencing hunger.',
    icon: Soup,
  },
  {
    title: 'Emergency Relief',
    text: 'Immediate humanitarian support for communities affected by disasters and emergencies.',
    icon: BriefcaseMedical,
  },
  {
    title: 'Community Outreach',
    text: 'Working with local communities to understand needs and develop practical, respectful solutions.',
    icon: Users,
  },
  {
    title: 'Elderly Care',
    text: 'Compassionate assistance that protects the dignity, comfort, and wellbeing of older adults.',
    icon: Home,
  },
  {
    title: 'Disability Inclusion',
    text: 'Promoting accessibility, equal opportunity, participation, and inclusion for people with disabilities.',
    icon: Accessibility,
  },
  {
    title: 'Animal Welfare',
    text: 'Supporting the care and protection of stray and abandoned animals and compassion for all living beings.',
    icon: PawPrint,
  },
];

export const beneficiaries = [
  'Orphaned and vulnerable children',
  'Families experiencing poverty',
  'Older adults',
  'People living with disabilities',
  'Individuals experiencing homelessness',
  'Rural and underserved communities',
  'Disaster-affected communities',
  'Stray and abandoned animals',
];

export const approachSteps = [
  {
    number: '01',
    title: 'Listen',
    text: 'We listen carefully to communities and understand their real priorities.',
  },
  {
    number: '02',
    title: 'Collaborate',
    text: 'We work alongside volunteers, communities, and responsible local partners.',
  },
  {
    number: '03',
    title: 'Respond',
    text: 'We provide practical support where it is needed most, with dignity and care.',
  },
  {
    number: '04',
    title: 'Build',
    text: 'We develop accountable initiatives designed to create sustainable change.',
  },
];

export const focusCards = [
  {
    image: asset('images/focus-education.svg'),
    category: 'Education',
    title: 'Learning With Dignity',
    text: 'Helping children access the materials and encouragement they need to remain connected to education.',
  },
  {
    image: asset('images/focus-relief.svg'),
    category: 'Humanitarian Relief',
    title: 'Essentials for Families',
    text: 'Mobilizing compassionate support for food, clothing, hygiene, and urgent community needs.',
  },
  {
    image: asset('images/focus-community.svg'),
    category: 'Community Action',
    title: 'Local People, Lasting Change',
    text: 'Supporting community-led solutions through volunteerism, collaboration, and responsible stewardship.',
  },
];

export const involvementOptions = [
  {
    title: 'Make a Donation',
    text: 'Help fund humanitarian assistance, education support, emergency relief, and community outreach.',
    icon: HeartHandshake,
    link: '#contact',
    linkLabel: 'Ask about donating',
  },
  {
    title: 'Volunteer',
    text: 'Contribute your time, skills, energy, and compassion to meaningful community initiatives.',
    icon: Users,
    link: '#contact',
    linkLabel: 'Become a volunteer',
  },
  {
    title: 'Become a Partner',
    text: 'Collaborate with NSHF to support responsible and sustainable humanitarian projects.',
    icon: Boxes,
    link: '#contact',
    linkLabel: 'Discuss a partnership',
  },
  {
    title: 'Sponsor a Project',
    text: 'Support a focused education, food security, emergency relief, or community initiative.',
    icon: BriefcaseMedical,
    link: '#contact',
    linkLabel: 'Sponsor a project',
  },
];

export const contact = {
  location: 'Nepal',
  email: 'nanikosapnahumanityfoundation@gmail.com',
  phone: 'shikarni',
  facebook: 'shikarni',
  instagram: 'shikarni',
};
