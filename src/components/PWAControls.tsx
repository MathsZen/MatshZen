import React, { useState } from 'react';
import { Download, Share, WifiOff, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-full bg-amber-300/15 border border-[#FFD95C]/50 text-[#FFD95C] text-xs font-bold whitespace-nowrap shrink-0 hover:bg-amber-300/25 active:scale-95 transition"
      >
        <Download className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Install</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-full bg-amber-300/15 border border-[#FFD95C]/50 text-[#FFD95C] text-xs font-bold whitespace-nowrap shrink-0 hover:bg-amber-300/25 active:scale-95 transition"
        >
          <Share className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Install</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#08051F]/85 backdrop-blur-md p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="glass-card w-full max-w-sm rounded-3xl p-6 relative">
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Close install instructions"
                className="absolute top-4 right-4 w-9 h-9 rounded-full border border-[#C084FC]/40 bg-[#08051F]/80 text-white flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
              <h3 id="ios-install-title" className="text-lg font-bold text-white pr-8">
                Install MathZen on iPhone / iPad
              </h3>
              <ol className="mt-3 space-y-2 text-sm text-[#D5C5F5] list-decimal pl-5">
                <li>
                  Safari toolbar mein <strong className="text-white">Share</strong> button par tap karein.
                </li>
                <li>
                  Neeche scroll karke <strong className="text-[#FFD95C]">Add to Home Screen</strong> chunein.
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full min-h-[44px] rounded-xl bg-gradient-to-br from-[#9B35FF] to-[#6519D9] text-white text-sm font-bold"
              >
                Samajh gaya
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-20 md:bottom-5 left-4 z-40 flex items-center gap-2 rounded-xl bg-amber-500/95 px-3.5 py-2 text-xs font-bold text-[#08051F] shadow-lg"
    >
      <WifiOff className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>Offline Mode · Cached lessons active</span>
    </div>
  );
};
