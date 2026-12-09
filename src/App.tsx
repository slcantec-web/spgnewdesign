import React, { useState, useEffect } from 'react';
import { Scissors } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { VisitSection } from './components/VisitSection';
import { EnquirySection } from './components/EnquirySection';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';
import { AdminModal } from './components/AdminModal';
import { fetchRemoteCloudflareConfig, getCloudflareConfig } from './services/cloudflareService';
import { setStoredPasswordHash } from './utils/security';
import { saveMultipleCustomImages } from './services/imageManager';
import { syncFromServer } from './services/apiSync';

// Caps how long we wait for a sync call before showing the site anyway.
const SYNC_TIMEOUT_MS = 4000;

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T | null> {
  return Promise.race([
    promise,
    new Promise<null>((resolve) => setTimeout(() => resolve(null), ms)),
  ]);
}

export default function App() {
  const [adminOpen, setAdminOpen] = useState(false);
  const [enquiryService, setEnquiryService] = useState<string | undefined>(undefined);

  // Hold the first paint until the cross-device sync finishes (or times out),
  // so custom admin photos don't flash after the default ones.
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      await withTimeout(syncFromServer(), SYNC_TIMEOUT_MS);

      const config = getCloudflareConfig();
      if (config.workerUrl) {
        const res = await withTimeout(fetchRemoteCloudflareConfig(), SYNC_TIMEOUT_MS);
        if (res && res.success) {
          if (res.passwordHash) setStoredPasswordHash(res.passwordHash);
          if (res.images && Object.keys(res.images).length > 0) {
            saveMultipleCustomImages(res.images);
          }
        }
      }

      if (!cancelled) setIsInitializing(false);
    };

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleEnquire = (serviceName: string) => {
    setEnquiryService(serviceName);
    const el = document.getElementById('enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (isInitializing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#9B2C5A] text-white flex items-center justify-center animate-pulse">
            <Scissors className="w-5 h-5" />
          </div>
          <span className="font-serif text-lg text-[#5E4F5A]">S.P. Garment</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#1F1720] page-enter">
      <Header />
      <main>
        <Hero />
        <ServicesSection onEnquire={handleEnquire} />
        <GallerySection />
        <VisitSection />
        <EnquirySection initialService={enquiryService} />
      </main>
      <Footer onOpenAdmin={() => setAdminOpen(true)} />
      <MobileBottomBar />
      <AdminModal isOpen={adminOpen} onClose={() => setAdminOpen(false)} />
    </div>
  );
}
