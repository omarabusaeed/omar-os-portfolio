export interface SafePlaceEntry {
  location: string;
  name: string;
  description: string;
  category:
    | 'Healthcare'
    | 'Recreational'
    | 'Religious'
    | 'Educational'
    | 'Commercial'
    | 'Residential'
    | 'Transportation';
  contact: string;
  hours: string;
  coordinates: { lat: number; lng: number };
}

export const CHENNAI_AREAS = [
  'Adyar',
  'Besant Nagar',
  'T Nagar',
  'Mylapore',
  'Anna Nagar',
  'Velachery',
  'Guindy',
  'Egmore',
  'Marina Beach',
  'Kotturpuram',
] as const;

export const SAFE_PLACE_CATEGORIES = [
  'all',
  'Healthcare',
  'Recreational',
  'Religious',
  'Educational',
  'Commercial',
  'Residential',
  'Transportation',
] as const;

/**
 * Exact 40-entry client-side prototype dataset extracted from attached index.html.
 * Placeholder contacts are retained verbatim and clearly marked as prototype placeholders in the UI.
 */
export const SAFE_PLACES_DATASET: SafePlaceEntry[] = [
  // Adyar
  { location: 'Adyar', name: 'Theosophical Society', description: 'A spiritual oasis with ample security.', category: 'Religious', contact: '123-456-7890', hours: '9 AM - 9 PM', coordinates: { lat: 13.0542, lng: 80.2250 } },
  { location: 'Adyar', name: 'Adyar Eco Park', description: 'A green haven with strict patrolling.', category: 'Recreational', contact: '098-765-4321', hours: '6 AM - 8 PM', coordinates: { lat: 13.0420, lng: 80.2280 } },
  { location: 'Adyar', name: 'Marina Beach South', description: 'A quieter section of Marina Beach with dedicated security.', category: 'Recreational', contact: '111-222-3333', hours: '5 AM - 10 PM', coordinates: { lat: 13.0486, lng: 80.2707 } },
  { location: 'Adyar', name: 'Valluvar Kottam', description: 'A cultural center with enhanced safety measures.', category: 'Educational', contact: '444-555-6666', hours: '10 AM - 8 PM', coordinates: { lat: 13.0382, lng: 80.2590 } },
  // Besant Nagar
  { location: 'Besant Nagar', name: 'Elliot’s Beach', description: 'A family-friendly beach with security.', category: 'Recreational', contact: '777-888-9999', hours: '6 AM - 9 PM', coordinates: { lat: 13.0311, lng: 80.2297 } },
  { location: 'Besant Nagar', name: 'Ashtalakshmi Temple', description: 'A sacred place with ample security.', category: 'Religious', contact: '222-333-4444', hours: '5 AM - 8 PM', coordinates: { lat: 13.0315, lng: 80.2310 } },
  { location: 'Besant Nagar', name: 'Neptune Theatre', description: 'A popular cinema with secure premises.', category: 'Commercial', contact: '555-666-7777', hours: '10 AM - 12 AM', coordinates: { lat: 13.0300, lng: 80.2300 } },
  { location: 'Besant Nagar', name: 'Besant Nagar Market', description: 'A bustling market area with regular patrols.', category: 'Commercial', contact: '888-999-0000', hours: '9 AM - 10 PM', coordinates: { lat: 13.0305, lng: 80.2315 } },
  // T Nagar
  { location: 'T Nagar', name: 'Natesan Park', description: 'A park with CCTV surveillance.', category: 'Recreational', contact: '333-444-5555', hours: '6 AM - 8 PM', coordinates: { lat: 13.0473, lng: 80.2497 } },
  { location: 'T Nagar', name: 'Pondy Bazaar', description: 'A shopping hub with local authority patrols.', category: 'Commercial', contact: '666-777-8888', hours: '10 AM - 11 PM', coordinates: { lat: 13.0420, lng: 80.2530 } },
  { location: 'T Nagar', name: 'Ranganathan Street', description: 'A vibrant street with continuous monitoring.', category: 'Commercial', contact: '999-000-1111', hours: '24 Hours', coordinates: { lat: 13.0405, lng: 80.2515 } },
  { location: 'T Nagar', name: 'Teynampet Residency', description: 'A residential area with gated security.', category: 'Residential', contact: '112-233-4455', hours: '24 Hours', coordinates: { lat: 13.0400, lng: 80.2500 } },
  // Mylapore
  { location: 'Mylapore', name: 'Kapaleeshwarar Temple', description: 'A spiritual retreat with excellent security.', category: 'Religious', contact: '223-344-5566', hours: '5 AM - 10 PM', coordinates: { lat: 13.0494, lng: 80.2657 } },
  { location: 'Mylapore', name: 'San Thome Basilica', description: 'A historic church with peaceful surroundings.', category: 'Religious', contact: '334-455-6677', hours: '6 AM - 7 PM', coordinates: { lat: 13.0485, lng: 80.2700 } },
  { location: 'Mylapore', name: 'Mylapore Market', description: 'A busy marketplace with active patrolling.', category: 'Commercial', contact: '445-566-7788', hours: '9 AM - 9 PM', coordinates: { lat: 13.0500, lng: 80.2650 } },
  { location: 'Mylapore', name: 'Thiruvanmiyur Beach', description: 'A serene beach area with dedicated security.', category: 'Recreational', contact: '556-677-8899', hours: '5 AM - 10 PM', coordinates: { lat: 13.0387, lng: 80.2397 } },
  // Anna Nagar
  { location: 'Anna Nagar', name: 'Anna Tower Park', description: 'A park with frequent police patrols.', category: 'Recreational', contact: '667-788-9900', hours: '6 AM - 8 PM', coordinates: { lat: 13.0945, lng: 80.2320 } },
  { location: 'Anna Nagar', name: 'VR Chennai', description: 'A high-end mall with top-notch security.', category: 'Commercial', contact: '778-899-0011', hours: '10 AM - 11 PM', coordinates: { lat: 13.0970, lng: 80.2380 } },
  { location: 'Anna Nagar', name: 'Sathyabama University', description: 'An educational institution with secure campus.', category: 'Educational', contact: '889-900-1122', hours: '8 AM - 6 PM', coordinates: { lat: 13.0885, lng: 80.2325 } },
  { location: 'Anna Nagar', name: 'Anna Nagar West', description: 'A residential zone with gated communities.', category: 'Residential', contact: '990-011-2233', hours: '24 Hours', coordinates: { lat: 13.0950, lng: 80.2350 } },
  // Velachery
  { location: 'Velachery', name: 'Phoenix MarketCity', description: 'A modern shopping complex with 24/7 surveillance.', category: 'Commercial', contact: '101-202-3030', hours: '10 AM - 11 PM', coordinates: { lat: 12.9245, lng: 80.2450 } },
  { location: 'Velachery', name: 'Velachery Lake', description: 'A peaceful retreat with a dedicated security team.', category: 'Recreational', contact: '202-303-4040', hours: '6 AM - 8 PM', coordinates: { lat: 12.9240, lng: 80.2440 } },
  { location: 'Velachery', name: 'Nelson Mandela Zoological Park', description: 'A well-guarded zoo with visitor safety in focus.', category: 'Recreational', contact: '303-404-5050', hours: '9 AM - 6 PM', coordinates: { lat: 12.9230, lng: 80.2500 } },
  { location: 'Velachery', name: 'Tidel Park', description: 'A tech hub with secure infrastructure.', category: 'Commercial', contact: '404-505-6060', hours: '9 AM - 7 PM', coordinates: { lat: 12.9250, lng: 80.2455 } },
  // Guindy
  { location: 'Guindy', name: 'Guindy National Park', description: 'A natural sanctuary well-protected by guards.', category: 'Recreational', contact: '505-606-7070', hours: '6 AM - 6 PM', coordinates: { lat: 13.0360, lng: 80.2400 } },
  { location: 'Guindy', name: 'Guindy Race Course', description: 'A secured racecourse with constant surveillance.', category: 'Recreational', contact: '606-707-8080', hours: '10 AM - 5 PM', coordinates: { lat: 13.0350, lng: 80.2420 } },
  { location: 'Guindy', name: 'Anna University Campus', description: 'A major educational campus with enhanced security.', category: 'Educational', contact: '707-808-9090', hours: '8 AM - 6 PM', coordinates: { lat: 13.0325, lng: 80.2445 } },
  { location: 'Guindy', name: 'Phoenix Mills', description: 'A commercial area with robust security systems.', category: 'Commercial', contact: '808-909-1010', hours: '10 AM - 10 PM', coordinates: { lat: 13.0340, lng: 80.2430 } },
  // Egmore
  { location: 'Egmore', name: 'Government Museum', description: 'An educational hub with a fortified perimeter.', category: 'Educational', contact: '909-101-1121', hours: '10 AM - 5 PM', coordinates: { lat: 13.0310, lng: 80.2720 } },
  { location: 'Egmore', name: 'Egmore Railway Station', description: 'A safe and well-maintained station.', category: 'Transportation', contact: '010-111-2222', hours: '24 Hours', coordinates: { lat: 13.0305, lng: 80.2710 } },
  { location: 'Egmore', name: 'LIC Building', description: 'A corporate office with secure access points.', category: 'Commercial', contact: '111-222-3333', hours: '9 AM - 6 PM', coordinates: { lat: 13.0300, lng: 80.2725 } },
  { location: 'Egmore', name: 'Chennai Central Park', description: 'A public park with active patrolling.', category: 'Recreational', contact: '222-333-4444', hours: '6 AM - 8 PM', coordinates: { lat: 13.0295, lng: 80.2730 } },
  // Marina Beach
  { location: 'Marina Beach', name: 'Marina Beach', description: 'A long beach with frequent patrols.', category: 'Recreational', contact: '333-444-5555', hours: '5 AM - 10 PM', coordinates: { lat: 13.0485, lng: 80.2718 } },
  { location: 'Marina Beach', name: 'MGR Memorial', description: 'A monument with high security.', category: 'Recreational', contact: '444-555-6666', hours: '9 AM - 6 PM', coordinates: { lat: 13.0470, lng: 80.2725 } },
  { location: 'Marina Beach', name: 'Seaface Residency', description: 'A residential building with 24/7 security.', category: 'Residential', contact: '555-666-7777', hours: '24 Hours', coordinates: { lat: 13.0465, lng: 80.2720 } },
  { location: 'Marina Beach', name: 'Poonamallee High Road', description: 'A major road area with continuous monitoring.', category: 'Transportation', contact: '666-777-8888', hours: '24 Hours', coordinates: { lat: 13.0455, lng: 80.2710 } },
  // Kotturpuram
  { location: 'Kotturpuram', name: 'Anna Centenary Library', description: 'A public library with constant surveillance.', category: 'Educational', contact: '777-888-9999', hours: '9 AM - 9 PM', coordinates: { lat: 13.0325, lng: 80.2455 } },
  { location: 'Kotturpuram', name: 'Kotturpuram Park', description: 'A park with active security patrols.', category: 'Recreational', contact: '888-999-0000', hours: '6 AM - 8 PM', coordinates: { lat: 13.0310, lng: 80.2460 } },
  { location: 'Kotturpuram', name: 'SSN College of Engineering', description: 'An educational institution with secure campus.', category: 'Educational', contact: '999-000-1111', hours: '8 AM - 6 PM', coordinates: { lat: 13.0295, lng: 80.2470 } },
  { location: 'Kotturpuram', name: 'Kotturpuram Housing Complex', description: 'A residential area with gated security.', category: 'Residential', contact: '000-111-2222', hours: '24 Hours', coordinates: { lat: 13.0300, lng: 80.2480 } },
];
