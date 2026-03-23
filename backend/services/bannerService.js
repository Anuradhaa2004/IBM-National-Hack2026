export const generateBannerUrls = async (productData) => {
  const name = productData.name || 'Product';
  const desc = (productData.description || '').slice(0, 80);
  const color = productData.color || '';
  const price = productData.price || '';

  const bannerStyles = [
    {
      label: 'Modern Ad Banner',
      prompt: `professional modern product advertisement poster for ${name}, ${desc}, clean minimalist design, studio lighting, gradient background, premium marketing, commercial photography, 4k quality`,
    },
    {
      label: 'Social Media Ad',
      prompt: `vibrant social media ad for ${name}, ${desc}, trendy design, ${color || 'bright'} colors, instagram ad aesthetic, bold visual, commercial quality`,
    },
    {
      label: 'Premium Showcase',
      prompt: `luxury dark premium product showcase for ${name}, ${desc}, elegant moody lighting, dark background, gold accents, dramatic shadows, cinematic photography`,
    },
  ];

  const generateOne = async ({ label, prompt }, i) => {
    const seed = Date.now() + i;
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=576&nologo=true&seed=${seed}`;
    
    // Test if URL is accessible before returning
    try {
      const testRes = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(5000) });
      if (!testRes.ok) throw new Error('Pollinations timeout');
    } catch {
      // If HEAD fails, still return URL - let browser handle it
    }
    
    return {
      label,
      image: url,
      price: price || null,
      type: 'url',
    };
  };

  const results = await Promise.all(bannerStyles.map(generateOne));
  return results;
};
