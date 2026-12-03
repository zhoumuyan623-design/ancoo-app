/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BottomNav } from './components/BottomNav';
import { Header } from './components/Header';
import { Overlays } from './components/Overlays';
import { WelcomeSplash } from './components/WelcomeSplash';
import { AncooProvider, useAncoo } from './context/AncooContext';
import { HomePage } from './pages/HomePage';
import { MoodSpacePage } from './pages/MoodSpacePage';
import { MySpacePage } from './pages/MySpacePage';
import { OriginCraftPage } from './pages/OriginCraftPage';
import { OurStoryPage } from './pages/OurStoryPage';
import { ProductsPage } from './pages/ProductsPage';

const AppShell: React.FC = () => {
  const { route } = useAncoo();

  if (route === 'splash') {
    return (
      <>
        <WelcomeSplash />
        <Overlays />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header />
      <main className="flex-1 pt-16 pb-24 md:pb-12">
        {route === 'home' && <HomePage />}
        {route === 'products' && <ProductsPage />}
        {route === 'mood' && <MoodSpacePage />}
        {route === 'story' && <OurStoryPage />}
        {route === 'origin' && <OriginCraftPage />}
        {route === 'my' && <MySpacePage />}
      </main>
      <BottomNav />
      <Overlays />
    </div>
  );
};

export default function App() {
  return (
    <AncooProvider>
      <AppShell />
    </AncooProvider>
  );
}
