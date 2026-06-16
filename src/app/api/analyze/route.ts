import { NextRequest, NextResponse } from 'next/server';

// POST /api/analyze — manually trigger analysis for a pending roast
// (used if webhook analysis fails and needs retry)
export async function POST(req: NextRequest) {
  try {
    const { sessionId } = await req.json();

    if (!sessionId) {
      return NextResponse.json(
        { error: 'sessionId is required' },
        { status: 400 }
      );
    }

    // Import dynamically to avoid circular deps
    const { getRoast } = await import('@/lib/db');
    const roast = getRoast(sessionId);

    if (!roast) {
      return NextResponse.json(
        { error: 'Roast not found' },
        { status: 404 }
      );
    }

    if (roast.status === 'completed') {
      return NextResponse.json({ status: 'already_completed' });
    }

    // Trigger re-analysis
    const { takeScreenshot } = await import('@/lib/screenshot');
    const { analyzeScreenshot } = await import('@/lib/gemini');
    const { sendRoastEmail } = await import('@/lib/email');

    const screenshotBuffer = await takeScreenshot(roast.url);
    const { critiques, score } = await analyzeScreenshot(screenshotBuffer, roast.url);

    const { saveRoast } = await import('@/lib/db');
    const updated = {
      ...roast,
      status: 'completed' as const,
      critiques,
      score,
      screenshotPath: undefined,
      completedAt: new Date().toISOString(),
    };
    saveRoast(updated);

    await sendRoastEmail(updated);

    return NextResponse.json({ status: 'completed', id: sessionId });
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json(
      { error: 'Analysis failed' },
      { status: 500 }
    );
  }
}
