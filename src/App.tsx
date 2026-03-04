/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { useLanguage } from './hooks/useLanguage';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedArtist } from './components/FeaturedArtist';
import { Releases } from './components/Releases';
import { LatestRelease } from './components/LatestRelease';
import { Services } from './components/Services';
import { Studio } from './components/Studio';
import { Stats } from './components/Stats';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const { lang, t, toggleLang } = useLanguage();
  const [loading, setLoading] = useState(true);

  return (
    <div className="min-h-screen bg-bg text-text-primary selection:bg-accent selection:text-bg">
      {loading ? (
        <LoadingScreen words={t.loading} onComplete={() => setLoading(false)} />
      ) : (
        <>
          <Navbar t={t} lang={lang} toggleLang={toggleLang} />
          <main>
            <Hero t={t} />
            <FeaturedArtist t={t} />
            <Releases t={t} />
            <LatestRelease t={t} />
            <Services t={t} />
            <Studio t={t} />
            <Stats t={t} />
            <Contact t={t} />
          </main>
          <Footer t={t} />
        </>
      )}
    </div>
  );
}
