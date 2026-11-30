export const instagramUrl = 'https://www.instagram.com/shribalajifinanceandrealestate/'
export const sampleEmail = 'hello@example.com'
export const themeStorageKey = 'shri-balaji-theme'

export const processSteps = [
  {
    number: '01',
    title: 'Share what you need',
    description: 'Tell us about your plans, questions, or the decision you’re working through.',
  },
  {
    number: '02',
    title: 'Explore your options',
    description: 'We’ll discuss relevant options and the information you may need to compare them.',
  },
  {
    number: '03',
    title: 'Choose your next step',
    description: 'Take the time you need, then decide what feels right for your situation.',
  },
] as const

export const sampleProperties = [
  {
    type: 'Property type',
    location: 'Your city / neighborhood',
    price: 'Add price or budget range',
    status: 'Availability to confirm',
  },
  {
    type: 'Property type',
    location: 'Your city / neighborhood',
    price: 'Add price or budget range',
    status: 'Availability to confirm',
  },
] as const

export const sampleReviews = [
  {
    quote: 'Add an approved customer review here.',
    name: 'Customer name (with permission)',
    source: 'Google / other review source',
  },
  {
    quote: 'Add an approved customer review here.',
    name: 'Customer name (with permission)',
    source: 'Google / other review source',
  },
  {
    quote: 'Add an approved customer review here.',
    name: 'Customer name (with permission)',
    source: 'Google / other review source',
  },
] as const

export const sampleFaqs = [
  {
    question: 'What should I bring to an initial conversation?',
    answer: 'Sample answer: share your goals and any relevant details you already have. Confirm exact requirements with us.',
  },
  {
    question: 'Do you charge for an initial consultation?',
    answer: 'Sample answer: add your consultation fee policy here, including any conditions or service-specific charges.',
  },
  {
    question: 'How long does the process take?',
    answer: 'Sample answer: timing depends on the service and your circumstances. Add realistic timeframes for each service.',
  },
  {
    question: 'Can you help me compare different options?',
    answer: 'Sample answer: describe the comparison and guidance you provide, and clarify any limitations or provider requirements.',
  },
] as const

export const services = [
  {
    number: '01',
    title: 'Financial services',
    description:
      'Talk through your financial needs and explore the options that may fit your goals.',
    icon: 'finance',
  },
  {
    number: '02',
    title: 'Real estate',
    description:
      'Get a helpful starting point for your property search, plans, or next real estate decision.',
    icon: 'home',
  },
  {
    number: '03',
    title: 'Insurance services',
    description:
      'Discuss insurance options and find out what to consider before choosing a policy.',
    icon: 'shield',
  },
] as const

export type ServiceIconKind = (typeof services)[number]['icon']
