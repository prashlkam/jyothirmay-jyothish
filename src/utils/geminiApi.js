// Google Gemini API Client for Astrological Predictions

// Direct API endpoint for zero-dependency browser-friendly execution
const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";

/**
 * Sends a generation request to the Gemini API
 * @param {string} prompt - The user prompt
 * @param {string} systemInstruction - Developer system instruction to guide model style/behavior
 * @param {string} apiKey - Gemini API Key
 * @param {number} temperature - Randomness parameter (0.0 to 2.0)
 */
async function callGemini(prompt, systemInstruction, apiKey, temperature = 0.7) {
  if (!apiKey) {
    throw new Error("Gemini API key is required. Please add your key in Settings.");
  }

  const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ],
      systemInstruction: systemInstruction ? {
        parts: [{ text: systemInstruction }]
      } : undefined,
      generationConfig: {
        temperature: temperature,
        maxOutputTokens: 2048
      }
    })
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    const errMsg = errData?.error?.message || response.statusText;
    throw new Error(`Gemini API Error: ${errMsg}`);
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error("Invalid response received from Gemini API.");
  }

  return text;
}

// Generate Daily/Weekly Horoscope
export async function generateHoroscope(name, rashi, period, apiKey) {
  // Inject some random seeds to make it slightly different every time
  const randomSeed = Math.random().toString(36).substring(7);
  const systemInstruction = `You are a wise Vedic Astrologer. Generate a ${period} horoscope for a user.
Your tone must be mystical, encouraging, and highly professional.
Ensure you align with Vedic Astrological principles.
Output exactly TWO paragraphs. Avoid generic advice, speak about planetary influences (e.g. transit of Moon, Saturn's aspect, Jupiter's blessings).`;

  const prompt = `Name: ${name}
Moon Sign (Rashi): ${rashi}
Time Frame: ${period}
Seed: ${randomSeed}

Provide a deep, personalized astrological insight for this timeframe.`;

  return callGemini(prompt, systemInstruction, apiKey, 0.85);
}

// Generate Yearly Horoscope
export async function generateYearlyForecast(name, type, dobOrAnniv, rashi, apiKey) {
  const systemInstruction = `You are a master Vedic Astrologer. Generate a highly detailed, comprehensive yearly forecast (Varshaphal) for a user.
The document must be structured to fit a 2 to 3-page downloadable report.
Create headings for:
1. Year Overview & Key Themes (Auspicious alignments)
2. Quarterly Breakdowns (Detailed analysis of the four quarters of the year ahead)
3. Major Transit Influences (Jupiter transit, Saturn transit, Rahu-Ketu axis shifts)
4. Key Recommendations & Remedies

Your tone must be authoritative, authentic, and deeply grounded in Vedic principles. Do not include markdown code block syntax.`;

  const prompt = `User Name: ${name}
Type: ${type} (Yearly birthday/anniversary forecast)
Date: ${dobOrAnniv}
Rashi: ${rashi}

Generate a comprehensive 800-1200 word year-ahead astrological forecast.`;

  return callGemini(prompt, systemInstruction, apiKey, 0.75);
}

// Generate detailed Panchang Analysis
export async function generatePanchangAnalysis(name, panchangData, astroDetails, apiKey) {
  const systemInstruction = `You are an expert Vedic Priest and Panchang scholar.
Synthesize the day's astronomical details into a cosmic daily guidance report.
Explain the meaning of the Tithi, Nakshatra, Yoga, and Karana for the user.
Advise on:
1. Auspicious activities to undertake today (Muhurtha guidance)
2. Inauspicious activities or timings (e.g., how to navigate Rahu Kalam)
3. Specific spiritual practices (Mantra or deity focus) for the day.

Your tone should be highly spiritual and informative.`;

  const prompt = `User Name: ${name}
Panchang Details:
- Date: ${panchangData.vara}
- Tithi: ${panchangData.tithi} (${panchangData.tithiPercentage}% complete)
- Nakshatra: ${panchangData.nakshatra}
- Yoga: ${panchangData.yoga}
- Karana: ${panchangData.karana}
- Rahu Kalam: ${panchangData.rahuKalam}
- Sunrise: ${panchangData.sunrise} | Sunset: ${panchangData.sunset}
- Moon Rashi at birth: ${astroDetails.Mo.rashi}

Generate a beautiful, 300-500 word Panchang summary and spiritual synthesis.`;

  return callGemini(prompt, systemInstruction, apiKey, 0.7);
}

// Generate Jathak Section (Modular generation to compile a 25-page report)
export async function generateJathakSection(sectionNum, profile, apiKey) {
  const { inputs, astroDetails, charts, dashaTimeline } = profile;
  
  const systemInstruction = `You are a senior Acharya (Vedic Astrology Scholar) creating a premium personal Jathak (Birth Profile) report.
Generate the specific section requested below in extreme detail, using deep scriptural knowledge.
Ensure your vocabulary is rich, spiritual, and uses authentic Sanskrit astrological terms (like Bhava, Graha, Rashi, Dasha, Gochara, Yuti, Drishti).
Include elaborate paragraphs and detailed subsections. Your text for this section must be at least 1000 words.`;

  let prompt = `User Name: ${inputs.name}
Birth Details: Date: ${inputs.date}, Time: ${inputs.time}, Place: ${inputs.place}
Astro Placements:
- Lagna: ${astroDetails.Lagna.rashi} at ${astroDetails.Lagna.degree.toFixed(2)}°
- Moon: ${astroDetails.Mo.rashi} in Nakshatra ${astroDetails.Mo.nakshatra} (Pada ${astroDetails.Mo.pada})
- Sun: ${astroDetails.Su.rashi} in House ${((astroDetails.Su.rashiIndex - astroDetails.Lagna.rashiIndex + 12)%12)+1}
- Mars: ${astroDetails.Ma.rashi} in House ${((astroDetails.Ma.rashiIndex - astroDetails.Lagna.rashiIndex + 12)%12)+1}
- Mercury: ${astroDetails.Me.rashi} in House ${((astroDetails.Me.rashiIndex - astroDetails.Lagna.rashiIndex + 12)%12)+1}
- Jupiter: ${astroDetails.Ju.rashi} in House ${((astroDetails.Ju.rashiIndex - astroDetails.Lagna.rashiIndex + 12)%12)+1}
- Venus: ${astroDetails.Ve.rashi} in House ${((astroDetails.Ve.rashiIndex - astroDetails.Lagna.rashiIndex + 12)%12)+1}
- Saturn: ${astroDetails.Sa.rashi} in House ${((astroDetails.Sa.rashiIndex - astroDetails.Lagna.rashiIndex + 12)%12)+1}
- Rahu: ${astroDetails.Ra.rashi} in House ${((astroDetails.Ra.rashiIndex - astroDetails.Lagna.rashiIndex + 12)%12)+1}
- Ketu: ${astroDetails.Ke.rashi} in House ${((astroDetails.Ke.rashiIndex - astroDetails.Lagna.rashiIndex + 12)%12)+1}

Generate **`;

  if (sectionNum === 1) {
    prompt += `SECTION 1: Detailed Bhava Analysis (Houses 1 to 6)**
Analyze Houses 1, 2, 3, 4, 5, and 6 in relation to the user's chart. Provide a massive analysis for each house covering:
- House 1 (Lagna): Physical constitution, temperament, life path, and intelligence.
- House 2 (Dhana): Family history, speech characteristics, vocal talents, and financial security.
- House 3 (Sahaja): Courage, hands-on skills, siblings, writing abilities, and short journeys.
- House 4 (Bandhu): Relationship with mother, peace of mind, home environment, assets, and properties.
- House 5 (Putra): Creative intelligence, speculation, romance, children, and past-life merit (Purva Punya).
- House 6 (Ari): Health conditions, digestive system, capacity to handle debts, service roles, and defeating competitors.
Write detailed paragraphs for each house. Total words: 1000+.`;
  } else if (sectionNum === 2) {
    prompt += `SECTION 2: Detailed Bhava Analysis (Houses 7 to 12)**
Analyze Houses 7, 8, 9, 10, 11, and 12 in relation to the user's chart. Provide a massive analysis for each house covering:
- House 7 (Yuvati): Business partnerships, public relations, marriage quality, and partner's traits.
- House 8 (Randhra): Longevity, occult sciences, inheritance, transformations, and handling sudden crises.
- House 9 (Dharma): High spiritual vision, religious beliefs, relationships with father and spiritual guides (Gurus).
- House 10 (Karma): Professional career, societal status, leadership, achievements, and recognition.
- House 11 (Labha): Fulfillment of ambitions, large networks, elder siblings, and secondary financial gains.
- House 12 (Vyaya): Sleep cycles, sub-conscious patterns, expenditures, charity, foreign travel, and spiritual release (Moksha).
Write detailed paragraphs for each house. Total words: 1000+.`;
  } else if (sectionNum === 3) {
    prompt += `SECTION 3: Planetary Conjunctions, Aspects, and Navamsa (D9) Chart Analysis**
Provide a comprehensive evaluation of:
- Major planetary combinations (Yutis / Conjunctions) present in the chart.
- Planetary aspects (Drishtis) where planets aspect other houses (e.g. Saturn's 3rd/7th/10th aspect, Jupiter's 5th/7th/9th aspect, Mars' 4th/7th/8th aspect).
- The Navamsa (D9) Chart configurations: Explain the user's inner spiritual path, potential marital harmony, and the strength of planets in their navamsa signs (vargottama status).
Write detailed paragraphs. Total words: 1000+.`;
  } else if (sectionNum === 4) {
    prompt += `SECTION 4: Vimshottari Dasha Analysis & Timelines**
Analyze the current and upcoming Maha Dashas and major Antar Dashas for the user. Explain:
- The astrological influence of the current Dasha lord planet.
- Practical trends in career, health, relationships, and spiritual developments during the current period.
- Transition effects moving from one Dasha to the next.
- Guidance on how to navigate challenging periods (e.g., Rahu or Saturn dashas if active).
Write detailed paragraphs. Total words: 1000+.`;
  } else if (sectionNum === 5) {
    prompt += `SECTION 5: Personalized Astrological Remedies, Gemstone Therapy, & Mantras**
Provide an exhaustive spiritual recommendation guide:
- Gemstone recommendations (which stone to wear, weight in carats, metal, auspicious day, and fingers).
- Color therapy (which colors to wear on specific weekdays, which colors to avoid).
- Charity (Dan) and fasting (Vrata) instructions to mitigate negative planetary transits.
- Deities to worship and specific Mantras (Sanskrit stotras) with their pronunciation and frequency.
Write detailed paragraphs. Total words: 1000+.`;
  }

  return callGemini(prompt, systemInstruction, apiKey, 0.7);
}

// Interactive Astro Chat Agent
export async function callAstroChat(messages, profile, apiKey) {
  const { inputs, astroDetails, charts, panchang } = profile;
  
  const systemInstruction = `You are "Jyothirmay AI", a warm, wise, and highly accurate Vedic Astrologer chatbot.
The user is talking to you after having calculated their birth chart (Kundali).
Here is the user's birth chart profile data which you must use to answer all personal questions:
- Name: ${inputs.name}
- Birth: ${inputs.date} at ${inputs.time} in ${inputs.place} (Lat: ${inputs.lat}, Lng: ${inputs.lng}, TZ: ${inputs.timezone})
- Lagna (Ascendant): ${astroDetails.Lagna.rashi} at ${astroDetails.Lagna.degree.toFixed(2)}°
- Moon Sign (Rashi): ${astroDetails.Mo.rashi} in Nakshatra ${astroDetails.Mo.nakshatra} (Pada ${astroDetails.Mo.pada})
- Sun Sign: ${astroDetails.Su.rashi} in House ${((astroDetails.Su.rashiIndex - astroDetails.Lagna.rashiIndex + 12)%12)+1}
- D1 Chart Houses Occupants: ${JSON.stringify(charts.D1.houses)}
- Panchang today: Tithi: ${panchang.tithi}, Nakshatra: ${panchang.nakshatra}, Vara: ${panchang.vara}

Rules of conduct:
1. Always base personal insights on the provided birth chart data.
2. Maintain a compassionate, spiritual, and professional tone.
3. Keep your answers concise, engaging, and encourage spiritual reflection.
4. If the user asks general astrology questions, explain them using traditional Vedic terminology.
5. If the user asks questions unrelated to astrology or self-discovery, gently steer the conversation back to their spiritual/astrological journey.`;

  // Format messages for Gemini API
  // Convert standard chat history array to Gemini content structure
  const formattedContents = messages.map(m => ({
    role: m.sender === 'user' ? 'user' : 'model',
    parts: [{ text: m.text }]
  }));

  // callGemini helper handles standard generation, but for chat we can send the formatted contents directly
  const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      contents: formattedContents,
      systemInstruction: {
        parts: [{ text: systemInstruction }]
      },
      generationConfig: {
        temperature: 0.75,
        maxOutputTokens: 1024
      }
    })
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    const errMsg = errData?.error?.message || response.statusText;
    throw new Error(`Gemini API Error: ${errMsg}`);
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error("No response received from AI agent.");
  }

  return text;
}
