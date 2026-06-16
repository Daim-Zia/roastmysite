export async function takeScreenshot(url: string): Promise<Buffer> {
  const apiKey = process.env.SCREENSHOT_ONE_API_KEY;
  if (!apiKey) {
    throw new Error(
      'SCREENSHOT_ONE_API_KEY not configured. Get a free key at https://screenshotone.com'
    );
  }

  const params = new URLSearchParams({
    url,
    access_key: apiKey,
    full_page: 'true',
    viewport_width: '1440',
    viewport_height: '900',
    format: 'png',
    scroll_to_bottom: 'true',
    delay: '2',
    scroll_delay: '0.5',
    device_scale_factor: '1',
    block_ads: 'true',
    block_banners: 'true',
    block_trackers: 'true',
    cache_ttl: '0',
  });

  const response = await fetch(`https://api.screenshotone.com/take?${params}`, {
    signal: AbortSignal.timeout(30000),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Screenshot API error (${response.status}): ${text}`);
  }

  return Buffer.from(await response.arrayBuffer());
}
