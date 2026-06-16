import { Resend } from 'resend';
import { RoastResult } from '@/types';

const resend = new Resend(process.env.RESEND_API_KEY!);

export async function sendRoastEmail(roast: RoastResult) {
  const critiquesList = roast.critiques.map(c => 
    `<li><strong>[${c.severity.toUpperCase()}] ${c.title}</strong><br/>${c.description}<br/><em>Fix: ${c.fix}</em></li>`
  ).join('');

  const { error } = await resend.emails.send({
    from: `RoastMySite <roast@${process.env.SITE_NAME || 'roastmysite.com'}>`,
    to: roast.email,
    subject: `🔥 Your website roast for ${roast.url} is ready!`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #ef4444;">🔥 Website Roast Results</h1>
        <p><strong>Site:</strong> ${roast.url}</p>
        <p><strong>Score:</strong> ${roast.score}/100</p>
        
        ${roast.score < 40 ? '<p style="color: #ef4444;">😬 Yikes. Your site has some serious issues.</p>' : ''}
        ${roast.score >= 40 && roast.score < 70 ? '<p style="color: #f97316;">🤔 Room for improvement.</p>' : ''}
        ${roast.score >= 70 ? '<p style="color: #22c55e;">👍 Not bad! A few tweaks and you\'re golden.</p>' : ''}
        
        <h2>Issues Found</h2>
        <ul style="list-style: none; padding: 0;">
          ${critiquesList}
        </ul>
        
        <hr/>
        <p style="color: #888; font-size: 12px;">
          View the full report: ${process.env.APP_URL}/roast/${roast.id}
        </p>
      </div>
    `,
  });

  if (error) {
    console.error('Failed to send email:', error);
  }
}
