import { GoogleGenerativeAI } from '@google/generative-ai';
import { RoastCritique } from '@/types';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

function bufferToGenerativePart(buffer: Buffer, mimeType: string) {
  return {
    inlineData: {
      data: buffer.toString('base64'),
      mimeType,
    },
  };
}

const ANALYSIS_PROMPT = `You are a brutally honest website critic. Analyze this website screenshot and provide specific, actionable feedback.

Focus on:
1. First impression — what's the immediate reaction in the first 900px?
2. Clarity — is the value proposition clear within 3 seconds?
3. Visual design — typography, spacing, colors, contrast, hierarchy
4. Conversion — CTAs, forms, trust signals, social proof
5. Content — headlines, copy quality, readability
6. Technical — load time clues, mobile responsiveness signs
7. Navigation — is it intuitive? Are there too many options?

Return your analysis as a JSON array of objects with this exact structure:
[
  {
    "category": "First Impression" | "Design" | "Conversion" | "Content" | "Technical" | "Navigation",
    "severity": "critical" | "moderate" | "suggestion",
    "title": "Short punchy title (max 60 chars)",
    "description": "1-2 sentences explaining the problem",
    "fix": "Specific actionable fix (1-2 sentences)"
  }
]

Rules:
- Be BRUTALLY honest. No sugar coating.
- Focus on the 3-5 most impactful issues. Don't nitpick.
- Each critique must be specific to what you see in this screenshot.
- If the site is genuinely good at something, say so — but then tell them how to make it better.
- Return ONLY valid JSON. No markdown, no explanation.`;

export async function analyzeScreenshot(
  screenshotBuffer: Buffer,
  url: string
): Promise<{ critiques: RoastCritique[]; score: number }> {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

  const imagePart = bufferToGenerativePart(screenshotBuffer, 'image/png');
  
  const result = await model.generateContent([
    { text: ANALYSIS_PROMPT },
    imagePart,
  ]);

  const response = result.response.text();
  
  // Parse the JSON response
  let critiques: RoastCritique[];
  try {
    // Find JSON in the response (handle cases where model wraps in markdown)
    const jsonMatch = response.match(/\[[\s\S]*\]/);
    if (!jsonMatch) throw new Error('No JSON array found in response');
    critiques = JSON.parse(jsonMatch[0]);
  } catch (e) {
    console.error('Failed to parse Gemini response:', response);
    throw new Error('Failed to parse analysis results');
  }

  // Calculate score: start at 100, deduct based on severity
  const score = Math.max(0, 100 - 
    critiques.filter(c => c.severity === 'critical').length * 15 -
    critiques.filter(c => c.severity === 'moderate').length * 8 -
    critiques.filter(c => c.severity === 'suggestion').length * 3
  );

  return { critiques, score };
}
