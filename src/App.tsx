import { useCallback, useState } from 'react';
import { Header } from './components/Header';
import { CinematicHero } from './components/CinematicHero';
import { EditorialShowcase } from './components/EditorialShowcase';
import { BrandPillars } from './components/BrandPillars';
import { AboutStore } from './components/AboutStore';
import { Footer } from './components/Footer';

export default function App() {
  const [isPastHero, setIsPastHero] = useState(false);

  const handleHeroPastChange = useCallback((isPast: boolean) => {
    setIsPastHero(isPast);
  }, []);

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F5F7]">
      <Header isPastHero={isPastHero} />
      <main>
        <CinematicHero onHeroPastChange={handleHeroPastChange} />
        <EditorialShowcase />
        <BrandPillars />
        <AboutStore />
      </main>
      <Footer />
    </div>
  );
}
