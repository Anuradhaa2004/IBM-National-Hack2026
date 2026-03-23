import { useState } from 'react';
import { Image, Download, Sparkles, Loader2, Maximize2, X } from 'lucide-react';

function BannerCard({ banner, index, productImage, price }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const imgSrc = banner.image || banner.url || '';
  const displayPrice = banner.price || price || '';

  const handleDownload = () => {
    if (!imgSrc) return;
    if (imgSrc.startsWith('data:')) {
      const a = document.createElement('a');
      a.href = imgSrc;
      a.download = `${(banner.label || 'banner').replace(/\s/g, '-').toLowerCase()}-${index}.png`;
      a.click();
    } else {
      window.open(imgSrc, '_blank');
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden group">
      <div className="relative aspect-video bg-gray-100 dark:bg-gray-900">
        {/* Loading state */}
        {!loaded && !error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
            <Loader2 className="w-8 h-8 text-brand-500 animate-spin mb-2" />
            <p className="text-xs text-gray-400 font-medium">Generating {banner.label}...</p>
          </div>
        )}
        {/* Error state */}
        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
            <Image className="w-8 h-8 text-gray-300 mb-2" />
            <p className="text-xs text-gray-400">Image generation slow — try again</p>
          </div>
        )}
        {/* The AI-generated image */}
        <img
          src={imgSrc}
          alt={banner.label}
          className={`w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
        />
        {/* Product image overlay (bottom-right, with drop shadow) */}
        {productImage && loaded && (
          <div className="absolute bottom-3 right-3 w-[28%] h-[55%] flex items-end justify-end z-20 pointer-events-none">
            <img
              src={productImage}
              alt="Product"
              className="max-w-full max-h-full object-contain rounded-lg"
              style={{ filter: 'drop-shadow(0 4px 20px rgba(0,0,0,0.5))' }}
            />
          </div>
        )}
        {/* Price badge */}
        {displayPrice && loaded && (
          <div className="absolute top-3 right-3 bg-red-600 text-white px-3 py-1.5 rounded-lg font-extrabold text-sm shadow-lg z-20 animate-bounce-gentle">
            {displayPrice}
          </div>
        )}
        {/* Hover overlay */}
        {loaded && (
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
        )}
      </div>
      <div className="p-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">{banner.label}</span>
        </div>
        {loaded && (
          <button onClick={handleDownload}
            className="text-xs font-medium text-brand-600 hover:text-brand-700 flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-colors border border-brand-100 dark:border-brand-800">
            <Download className="w-3.5 h-3.5" /> Download
          </button>
        )}
      </div>
    </div>
  );
}

function BannerGallery({ banners, productImage, price }) {
  const [fullscreen, setFullscreen] = useState(null);

  if (!banners || banners.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-purple-600 rounded-lg flex items-center justify-center">
          <Image className="w-4 h-4 text-white" />
        </div>
        <div>
          <h3 className="font-bold text-gray-900 dark:text-white text-sm">AI-Generated Ad Banners</h3>
          <p className="text-[11px] text-gray-400 flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> Real AI images via FLUX {productImage && '• Product overlay active'}
          </p>
        </div>
      </div>

      <div className="grid gap-4">
        {banners.map((banner, i) => (
          <div key={i} className="relative cursor-pointer" onClick={() => setFullscreen(i)}>
            <BannerCard banner={banner} index={i} productImage={productImage} price={price} />
          </div>
        ))}
      </div>

      {/* Fullscreen Modal */}
      {fullscreen !== null && banners[fullscreen] && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6" onClick={() => setFullscreen(null)}>
          <button className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors" onClick={() => setFullscreen(null)}>
            <X className="w-6 h-6 text-white" />
          </button>
          <img
            src={banners[fullscreen].image || banners[fullscreen].url}
            alt={banners[fullscreen].label}
            className="max-w-full max-h-full rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

export default BannerGallery;
