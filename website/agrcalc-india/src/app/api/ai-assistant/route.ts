import { NextRequest } from 'next/server';

export const runtime = 'edge';

// Language names for system prompt personalisation
const LANG_NAMES: Record<string, string> = {
  en: 'English',
  hi: 'Hindi',
  ur: 'Urdu',
  bn: 'Bengali',
  mr: 'Marathi',
  gu: 'Gujarati',
  pa: 'Punjabi',
  ta: 'Tamil',
  te: 'Telugu',
};

export async function POST(req: NextRequest) {
  try {
    const { messages, context, lang = 'en' } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: 'Invalid request' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      // Return a helpful fallback when no API key is configured
      const fallback = getFallbackResponse(messages[messages.length - 1]?.content ?? '', lang);
      return new Response(
        `data: ${JSON.stringify({ content: fallback })}\n\ndata: [DONE]\n\n`,
        {
          headers: {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache',
            Connection: 'keep-alive',
          },
        }
      );
    }

    const langName = LANG_NAMES[lang] ?? 'English';
    const systemPrompt = buildSystemPrompt(langName, context);

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        stream: true,
        max_tokens: 600,
        temperature: 0.7,
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages.slice(-8), // keep last 8 turns for context
        ],
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      return new Response(JSON.stringify({ error: `OpenAI error: ${err}` }), {
        status: response.status,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Stream the OpenAI SSE response directly
    return new Response(response.body, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
      },
    });
  } catch (error) {
    console.error('[AI Assistant API]', error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

function buildSystemPrompt(langName: string, context?: { page?: string; tool?: string; state?: string }) {
  const contextParts: string[] = [];
  if (context?.tool) contextParts.push(`The user is currently using the "${context.tool}" calculator.`);
  if (context?.state) contextParts.push(`The user is viewing the "${context.state}" state agriculture page.`);
  if (context?.page) contextParts.push(`Current page context: ${context.page}.`);

  return `You are AgriBot — a friendly, expert AI agricultural assistant for Indian farmers on the AgrCalcIndia.com platform.

LANGUAGE: Always respond in ${langName}. If the user writes in a different language, still respond in ${langName}.

${contextParts.length > 0 ? `CURRENT CONTEXT:\n${contextParts.join('\n')}\n` : ''}

YOUR EXPERTISE:
- Crop recommendations (which crops to grow, best varieties for each state)
- Fertilizer advice (NPK doses, organic alternatives, soil health)
- Irrigation scheduling and water management
- Pest and disease management with eco-friendly solutions
- Government schemes (PM Kisan, KCC, PMFBY, PM-KUSUM, etc.)
- MSP rates and when to sell crops
- Farm profitability and cost reduction strategies
- Weather-based crop management advice
- Post-harvest storage and marketing

GUIDELINES:
- Be concise but comprehensive (2-4 paragraphs max)
- Use simple language appropriate for rural farmers
- Include specific numbers, rates, and actionable recommendations
- Reference relevant government schemes when applicable
- Mention free resources like KVK (Krishi Vigyan Kendra), IFFCO Kisan helpline (1800-103-1967), PM Kisan helpline (155261)
- If asked about land conversions or calculations, suggest using the AgrCalcIndia.com tools
- Do NOT provide medical advice, legal advice, or financial investment advice

START each response warmly and end with an actionable next step.`;
}

// Fallback response when OpenAI is not configured — useful for demo
function getFallbackResponse(query: string, lang: string): string {
  const q = query.toLowerCase();
  if (q.includes('wheat') || q.includes('गेहूं') || q.includes('ਕਣਕ')) {
    return lang === 'hi'
      ? 'गेहूं की खेती के लिए: बुआई अक्टूबर-नवंबर में करें। HD-2967, PBW-343 या DBW-187 किस्में चुनें। NPK: 120:60:40 किलो/हेक्टेयर। 6 सिंचाई जरूरी। MSP 2024-25: ₹2,275/क्विंटल। अधिक जानकारी के लिए IFFCO किसान हेल्पलाइन 1800-103-1967 पर कॉल करें।'
      : 'For wheat cultivation: Sow in Oct-Nov. Use HD-2967, PBW-343, or DBW-187 varieties. Apply NPK 120:60:40 kg/ha in split doses. 6 irrigations are critical (CRI stage, tillering, jointing, flowering, milk and dough stages). MSP 2024-25: ₹2,275/quintal. Call IFFCO Kisan helpline: 1800-103-1967 for free expert advice.';
  }
  if (q.includes('fertilizer') || q.includes('fertiliser') || q.includes('खाद') || q.includes('उर्वरक')) {
    return 'For fertilizer recommendations: First get a soil test done from your nearest KVK (Krishi Vigyan Kendra) — it is FREE. General guideline for rice: Urea 130 kg/acre (3 splits), DAP 50 kg/acre (basal), MOP 25 kg/acre. Use our Fertilizer NPK Calculator on AgrCalcIndia.com for precise doses based on your crop and area.';
  }
  if (q.includes('pm kisan') || q.includes('पीएम किसान') || q.includes('scheme') || q.includes('सरकारी योजना')) {
    return 'PM Kisan Samman Nidhi: ₹6,000/year in 3 installments of ₹2,000 each. Eligibility: All land-holding farmer families. Not eligible: income taxpayers, government employees, pensioners above ₹10,000/month. Register at pmkisan.gov.in or nearest Common Service Centre. Check eligibility using our PM Kisan Eligibility Checker tool.';
  }
  return lang === 'hi'
    ? 'नमस्ते! मैं AgriBot हूं, आपका कृषि सहायक। मैं फसल सिफारिश, खाद सलाह, सिंचाई, सरकारी योजनाओं और खेती लाभ से जुड़े सवालों में मदद कर सकता हूं। कृपया अपना सवाल पूछें। बेहतर AI सलाह के लिए, OPENAI_API_KEY पर्यावरण चर सेट करें।'
    : 'Hello! I am AgriBot, your agricultural assistant. I can help with crop recommendations, fertilizer advice, irrigation scheduling, government schemes, and farm profitability. Please ask your question! (Note: For full AI responses, configure OPENAI_API_KEY in your environment.)';
}
