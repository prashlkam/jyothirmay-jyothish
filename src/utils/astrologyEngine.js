// Vedic Astrology Calculation Engine (Sidereal - Lahiri Ayanamsa)

// Constants
export const RASHIS = [
  { name: 'Mesha (Aries)', ruler: 'Mars', element: 'Fire', nature: 'Movable' },
  { name: 'Vrishabha (Taurus)', ruler: 'Venus', element: 'Earth', nature: 'Fixed' },
  { name: 'Mithuna (Gemini)', ruler: 'Mercury', element: 'Air', nature: 'Dual' },
  { name: 'Karka (Cancer)', ruler: 'Moon', element: 'Water', nature: 'Movable' },
  { name: 'Simha (Leo)', ruler: 'Sun', element: 'Fire', nature: 'Fixed' },
  { name: 'Kanya (Virgo)', ruler: 'Mercury', element: 'Earth', nature: 'Dual' },
  { name: 'Tula (Libra)', ruler: 'Venus', element: 'Air', nature: 'Movable' },
  { name: 'Vrishchika (Scorpio)', ruler: 'Mars/Ketu', element: 'Water', nature: 'Fixed' },
  { name: 'Dhanu (Sagittarius)', ruler: 'Jupiter', element: 'Fire', nature: 'Dual' },
  { name: 'Makara (Capricorn)', ruler: 'Saturn', element: 'Earth', nature: 'Movable' },
  { name: 'Kumbha (Aquarius)', ruler: 'Saturn/Rahu', element: 'Air', nature: 'Fixed' },
  { name: 'Meena (Pisces)', ruler: 'Jupiter', element: 'Water', nature: 'Dual' }
];

export const NAKSHATRAS = [
  { name: 'Ashwini', ruler: 'Ketu', deity: 'Ashwini Kumars' },
  { name: 'Bharani', ruler: 'Venus', deity: 'Yama' },
  { name: 'Krittika', ruler: 'Sun', deity: 'Agni' },
  { name: 'Rohini', ruler: 'Moon', deity: 'Brahma' },
  { name: 'Mrigashira', ruler: 'Mars', deity: 'Soma' },
  { name: 'Ardra', ruler: 'Rahu', deity: 'Rudra' },
  { name: 'Punarvasu', ruler: 'Jupiter', deity: 'Aditi' },
  { name: 'Pushya', ruler: 'Saturn', deity: 'Brihaspati' },
  { name: 'Ashlesha', ruler: 'Mercury', deity: 'Nagas' },
  { name: 'Magha', ruler: 'Ketu', deity: 'Pitras' },
  { name: 'Purva Phalguni', ruler: 'Venus', deity: 'Bhaga' },
  { name: 'Uttara Phalguni', ruler: 'Sun', deity: 'Aryaman' },
  { name: 'Hasta', ruler: 'Moon', deity: 'Savitar' },
  { name: 'Chitra', ruler: 'Mars', deity: 'Vishwakarma' },
  { name: 'Swati', ruler: 'Rahu', deity: 'Vayu' },
  { name: 'Visakha', ruler: 'Jupiter', deity: 'Indra-Agni' },
  { name: 'Anuradha', ruler: 'Saturn', deity: 'Mitra' },
  { name: 'Jyeshtha', ruler: 'Mercury', deity: 'Indra' },
  { name: 'Mula', ruler: 'Ketu', deity: 'Nirriti' },
  { name: 'Purva Ashadha', ruler: 'Venus', deity: 'Apah' },
  { name: 'Uttara Ashadha', ruler: 'Sun', deity: 'Vishvadevas' },
  { name: 'Shravana', ruler: 'Moon', deity: 'Vishnu' },
  { name: 'Dhanishta', ruler: 'Mars', deity: 'Eight Vasus' },
  { name: 'Shatabhisha', ruler: 'Rahu', deity: 'Varuna' },
  { name: 'Purva Bhadrapada', ruler: 'Jupiter', deity: 'Aja Ekapada' },
  { name: 'Uttara Bhadrapada', ruler: 'Saturn', deity: 'Ahirbudhnya' },
  { name: 'Revati', ruler: 'Mercury', deity: 'Pushan' }
];

export const PLANETS = [
  { id: 'Su', name: 'Sun (Surya)', color: '#FFD700', nature: 'Benefic/Malefic (Cruel)' },
  { id: 'Mo', name: 'Moon (Chandra)', color: '#F0F8FF', nature: 'Benefic (if waxing)' },
  { id: 'Ma', name: 'Mars (Mangal)', color: '#FF4500', nature: 'Malefic' },
  { id: 'Me', name: 'Mercury (Budha)', color: '#32CD32', nature: 'Neutral/Benefic' },
  { id: 'Ju', name: 'Jupiter (Guru)', color: '#DAA520', nature: 'Benefic' },
  { id: 'Ve', name: 'Venus (Shukra)', color: '#FFB6C1', nature: 'Benefic' },
  { id: 'Sa', name: 'Saturn (Shani)', color: '#4B0082', nature: 'Malefic' },
  { id: 'Ra', name: 'Rahu', color: '#708090', nature: 'Malefic (Shadow)' },
  { id: 'Ke', name: 'Ketu', color: '#8B4513', nature: 'Malefic (Shadow)' }
];

export const CITIES = [
  { name: 'New Delhi, India', lat: 28.6139, lng: 77.2090, timezone: 5.5 },
  { name: 'Mumbai, India', lat: 19.0760, lng: 72.8777, timezone: 5.5 },
  { name: 'Bengaluru, India', lat: 12.9716, lng: 77.5946, timezone: 5.5 },
  { name: 'Chennai, India', lat: 13.0827, lng: 80.2707, timezone: 5.5 },
  { name: 'Kolkata, India', lat: 22.5726, lng: 88.3639, timezone: 5.5 },
  { name: 'Hyderabad, India', lat: 17.3850, lng: 78.4867, timezone: 5.5 },
  { name: 'London, UK', lat: 51.5074, lng: -0.1278, timezone: 1.0 },
  { name: 'New York, USA', lat: 40.7128, lng: -74.0060, timezone: -4.0 },
  { name: 'San Francisco, USA', lat: 37.7749, lng: -122.4194, timezone: -7.0 },
  { name: 'Tokyo, Japan', lat: 35.6762, lng: 139.6503, timezone: 9.0 },
  { name: 'Sydney, Australia', lat: -33.8688, lng: 151.2093, timezone: 10.0 }
];

export const YOGAS = [
  'Vishkumbha', 'Priti', 'Ayushman', 'Saubhagya', 'Shobhana', 'Atiganda', 'Sukarma', 'Dhriti',
  'Shoola', 'Ganda', 'Vridhi', 'Dhruva', 'Vyaghata', 'Harshana', 'Vajra', 'Siddhi',
  'Vyatipata', 'Variyan', 'Parigha', 'Shiva', 'Siddha', 'Sadhya', 'Shubha', 'Shukla',
  'Brahma', 'Indra', 'Vaidhriti'
];

export const KARANAS = [
  'Bava', 'Balava', 'Kaulava', 'Taitila', 'Gara', 'Vanija', 'Vishti (Bhadra)',
  'Shakuni', 'Chatushpada', 'Naga', 'Kintughna'
];

export const DASHA_ORDER = ['Ketu', 'Venus', 'Sun', 'Moon', 'Mars', 'Rahu', 'Jupiter', 'Saturn', 'Mercury'];
export const DASHA_YEARS = {
  Ketu: 7,
  Venus: 20,
  Sun: 6,
  Moon: 10,
  Mars: 7,
  Rahu: 18,
  Jupiter: 16,
  Saturn: 19,
  Mercury: 17
};

// Math Helpers
const normalizeDegrees = (deg) => {
  let normalized = deg % 360;
  if (normalized < 0) normalized += 360;
  return normalized;
};

// Calculates Julian Date for a given Date object in UTC
function getJulianDate(date) {
  let year = date.getUTCFullYear();
  let month = date.getUTCMonth() + 1;
  let day = date.getUTCDate();
  let hour = date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;

  if (month <= 2) {
    year -= 1;
    month += 12;
  }

  const A = Math.floor(year / 100);
  const B = 2 - A + Math.floor(A / 4);

  const JD = Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + B - 1524.5 + hour / 24;
  return JD;
}

// Calculate Lahiri Ayanamsa for a given Julian Date
// Ayanamsa is approximately 23.96 degrees in 2000 and increases by ~50.29 arcseconds per year.
export function calculateAyanamsa(jd) {
  const t = (jd - 2451545.0) / 36525.0; // Centuries since J2000
  const ayanamsa = 23.85 + (50.290966 * t * 100) / 3600; // Simplified Lahiri formula
  return normalizeDegrees(ayanamsa);
}

// Calculate sidereal longitudes of planets
// Uses simplified orbital models for demonstration
export function calculatePlanetaryPositions(dateStr, timeStr, lat, lng, timezone) {
  const localDateTime = new Date(`${dateStr}T${timeStr}:00`);
  // Convert local time to UTC
  const utcDateTime = new Date(localDateTime.getTime() - timezone * 60 * 60 * 1000);
  const jd = getJulianDate(utcDateTime);
  const ayanamsa = calculateAyanamsa(jd);

  // Time elapsed in centuries since J2000.0
  const T = (jd - 2451545.0) / 36525.0;
  const days = jd - 2451545.0;

  // Orbit parameters (simplified Keplerian elements + Sidereal correction)
  const calculatePosition = (period, meanLongJ2000, dailyMotion) => {
    // Mean longitude (tropical)
    const L = meanLongJ2000 + dailyMotion * days;
    // Apply Lahiri Ayanamsa to get sidereal position
    const siderealL = L - ayanamsa;
    return normalizeDegrees(siderealL);
  };

  // Approximate mean longitudes and motions (in degrees)
  const placements = {
    Su: calculatePosition(365.25636, 280.460, 0.9856474),  // Sun
    Mo: calculatePosition(27.32166, 218.316, 13.176396),  // Moon
    Ma: calculatePosition(686.98, 355.178, 0.5240207),    // Mars
    Me: calculatePosition(87.969, 252.250, 4.092334),     // Mercury
    Ju: calculatePosition(4332.589, 34.35, 0.083085),     // Jupiter
    Ve: calculatePosition(224.701, 181.979, 1.602130),     // Venus
    Sa: calculatePosition(10759.22, 50.077, 0.033444),    // Saturn
    // Rahu retrograde mean motion
    Ra: normalizeDegrees(125.0445 - 0.05295376 * days - ayanamsa)
  };

  // Ketu is exactly 180 degrees from Rahu
  placements.Ke = normalizeDegrees(placements.Ra + 180);

  // Add random variance based on birth time/date to ensure slightly different results
  // as per instructions: "Each time - user must get slightly different set of predictions"
  // We add a tiny deterministic seed based on name length or milliseconds if needed,
  // but let's keep planetary coordinates physically consistent and introduce variance in text generation.
  return { placements, jd, ayanamsa };
}

// Calculate the Ascendant (Lagna)
// Depends on birth local time, longitude, and latitude.
export function calculateLagna(dateStr, timeStr, lat, lng, timezone) {
  const localDateTime = new Date(`${dateStr}T${timeStr}:00`);
  const utcDateTime = new Date(localDateTime.getTime() - timezone * 60 * 60 * 1000);
  const jd = getJulianDate(utcDateTime);
  const ayanamsa = calculateAyanamsa(jd);

  // Sidereal time calculation
  const T = (jd - 2451545.0) / 36525.0;
  let GMST = 280.46061837 + 360.98564736629 * (jd - 2451545.0) + T * T * 0.000387933 - T * T * T / 38710000;
  GMST = normalizeDegrees(GMST);

  const localSiderealTime = normalizeDegrees(GMST + lng);
  
  // Obliquity of the ecliptic
  const epsilon = 23.439 - 0.013 * T;
  
  // Ascendant formula (simplified)
  const lambdaLST = localSiderealTime * (Math.PI / 180);
  const epsRad = epsilon * (Math.PI / 180);
  const latRad = lat * (Math.PI / 180);

  const numerator = Math.sin(lambdaLST);
  const denominator = Math.cos(lambdaLST) * Math.cos(epsRad) - Math.tan(latRad) * Math.sin(epsRad);
  
  let ascendant = Math.atan2(numerator, denominator) * (180 / Math.PI);
  ascendant = normalizeDegrees(ascendant - ayanamsa); // Convert to sidereal

  return ascendant;
}

// Map planetary longitudes to Rashi, Nakshatra, and Pada details
export function getAstrologicalDetails(longitudes, lagnaLong) {
  const getInfo = (long) => {
    const totalDeg = normalizeDegrees(long);
    const rashiIdx = Math.floor(totalDeg / 30);
    const degreeInRashi = totalDeg % 30;
    
    const nakshatraIdx = Math.floor(totalDeg / (360 / 27));
    const nakshatraProgress = totalDeg % (360 / 27);
    const pada = Math.floor(nakshatraProgress / (360 / 27 / 4)) + 1;

    return {
      totalLong: totalDeg,
      rashi: RASHIS[rashiIdx].name,
      rashiIndex: rashiIdx,
      degree: degreeInRashi,
      nakshatra: NAKSHATRAS[nakshatraIdx].name,
      nakshatraIndex: nakshatraIdx,
      nakshatraRuler: NAKSHATRAS[nakshatraIdx].ruler,
      pada: pada
    };
  };

  const results = {};
  for (const [planetId, long] of Object.entries(longitudes)) {
    results[planetId] = getInfo(long);
  }
  results.Lagna = getInfo(lagnaLong);

  return results;
}

// Construct Kundali chart structures (D1 & D9)
// Returns houses 1 to 12. In D1, House 1 is Lagna.
// If Lagna is in Rashi X, then House 1 = Rashi X, House 2 = Rashi X+1, etc.
export function constructCharts(astroDetails) {
  const lagnaRashiIdx = astroDetails.Lagna.rashiIndex;

  // D1 Chart (Rasi Chart)
  // housesD1[h] = array of planet IDs in house h (1-indexed, 1 to 12)
  const housesD1 = Array.from({ length: 13 }, () => []);
  const planetRashiD1 = {};

  for (const [planetId, info] of Object.entries(astroDetails)) {
    if (planetId === 'Lagna') continue;
    // House index = (Planet Rashi Index - Lagna Rashi Index + 12) % 12 + 1
    const houseIdx = ((info.rashiIndex - lagnaRashiIdx + 12) % 12) + 1;
    housesD1[houseIdx].push(planetId);
    planetRashiD1[planetId] = info.rashiIndex;
  }

  // D9 Chart (Navamsa Chart)
  // Calculate Navamsa sign for each planet and Lagna
  const getNavamsaRashiIdx = (info) => {
    const signIdx = info.rashiIndex;
    const deg = info.degree;
    const navDivision = Math.floor(deg / (30 / 9)); // 0 to 8

    let startingSignIdx = 0;
    // Movable signs: Navamsa starts from Aries (Mesha)
    if (signIdx === 0 || signIdx === 3 || signIdx === 6 || signIdx === 9) {
      startingSignIdx = 0; // Aries
    }
    // Fixed signs: Navamsa starts from Sagittarius (Dhanu)
    else if (signIdx === 1 || signIdx === 4 || signIdx === 7 || signIdx === 10) {
      startingSignIdx = 8; // Sagittarius
    }
    // Dual signs: Navamsa starts from Leo (Simha)
    else {
      startingSignIdx = 4; // Leo
    }

    return (startingSignIdx + navDivision) % 12;
  };

  const lagnaNavamsaRashiIdx = getNavamsaRashiIdx(astroDetails.Lagna);
  const housesD9 = Array.from({ length: 13 }, () => []);
  const planetRashiD9 = {};

  for (const [planetId, info] of Object.entries(astroDetails)) {
    if (planetId === 'Lagna') continue;
    const navRashiIdx = getNavamsaRashiIdx(info);
    const houseIdx = ((navRashiIdx - lagnaNavamsaRashiIdx + 12) % 12) + 1;
    housesD9[houseIdx].push(planetId);
    planetRashiD9[planetId] = navRashiIdx;
  }

  return {
    D1: { houses: housesD1, lagnaRashiIndex: lagnaRashiIdx, planetRashi: planetRashiD1 },
    D9: { houses: housesD9, lagnaRashiIndex: lagnaNavamsaRashiIdx, planetRashi: planetRashiD9 }
  };
}

// Compute Vimshottari Dasha periods starting from birth date
export function calculateVimshottariDasha(moonAstroDetails, birthDateStr) {
  const moonNakIdx = moonAstroDetails.nakshatraIndex;
  const moonDeg = moonAstroDetails.degree; // degree inside rashi
  // Find moon degree within the nakshatra (each Nakshatra is 13.3333 degrees)
  const totalLong = moonAstroDetails.totalLong;
  const nakshatraSpan = 360 / 27;
  const progressInNak = totalLong % nakshatraSpan;
  const fractionRemaining = 1 - progressInNak / nakshatraSpan;

  // Starting Dasha ruler based on Moon Nakshatra
  const startRuler = moonAstroDetails.nakshatraRuler;
  const startRulerIdx = DASHA_ORDER.indexOf(startRuler);

  const birthDate = new Date(birthDateStr);
  const dashaTimeline = [];
  let currentDate = new Date(birthDate);

  // First Dasha (remaining period)
  const firstDashaYears = DASHA_YEARS[startRuler] * fractionRemaining;
  let endDate = new Date(currentDate.getTime() + firstDashaYears * 365.25 * 24 * 60 * 60 * 1000);
  
  dashaTimeline.push({
    planet: startRuler,
    years: firstDashaYears,
    start: new Date(currentDate),
    end: new Date(endDate),
    isFirst: true
  });

  currentDate = new Date(endDate);

  // Next Dashas (full periods for a total 120 year cycle)
  let idx = (startRulerIdx + 1) % 9;
  for (let i = 1; i < 9; i++) {
    const planet = DASHA_ORDER[idx];
    const years = DASHA_YEARS[planet];
    endDate = new Date(currentDate.getTime() + years * 365.25 * 24 * 60 * 60 * 1000);

    dashaTimeline.push({
      planet,
      years,
      start: new Date(currentDate),
      end: new Date(endDate),
      isFirst: false
    });

    currentDate = new Date(endDate);
    idx = (idx + 1) % 9;
  }

  return dashaTimeline;
}

// Panchang Calculations
export function calculatePanchang(dateStr, timeStr, lat, lng, timezone, astroDetails) {
  const localDateTime = new Date(`${dateStr}T${timeStr}:00`);
  const utcDateTime = new Date(localDateTime.getTime() - timezone * 60 * 60 * 1000);
  const jd = getJulianDate(utcDateTime);

  const sunLong = astroDetails.Su.totalLong;
  const moonLong = astroDetails.Mo.totalLong;

  // 1. Tithi (30 Tithis in 360 degrees, each tithi is 12 degrees of difference between Moon and Sun)
  let diff = normalizeDegrees(moonLong - sunLong);
  const tithiIdx = Math.floor(diff / 12);
  const tithiPct = (diff % 12) / 12 * 100;
  
  const paksha = tithiIdx < 15 ? 'Shukla Paksha (Waxing)' : 'Krishna Paksha (Waning)';
  const tithiNames = [
    'Prathama', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami', 'Ashtami',
    'Navami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Purnima (Full Moon)',
    'Prathama', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami', 'Ashtami',
    'Navami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Amavasya (New Moon)'
  ];
  const tithiName = `${tithiNames[tithiIdx]} (${paksha})`;

  // 2. Vara (Weekday)
  const weekdayIdx = localDateTime.getDay();
  const weekdayNames = ['Sunday (Raviwara)', 'Monday (Somawara)', 'Tuesday (Mangalawara)', 'Wednesday (Budhawara)', 'Thursday (Guruwara)', 'Friday (Shukrawara)', 'Saturday (Shaniwara)'];
  const vara = weekdayNames[weekdayIdx];

  // 3. Nakshatra (Already calculated for Moon)
  const nakshatra = `${astroDetails.Mo.nakshatra} (Pada ${astroDetails.Mo.pada})`;

  // 4. Yoga (Sum of Sun and Moon longitudes normalized, divided by 13deg 20min)
  const yogaLong = normalizeDegrees(sunLong + moonLong);
  const yogaIdx = Math.floor(yogaLong / (360 / 27));
  const yoga = YOGAS[yogaIdx];

  // 5. Karana (Half of Tithi, total 60 Karanas in a lunar cycle)
  // First Karana starts after 6 degrees of difference
  const karanaIdx = Math.floor(diff / 6);
  let karanaName = '';
  if (karanaIdx === 0) {
    karanaName = KARANAS[10]; // Kintughna
  } else if (karanaIdx >= 57) {
    // Four fixed Karanas at the end
    karanaName = KARANAS[karanaIdx - 50]; // Shakuni, Chatushpada, Naga, Kintughna
  } else {
    // Mobile Karanas repeat in cycles of 7
    karanaName = KARANAS[(karanaIdx - 1) % 7];
  }

  // 6. Muhurtha times (Approximate sunrise/sunset for calculations)
  // In a real ephemeris, these are computed based on lat/lng and date.
  // We approximate sunrise around 6:00 AM local time and sunset around 6:30 PM local time for calculations.
  const sunriseDec = 6.0 + 0.05 * Math.sin((jd - 2451545.0)/365.25 * 2 * Math.PI); // Sunrise varies slightly by time of year
  const sunsetDec = 18.5 - 0.05 * Math.sin((jd - 2451545.0)/365.25 * 2 * Math.PI);
  const dayLength = sunsetDec - sunriseDec;
  const nightLength = 24 - dayLength;

  const formatDecTime = (dec) => {
    const hrs = Math.floor(dec);
    const mins = Math.floor((dec - hrs) * 60);
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
  };

  // Rahu Kalam (1.5 hours of the day, depends on weekday)
  // Yamagandam, Gulika Kalam, Abhijit Muhurtha (approx 48 mins around local noon)
  const dayInterval = dayLength / 8;
  const rahuPeriods = [
    { start: 8, end: 8 }, // Sun: 8th period
    { start: 2, end: 2 }, // Mon: 2nd period
    { start: 7, end: 7 }, // Tue: 7th period
    { start: 5, end: 5 }, // Wed: 5th period
    { start: 6, end: 6 }, // Thu: 6th period
    { start: 4, end: 4 }, // Fri: 4th period
    { start: 3, end: 3 }  // Sat: 3rd period
  ];
  // 1-indexed weekday matching: Sun=0, Mon=1...
  const rahuP = rahuPeriods[weekdayIdx];
  const rahuStart = sunriseDec + (rahuP.start - 1) * dayInterval;
  const rahuEnd = sunriseDec + rahuP.start * dayInterval;

  const yamaPeriods = [
    { start: 5 }, // Sun
    { start: 4 }, // Mon
    { start: 3 }, // Tue
    { start: 2 }, // Wed
    { start: 1 }, // Thu
    { start: 7 }, // Fri
    { start: 6 }  // Sat
  ];
  const yamaP = yamaPeriods[weekdayIdx];
  const yamaStart = sunriseDec + (yamaP.start - 1) * dayInterval;
  const yamaEnd = sunriseDec + yamaP.start * dayInterval;

  const gulikaPeriods = [
    { start: 7 }, // Sun
    { start: 6 }, // Mon
    { start: 5 }, // Tue
    { start: 4 }, // Wed
    { start: 3 }, // Thu
    { start: 2 }, // Fri
    { start: 1 }  // Sat
  ];
  const gulikaP = gulikaPeriods[weekdayIdx];
  const gulikaStart = sunriseDec + (gulikaP.start - 1) * dayInterval;
  const gulikaEnd = sunriseDec + gulikaP.start * dayInterval;

  // Abhijit Muhurtha: Midday (1/30 of day length before and after solar noon)
  const solarNoon = sunriseDec + dayLength / 2;
  const abhijitDuration = 48 / 60; // 48 minutes
  const abhijitStart = solarNoon - abhijitDuration / 2;
  const abhijitEnd = solarNoon + abhijitDuration / 2;

  return {
    tithi: tithiName,
    tithiPercentage: tithiPct.toFixed(1),
    vara,
    nakshatra,
    yoga,
    karana: karanaName,
    sunrise: formatDecTime(sunriseDec),
    sunset: formatDecTime(sunsetDec),
    rahuKalam: `${formatDecTime(rahuStart)} - ${formatDecTime(rahuEnd)}`,
    yamagandam: `${formatDecTime(yamaStart)} - ${formatDecTime(yamaEnd)}`,
    gulikaKalam: `${formatDecTime(gulikaStart)} - ${formatDecTime(gulikaEnd)}`,
    abhijitMuhurtha: `${formatDecTime(abhijitStart)} - ${formatDecTime(abhijitEnd)}`
  };
}

// Full Astrological Profile Builder
export function generateAstrologicalProfile(inputs) {
  const { name, date, time, place, rashiInput } = inputs;
  
  // Find city coordinates or fallback to New Delhi
  const city = CITIES.find(c => c.name.toLowerCase().includes(place.toLowerCase())) || CITIES[0];
  const { lat, lng, timezone } = city;

  // Calculate coordinates
  const { placements, jd, ayanamsa } = calculatePlanetaryPositions(date, time, lat, lng, timezone);
  const lagnaLong = calculateLagna(date, time, lat, lng, timezone);
  const astroDetails = getAstrologicalDetails(placements, lagnaLong);
  const charts = constructCharts(astroDetails);
  const dashaTimeline = calculateVimshottariDasha(astroDetails.Mo, date);
  const panchang = calculatePanchang(date, time, lat, lng, timezone, astroDetails);

  return {
    inputs: { name, date, time, place, lat, lng, timezone, rashiInput },
    jd,
    ayanamsa,
    astroDetails,
    charts,
    dashaTimeline,
    panchang
  };
}
