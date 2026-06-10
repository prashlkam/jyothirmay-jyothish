// Vedic Astrology Interpretations & Mock Predictions Database
import { RASHIS } from './astrologyEngine';

export const LAGNA_PREDICTIONS = {
  0: "You are born with Aries (Mesha) Ascendant. You are energetic, pioneering, and highly ambitious. You possess natural leadership traits, are courageous in facing obstacles, and have a strong, active constitution. You may sometimes act impulsively or show impatience under delay.",
  1: "You are born with Taurus (Vrishabha) Ascendant. You are stable, reliable, patient, and artistic. You appreciate beauty, comfort, and material stability. You possess great endurance and focus, though you can be stubborn or resistant to sudden changes.",
  2: "You are born with Gemini (Mithuna) Ascendant. You are intellectually curious, communicative, versatile, and quick-witted. You love learning, writing, and social interaction. You may suffer from restlessness, anxiety, or find it hard to stick to one goal.",
  3: "You are born with Cancer (Karka) Ascendant. You are highly intuitive, emotional, nurturing, and family-oriented. You possess a strong imagination and seek security. You may be prone to mood swings and can be over-sensitive or defensive.",
  4: "You are born with Leo (Simha) Ascendant. You are noble, generous, expressive, and dignified. You enjoy being the center of attention and leading others. You possess great willpower and creativity, though pride or stubbornness can occasionally block your path.",
  5: "You are born with Virgo (Kanya) Ascendant. You are analytical, methodical, health-conscious, and detail-oriented. You seek perfection in all things and enjoy serving others. You may worry excessively and become overly critical of yourself and others.",
  6: "You are born with Libra (Tula) Ascendant. You are artistic, diplomatic, relationship-focused, and love harmony. You strive for balance, fairness, and justice. You may struggle with decision-making and sometimes sacrifice your own needs for peace.",
  7: "You are born with Scorpio (Vrishchika) Ascendant. You are intense, magnetic, secretive, and highly intuitive. You possess immense inner strength, investigative talents, and are capable of deep transformation. You may experience strong passions and struggle with trust or control.",
  8: "You are born with Sagittarius (Dhanu) Ascendant. You are optimistic, philosophical, adventure-loving, and search for truth. You are generous, moral, and possess a broad vision. You may sometimes be overly blunt, dogmatic, or take unnecessary risks.",
  9: "You are born with Capricorn (Makara) Ascendant. You are disciplined, practical, ambitious, and highly organized. You respect tradition, possess great patience, and rise through hard work. You may appear serious, reserved, or overly cautious.",
  10: "You are born with Aquarius (Kumbha) Ascendant. You are humanitarian, independent, innovative, and intellectual. You value friendship, unique ideas, and social progress. You may seem detached, eccentric, or rebellious against traditional structures.",
  11: "You are born with Pisces (Meena) Ascendant. You are imaginative, compassionate, spiritual, and artistic. You possess deep empathy and a connection to the mystical realms. You may struggle with boundaries, escapism, or feel overwhelmed by emotions."
};

export const PLANET_HOUSE_INTERPRETATIONS = {
  Su: {
    1: "Sun in the 1st House: Radiates confidence, vitality, and strong self-expression. You seek a position of authority and are self-reliant. Beware of egotism and headaches.",
    2: "Sun in the 2nd House: Focuses energy on finance, family values, and vocal expression. Earns through government or authoritative positions. Can speak firmly or authoritatively.",
    3: "Sun in the 3rd House: Gives courage, communication skills, and success in writing/media. Relations with younger siblings can be intense or marked by power struggles.",
    4: "Sun in the 4th House: Creates a strong connection to home, parents, and cultural roots. You seek to rule your household. Success in real estate. May have some lack of peace at home in early life.",
    5: "Sun in the 5th House: Enhances intellect, creativity, and interest in speculation or politics. Strong attachment to children. Artistic and expressive personality.",
    6: "Sun in the 6th House: Outstanding placement for overcoming enemies, resolving debts, and maintaining health. Good for public service, law, or medicine. Authoritative work style.",
    7: "Sun in the 7th House: Focuses on partnerships. You seek a partner who is strong, proud, or holds high status. May cause ego clashes in marriage or business relations.",
    8: "Sun in the 8th House: Attracts you to occult sciences, secrets, and research. Financial gains through inheritance or partner. Vitality may fluctuate.",
    9: "Sun in the 9th House: Inclines you toward philosophy, higher learning, and long-distance travel. Strong connection to father and spiritual teachers. Fosters moral authority.",
    10: "Sun in the 10th House: Excellent placement (Dig Bala - Directional Strength). Brings high career success, fame, leadership, and support from authorities or government.",
    11: "Sun in the 11th House: Great financial gains, influential social circle, and fulfillment of desires. Your friends are high-status individuals who help you succeed.",
    12: "Sun in the 12th House: Creates a reflective, introverted nature. Interest in foreign lands, spiritual retreats, and meditation. Can face minor eye issues or sleep disruptions."
  },
  Mo: {
    1: "Moon in the 1st House: Sensitive, highly intuitive, imaginative, and expressive. Your appearance and mood fluctuate. Strong connection to mother.",
    2: "Moon in the 2nd House: Wealth fluctuates but accumulates through family and creative pursuits. Melodious speech. Food lover. Highly attached to family.",
    3: "Moon in the 3rd House: Artistic communications, writing talent, and close bond with siblings. Mind is always active, traveling, and learning.",
    4: "Moon in the 4th House: Enjoys directional strength. Deeply attached to mother, home, and comforts. Emotional peace is found in a secure home. Success in vehicles.",
    5: "Moon in the 5th House: High intelligence, emotional attachment to children, interest in fine arts, writing, and romance. A highly creative mind.",
    6: "Moon in the 6th House: Emotional sensitivity to health, diet, and service. Mind can be prone to anxiety or worry about conflicts. Prone to seasonal colds.",
    7: "Moon in the 7th House: Seek an emotional connection in marriage. Partner is caring, handsome/beautiful, and family-oriented. Fluctuations in business relations.",
    8: "Moon in the 8th House: Highly intuitive, psychic abilities, and interest in secrets. Emotional ups and downs. Financial gains through sudden events.",
    9: "Moon in the 9th House: Devoted to spirituality, higher knowledge, and foreign travel. Fortunate, moral mind. Respects gurus and has a supportive father.",
    10: "Moon in the 10th House: Career in public relations, nursing, hospitality, or creative arts. Public reputation fluctuates but remains positive.",
    11: "Moon in the 11th House: Wide social circle, friendly nature, and financial gains through creative work. Desires are fulfilled easily.",
    12: "Moon in the 12th House: Introverted, highly spiritual, and imaginative. Dreams are vivid and prophetic. May seek isolation or spend heavily on comforts."
  },
  Ma: {
    1: "Mars in the 1st House: High energy, athletic body, and courageous nature. Can be quick-tempered, competitive, or prone to accidents/cuts on head.",
    2: "Mars in the 2nd House: Direct and harsh speech. Focuses on earning and defending wealth. Possibility of conflicts within the family.",
    3: "Mars in the 3rd House: Immense courage, entrepreneurial drive, and physical strength. Successful in sports or engineering. Conflicts with siblings.",
    4: "Mars in the 4th House: Strong desire to protect the home. Can lead to domestic disputes or repairs in the household. Property ownership is indicated.",
    5: "Mars in the 5th House: Intellectual sharp, competitive in sports, and protective of children. Romantic life is passionate but can have power struggles.",
    6: "Mars in the 6th House: Defeats enemies with ease (Shatru Hanta). High vitality and ability to work under pressure. Success in law, defense, or sports.",
    7: "Mars in the 7th House: Passionate partner but can create marital tension or arguments (Kuja Dosha). Strong business drive.",
    8: "Mars in the 8th House: Secretive, strong sexual energy, and interest in research/emergencies. Can cause sudden financial ups and downs.",
    9: "Mars in the 9th House: Passionate about belief systems. Can argue with father or religious figures. Enjoys travel and adventure.",
    10: "Mars in the 10th House: Dig Bala (Directional Strength). Exceptional career in management, military, engineering, police, or leadership. Courageous work style.",
    11: "Mars in the 11th House: Great earner through real estate, engineering, or active networks. Fights for social causes. Friends are energetic.",
    12: "Mars in the 12th House: Spends energy on secret work, hospitals, or foreign lands. Prone to sleep disorders or active dream life. High expenses."
  },
  Me: {
    1: "Mercury in the 1st House: Youthful look, witty, talkative, and highly intelligent. Good analytical skills, learning capabilities, and sense of humor.",
    2: "Mercury in the 2nd House: Excellent orator, sweet speaker, and skilled in calculations or finance. Wealth accumulates through business and writing.",
    3: "Mercury in the 3rd House: Outstanding writing skills, good with hands (crafts, typing), and friendly communication with siblings. Constant traveler.",
    4: "Mercury in the 4th House: Educated family background, peaceful home with lots of books/media. Success in real estate and counseling.",
    5: "Mercury in the 5th House: Intelligent children, high analytical power, interest in math, astrology, coding, and writing. Loves intellectual games.",
    6: "Mercury in the 6th House: Good at debate, resolving disputes, and analytical tasks. Success in accounting, medicine, or legal clerkship.",
    7: "Mercury in the 7th House: Seeks an intelligent, talkative, and youthful partner. Good placement for trade, business, and partnerships.",
    8: "Mercury in the 8th House: Sharp, investigative intellect. Good for research, tax accounting, occultism, and solving deep mysteries.",
    9: "Mercury in the 9th House: Higher education, writing on philosophical subjects, and traveling for knowledge. Respects teachers and mentors.",
    10: "Mercury in the 10th House: Excellent for careers in business, writing, teaching, media, coding, or public speaking. Recognized for intelligence.",
    11: "Mercury in the 11th House: Networking champion. Gains through commerce, write-ups, and intellectual friends. Multiple income streams.",
    12: "Mercury in the 12th House: Deep imagination, interest in spiritual writing or isolation. May have wandering thoughts or sleep problems."
  },
  Ju: {
    1: "Jupiter in the 1st House: Blessed, optimistic, wise, and respected. Possesses a healthy body, dignified personality, and strong morals.",
    2: "Jupiter in the 2nd House: Excellent family heritage, wealth, and soft, wise speech. Good for legal studies or advisory finance roles.",
    3: "Jupiter in the 3rd House: Wise communications, helpful to siblings and neighbors. Good at teaching, writing, and short voyages.",
    4: "Jupiter in the 4th House: Happy, expansive home life, supportive mother, and comforts. Wealth in properties. High spiritual alignment.",
    5: "Jupiter in the 5th House: Highly intelligent, blessed with virtuous children, interest in ancient scriptures, counseling, and spiritual education.",
    6: "Jupiter in the 6th House: Solves disputes with wisdom and compassion. Health is generally good, but watch for liver or weight issues.",
    7: "Jupiter in the 7th House: Blessed marriage. Partner is educated, moral, wise, and prosperous. Success in business partnerships.",
    8: "Jupiter in the 8th House: Long life, deep occult wisdom, interest in mysticism and research. Financial gains through inheritance/spouse.",
    9: "Jupiter in the 9th House: Strongest placement (dharma). Highly spiritual, deeply ethical, supportive father, and excellent teachers. World traveler.",
    10: "Jupiter in the 10th House: Highly respected career. Success as a consultant, judge, teacher, spiritual leader, or administrator.",
    11: "Jupiter in the 11th House: Great wealth, fulfillment of desires, and support from highly spiritual or wealthy friends. Multiple gains.",
    12: "Jupiter in the 12th House: Strong spiritual orientation (Moksha). Peace in isolation, charity work, meditation, and dreams."
  },
  Ve: {
    1: "Venus in the 1st House: Extremely attractive, charismatic, artistic, and gentle. Love comfort, fashion, and social harmony.",
    2: "Venus in the 2nd House: Wealthy, sweet-spoken, and lover of fine food and luxury. Gains from women and art. Harmonious family life.",
    3: "Venus in the 3rd House: Creative skills (arts, music, painting), pleasant communications, and warm relations with siblings.",
    4: "Venus in the 4th House: Luxury home, beautiful cars, close bond with mother, and love for home decorations. Peaceful domestic life.",
    5: "Venus in the 5th House: High creative genius, romantic nature, beautiful children, and success in performing arts or writing.",
    6: "Venus in the 6th House: Enjoys serving others. Can face minor health issues related to kidneys or sugar. Avoid conflicts over finances.",
    7: "Venus in the 7th House: Harmonious marriage. Partner is highly attractive, loving, artistic, and faithful. Good for business partnerships.",
    8: "Venus in the 8th House: Long life, secret financial gains, and interest in hidden mysteries. Passionate nature.",
    9: "Venus in the 9th House: Fortunate travels, interest in religious arts, supportive father/teachers. Wealth through travel or foreign lands.",
    10: "Venus in the 10th House: Career in design, fashion, luxury items, acting, music, cosmetics, or public relations.",
    11: "Venus in the 11th House: Wealth from multiple channels, large social circle of women and artists, and desires are easily fulfilled.",
    12: "Venus in the 12th House: High indicator of luxury, comfortable sleep, bed pleasures, and foreign travels. Can spend heavily on luxury."
  },
  Sa: {
    1: "Saturn in the 1st House: Disciplined, serious, and hardworking. Life starts with struggles but gains stability after age 36. Prone to dry skin.",
    2: "Saturn in the 2nd House: Strict family upbringing. Wealth accumulates slowly through persistence. Speech is measured and serious.",
    3: "Saturn in the 3rd House: Exceptional courage, focus, and technical skills. Hardworking but relationship with siblings is cold.",
    4: "Saturn in the 4th House: Domestic responsibilities. Home life is serious or traditional. Real estate assets grow with age.",
    5: "Saturn in the 5th House: Analytical mind, delays in children, and serious approach to education. Prone to cautious investments.",
    6: "Saturn in the 6th House: Excellent for overcoming debts, diseases, and legal enemies. Dedicated worker, highly disciplined.",
    7: "Saturn in the 7th House: Dig Bala. Partner is mature, traditional, hardworking, or older. Marriage is long-lasting but requires effort.",
    8: "Saturn in the 8th House: Long life (Ayush Karaka). Deep interest in history or geology. Slow, steady financial growth.",
    9: "Saturn in the 9th House: Traditional belief systems. Hard work is required for fortune. Relations with father are formal.",
    10: "Saturn in the 10th House: High career achievements through discipline, duty, and service. Excellent administrator or industrial leader.",
    11: "Saturn in the 11th House: Steady gains, elder friends who are mature, and slow but sure fulfillment of goals. Wise investor.",
    12: "Saturn in the 12th House: Prone to high expenses, isolation, or spiritual seeking. Success in foreign countries or MNCs."
  },
  Ra: {
    1: "Rahu in the 1st House: Unconventional personality, highly ambitious, and seeker of unique status. Fascinated by foreign cultures.",
    2: "Rahu in the 2nd House: Intense focus on wealth and possessions. Speaks unconventionally or loves foreign foods. Financial volatility.",
    3: "Rahu in the 3rd House: Extremely brave, successful in digital media, marketing, and technology. Out-of-box communications.",
    4: "Rahu in the 4th House: Desire for large properties or foreign houses. Can create emotional instability or sudden domestic changes.",
    5: "Rahu in the 5th House: Highly creative, out-of-box thinker, speculative gains, unique children. Interested in technical studies.",
    6: "Rahu in the 6th House: Strong ability to defeat competitors, work with foreign systems, or resolve complex crises. High resilience.",
    7: "Rahu in the 7th House: Marriage to a partner from a different cultural/foreign background. Non-traditional business models.",
    8: "Rahu in the 8th House: Fascination with secrets, occult research, and hidden wealth. Sudden ups and downs in health/finances.",
    9: "Rahu in the 9th House: Seeker of foreign travels, alternative philosophies, or unique teachers. Non-traditional spiritual views.",
    10: "Rahu in the 10th House: Explosive career growth, dominance in media, politics, tech, or international business. High visibility.",
    11: "Rahu in the 11th House: Massive gains, large global network, and fulfillment of high ambitions. Multiple unconventional income sources.",
    12: "Rahu in the 12th House: Interest in foreign relocation, astral travel, active imagination, and spirituality. High expenditures."
  },
  Ke: {
    1: "Ketu in the 1st House: Introverted, spiritual, and detached from physical appearance. High intuition but can feel confused about identity.",
    2: "Ketu in the 2nd House: Detached from material wealth and family ties. Speaks mystically or stays quiet. Simple eating habits.",
    3: "Ketu in the 3rd House: Brave, highly intuitive hands (good at writing/healing), but silent communications. Detached from siblings.",
    4: "Ketu in the 4th House: Detachment from home country or birthplace. Emotional search for inner peace rather than external comforts.",
    5: "Ketu in the 5th House: High spiritual intelligence (Kusha Buddhi), interest in mathematics/mantras, and detached parenting style.",
    6: "Ketu in the 6th House: Easily ignores conflicts. Prone to mysterious health issues that heal through alternative medicine.",
    7: "Ketu in the 7th House: Seeks a spiritual or detached partner. Can face relationship misunderstandings due to silent expectations.",
    8: "Ketu in the 8th House: Outstanding for psychic exploration, deep secrets, and Kundalini yoga. High occult intuition.",
    9: "Ketu in the 9th House: Deep spiritual inclinations, interest in pilgrimage, and questioning of formal dogmas. Loves silence.",
    10: "Ketu in the 10th House: Seeks meaningful service rather than corporate status. Can change careers or work in isolation/research.",
    11: "Ketu in the 11th House: Simple desires, limited but highly spiritual social circle, and irregular but sufficient financial gains.",
    12: "Ketu in the 12th House: Classic placement for Moksha (Spiritual Liberation). Excellent dreams, deep meditation, and spiritual travel."
  }
};

export const HOUSE_TITLES = {
  1: "First House (Lagna Bhava) - Self, Physicality, & Life Path",
  2: "Second House (Dhana Bhava) - Wealth, Speech, & Family Roots",
  3: "Third House (Sahaja Bhava) - Courage, Skills, & Siblings",
  4: "Fourth House (Bandhu Bhava) - Home, Emotions, Mother, & Comforts",
  5: "Fifth House (Putra Bhava) - Intellect, Creativity, & Progeny",
  6: "Sixth House (Ari Bhava) - Health, Service, & Overcoming Obstacles",
  7: "Seventh House (Yuvati Bhava) - Partnerships, Marriage, & Public Life",
  8: "Eighth House (Randhra Bhava) - Longevity, Secrets, & Transformation",
  9: "Ninth House (Dharma Bhava) - Fortune, Wisdom, Father, & Religion",
  10: "Tenth House (Karma Bhava) - Profession, Fame, & Public Standing",
  11: "Eleventh House (Labha Bhava) - Gains, Network, & Desires",
  12: "Twelfth House (Vyaya Bhava) - Expenses, Spiritual Release, & Foreign lands"
};

export const REMEDIES_DATABASE = {
  Sun: {
    stone: "Ruby (Manikya)",
    metal: "Copper",
    deity: "Lord Surya / Lord Rama",
    mantra: "Om Hram Hreem Hroum Sah Suryaya Namah (108 times)",
    fasting: "Sunday",
    charity: "Wheat, copper, red flowers to elderly"
  },
  Moon: {
    stone: "Pearl (Moti)",
    metal: "Silver",
    deity: "Lord Shiva / Goddess Gauri",
    mantra: "Om Shram Shreem Shroum Sah Chandraya Namah (108 times)",
    fasting: "Monday",
    charity: "Rice, milk, silver, white sweets"
  },
  Mars: {
    stone: "Red Coral (Moonga)",
    metal: "Copper / Brass",
    deity: "Lord Hanuman / Lord Kartikeya",
    mantra: "Om Kram Kreem Kroum Sah Bhaumaya Namah (108 times)",
    fasting: "Tuesday",
    charity: "Lentils (Masur dal), copper, red cloth"
  },
  Mercury: {
    stone: "Emerald (Panna)",
    metal: "Gold / Bronze",
    deity: "Lord Vishnu",
    mantra: "Om Bram Breem Broum Sah Budhaya Namah (108 times)",
    fasting: "Wednesday",
    charity: "Green vegetables, mung dal, books to students"
  },
  Jupiter: {
    stone: "Yellow Sapphire (Pukhraj)",
    metal: "Gold",
    deity: "Lord Shiva / Lord Dakshinamurthy",
    mantra: "Om Gram Greem Groum Sah Gurave Namah (108 times)",
    fasting: "Thursday",
    charity: "Bananas, turmeric, yellow cloth, honey to priests"
  },
  Venus: {
    stone: "Diamond (Heera) / White Sapphire",
    metal: "Silver / Platinum",
    deity: "Goddess Lakshmi",
    mantra: "Om Dram Dreem Droum Sah Shukraya Namah (108 times)",
    fasting: "Friday",
    charity: "Silk cloth, sugar, perfumes, dairy items"
  },
  Saturn: {
    stone: "Blue Sapphire (Neelam) / Amethyst",
    metal: "Iron",
    deity: "Lord Shani / Lord Shiva",
    mantra: "Om Pram Preem Proum Sah Shanaye Namah (108 times)",
    fasting: "Saturday",
    charity: "Sesame seeds, mustard oil, black blankets, iron utensils"
  },
  Rahu: {
    stone: "Hessonite (Gomed)",
    metal: "Lead / Mixed Metals",
    deity: "Goddess Durga",
    mantra: "Om Bhram Bhreem Bhroum Sah Rahave Namah (108 times)",
    fasting: "Saturday",
    charity: "Coconut, black sesame, blue cloth to sanitation workers"
  },
  Ketu: {
    stone: "Cat's Eye (Lehsuniya)",
    metal: "Asta-dhatu (8-metal alloy)",
    deity: "Lord Ganesha",
    mantra: "Om Stram Streem Stroum Sah Ketave Namah (108 times)",
    fasting: "Tuesday",
    charity: "Multicolor blankets, sesame seeds, sour items to dogs"
  }
};

// Generates fallback text for the 25-page report when Gemini key is absent
export function generateLocalReport(profile) {
  const { astroDetails, charts, dashaTimeline, panchang, inputs } = profile;
  
  const report = {
    titlePage: {
      name: inputs.name,
      birthDetails: `${inputs.date} at ${inputs.time} in ${inputs.place}`,
      panchangSummary: `Tithi: ${panchang.tithi}, Nakshatra: ${panchang.nakshatra}, Vara: ${panchang.vara}`
    },
    introduction: "Vedic Astrology, or Jyotish (the science of light), is an ancient system of self-understanding based on the mathematical positions of stars and planets at the exact moment of your birth. By mapping these celestial coordinates, we construct your Kundali (birth chart) which reflects your karmic blueprint, tendencies, and potential life path. This 25-page report offers a deep analysis of your D1 Rasi chart, D9 Navamsa chart, planetary alignments, Vimshottari Dasha cycles, and specific gemstone and remedy recommendations.",
    lagnaAnalysis: LAGNA_PREDICTIONS[astroDetails.Lagna.rashiIndex],
    housesAnalysis: {},
    planetaryPlacements: {},
    dashaInterpretations: [],
    remedies: []
  };

  // 12 Houses Analysis
  const lagnaRashiIdx = astroDetails.Lagna.rashiIndex;
  for (let h = 1; h <= 12; h++) {
    const houseRashiIdx = (lagnaRashiIdx + h - 1) % 12;
    const planetsInHouse = charts.D1.houses[h];
    
    let interpretation = `The ${h} house is placed in the sign of ${RASHIS[houseRashiIdx].name}, ruled by ${RASHIS[houseRashiIdx].ruler}. `;
    if (planetsInHouse.length === 0) {
      interpretation += `Currently, this house is empty, meaning the energy of this life department is governed purely by its ruler, ${RASHIS[houseRashiIdx].ruler}, which is placed in the sign of ${astroDetails[RASHIS[houseRashiIdx].ruler.slice(0, 2)]?.rashi || 'another sign'}. This suggests a stable, uncomplicated expression of this house's themes, activated during the Dasha of the ruling planet.`;
    } else {
      interpretation += `It is occupied by the following planetary energies: ${planetsInHouse.map(p => p === 'Su' ? 'Sun' : p === 'Mo' ? 'Moon' : p === 'Ma' ? 'Mars' : p === 'Me' ? 'Mercury' : p === 'Ju' ? 'Jupiter' : p === 'Ve' ? 'Venus' : p === 'Sa' ? 'Saturn' : p === 'Ra' ? 'Rahu' : 'Ketu').join(', ')}. These planets add their unique characteristics to the house. `;
      planetsInHouse.forEach(p => {
        interpretation += `\n* ${PLANET_HOUSE_INTERPRETATIONS[p][h] || ''}`;
      });
    }
    report.housesAnalysis[h] = interpretation;
  }

  // Planetary Placements
  for (const [planetId, info] of Object.entries(astroDetails)) {
    if (planetId === 'Lagna') continue;
    const houseIdx = ((info.rashiIndex - lagnaRashiIdx + 12) % 12) + 1;
    report.planetaryPlacements[planetId] = {
      title: `${planetId === 'Su' ? 'Sun' : planetId === 'Mo' ? 'Moon' : planetId === 'Ma' ? 'Mars' : planetId === 'Me' ? 'Mercury' : planetId === 'Ju' ? 'Jupiter' : planetId === 'Ve' ? 'Venus' : planetId === 'Sa' ? 'Saturn' : planetId === 'Ra' ? 'Rahu' : 'Ketu'} in ${info.rashi} (House ${houseIdx})`,
      content: `${planetId === 'Su' ? 'Sun' : planetId === 'Mo' ? 'Moon' : planetId === 'Ma' ? 'Mars' : planetId === 'Me' ? 'Mercury' : planetId === 'Ju' ? 'Jupiter' : planetId === 'Ve' ? 'Venus' : planetId === 'Sa' ? 'Saturn' : planetId === 'Ra' ? 'Rahu' : 'Ketu'} is positioned at ${info.degree.toFixed(2)}° in ${info.rashi}, placed in the Nakshatra of ${info.nakshatra} (Pada ${info.pada}), ruled by ${info.nakshatraRuler}. This planet is placed in the D1 ${houseIdx} house and navamsa sign ${RASHIS[charts.D9.planetRashi[planetId]].name}. ${PLANET_HOUSE_INTERPRETATIONS[planetId][houseIdx] || ''}`
    };
  }

  // Dasha Interpretations
  dashaTimeline.forEach(d => {
    const years = d.years.toFixed(1);
    const startStr = d.start.toLocaleDateString();
    const endStr = d.end.toLocaleDateString();
    let text = `Maha Dasha of ${d.planet} (${years} years: ${startStr} to ${endStr}): `;
    
    if (d.planet === 'Jupiter') {
      text += "This is a period of expansion, wisdom, education, and spiritual growth. You will enjoy good fortune, support from elders, and family expansion.";
    } else if (d.planet === 'Saturn') {
      text += "This is a period of intense discipline, career focus, and structure. It calls for hard work, patience, and resolving karmic debts. Gains are achieved through persistent effort.";
    } else if (d.planet === 'Mercury') {
      text += "This is an active period of learning, business, trade, writing, and communication. Your analytical skills will be sharp, and networking will yield results.";
    } else if (d.planet === 'Venus') {
      text += "This is a luxurious period of romance, marriage, artistic gains, comfort, and vehicles. You will enjoy sensory pleasures and material stability.";
    } else if (d.planet === 'Mars') {
      text += "This is an energetic period focused on action, competition, property transactions, and leadership. Beware of arguments and minor health injuries.";
    } else if (d.planet === 'Moon') {
      text += "This is a highly emotional, nurturing period centered around home, mother, travel, and public recognition. Fluctuations in mind can occur.";
    } else if (d.planet === 'Sun') {
      text += "This is an authoritative period of career focus, leadership, recognition by authorities, and self-realization. Beware of pride and conflicts.";
    } else if (d.planet === 'Rahu') {
      text += "This is an ambitious, unconventional period characterized by sudden ups and downs, interest in foreign lands, high desires, and digital assets.";
    } else {
      text += "This is a spiritual, detached period focused on introspection, meditation, occult science, and letting go of material bonds.";
    }
    
    report.dashaInterpretations.push(text);
  });

  // Remedies
  // Look up weaker planets (e.g. Saturn, Mars, Rahu, Ketu or any planet ruling challenging houses)
  // Let's recommend remedies for the Moon, Lagna lord, and major dasha rulers
  const moonRuler = astroDetails.Mo.nakshatraRuler;
  const lagnaRuler = RASHIS[astroDetails.Lagna.rashiIndex].ruler.split('/')[0];
  const dashaRuler = dashaTimeline.find(d => new Date() >= d.start && new Date() <= d.end)?.planet || 'Jupiter';

  [lagnaRuler, moonRuler, dashaRuler].forEach(planet => {
    // map names to IDs
    let pid = 'Ju';
    if (planet === 'Sun') pid = 'Su';
    else if (planet === 'Moon') pid = 'Mo';
    else if (planet === 'Mars') pid = 'Ma';
    else if (planet === 'Mercury') pid = 'Me';
    else if (planet === 'Jupiter') pid = 'Ju';
    else if (planet === 'Venus') pid = 'Ve';
    else if (planet === 'Saturn') pid = 'Sa';
    else if (planet === 'Rahu') pid = 'Ra';
    else if (planet === 'Ketu') pid = 'Ke';

    const r = REMEDIES_DATABASE[planet] || REMEDIES_DATABASE.Jupiter;
    report.remedies.push({
      planet,
      stone: r.stone,
      metal: r.metal,
      deity: r.deity,
      mantra: r.mantra,
      fasting: r.fasting,
      charity: r.charity
    });
  });

  return report;
}
