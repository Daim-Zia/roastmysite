import { NextRequest, NextResponse } from 'next/server';
import { saveRoast } from '@/lib/db';
import { takeScreenshot } from '@/lib/screenshot';
import { analyzeScreenshot } from '@/lib/gemini';
import { sendRoastEmail } from '@/lib/email';
import { RoastResult } from '@/types';
import crypto from 'crypto';

const SELLER_ID = process.env.GUMROAD_SELLER_ID || 'lTrxOp9Pruf4AmCq2xdYQw==';

export async function POST(req: NextRequest) {
  try {
    const text = await req.text();
    const params = new URLSearchParams(text);
    const data: Record<string, string> = {};
    for (const [key, value] of params.entries()) {
      data[key] = value;
    }

    if (data.seller_id !== SELLER_ID) {
      return NextResponse.json({ error: 'Invalid seller' }, { status: 403 });
    }

    let websiteUrl = '';
    if (data.custom_fields) {
      try {
        const fields = JSON.parse(data.custom_fields);
        const urlField = fields.find((f: any) => f.name === 'Website URL');
        if (urlField) websiteUrl = urlField.value;
      } catch {
        console.error('Failed to parse custom_fields:', data.custom_fields);
      }
    }

    if (!websiteUrl) {
      return NextResponse.json({ error: 'Missing website URL' }, { status: 400 });
    }

    const email = data.email;
    if (!email) {
      return NextResponse.json({ error: 'Missing email' }, { status: 400 });
    }

    const saleId = data.sale_id || data.saleId || crypto.randomUUID();
    const sessionId = `gr_${saleId}`;

    const roast: RoastResult = {
      id: sessionId,
      url: websiteUrl,
      email,
      status: 'pending',
      critiques: [],
      score: 0,
      createdAt: new Date().toISOString(),
    };
    saveRoast(roast);

    runAnalysis(sessionId, websiteUrl, email).catch(err => {
      console.error(`Analysis failed for ${sessionId}:`, err);
      const failed: RoastResult = {
        ...roast,
        status: 'failed',
        completedAt: new Date().toISOString(),
      };
      saveRoast(failed);
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

async function runAnalysis(sessionId: string, url: string, email: string) {
  console.log(`Starting analysis for ${sessionId}: ${url}`);

  const screenshotBuffer = await takeScreenshot(url);
  console.log(`Screenshot taken for ${url}`);

  const { critiques, score } = await analyzeScreenshot(screenshotBuffer, url);
  console.log(`Analysis complete: ${critiques.length} issues found, score: ${score}`);

  const result: RoastResult = {
    id: sessionId,
    url,
    email,
    status: 'completed',
    critiques,
    score,
    screenshotPath: undefined,
    createdAt: new Date().toISOString(),
    completedAt: new Date().toISOString(),
  };
  saveRoast(result);

  try {
    await sendRoastEmail(result);
    console.log(`Email sent to ${email}`);
  } catch (err) {
    console.error('Failed to send email:', err);
  }
}
