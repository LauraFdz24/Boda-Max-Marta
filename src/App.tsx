/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DetailsSection } from './components/DetailsSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { RsvpSection } from './components/RsvpSection';
import { ScheduleSection } from './components/ScheduleSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1E261C]">
      <Header />
      <main>
        <Hero />
        <ScheduleSection />
        <DetailsSection />
        <GallerySection />
        <RsvpSection />
      </main>
      <Footer />
    </div>
  );
}
