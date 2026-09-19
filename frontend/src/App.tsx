import { useEffect, useState } from 'react';

import Navbar from '@/components/Navbar';

import Hero from '@/components/Hero';

import Stats from '@/components/Stats';

import WhatIsSkillSwap from '@/components/WhatIsSkillSwap';

import HowItWorks from '@/components/HowItWorks';

import ExploreSkills from '@/components/ExploreSkills';

import SwapRequests from '@/components/SwapRequests';

import SkillExchange from '@/components/SkillExchange';

import WhySkillSwap from '@/components/WhySkillSwap';

import StudentProfile from '@/components/StudentProfile';

import Community from '@/components/Community';

import FinalCTA from '@/components/FinalCTA';

import Footer from '@/components/Footer';

import { useScrollReveal } from '@/hooks/useScrollReveal';

function App() {

  const ref = useScrollReveal<HTMLDivElement>();

  // Always start with the public landing page when the website is opened.
  const [studentId, setStudentId] = useState<string | null>(null);

  useEffect(() => {

    const handleUserChange = () => {

      setStudentId(localStorage.getItem('skillswapStudentId'));

    };

    window.addEventListener('skillswap-user-changed', handleUserChange);

    return () => {

      window.removeEventListener(

        'skillswap-user-changed',

        handleUserChange

      );

    };

  }, []);

  const isLoggedIn = !!studentId;

  return (

    <div ref={ref} className="min-h-screen bg-white">

      <Navbar />

      {isLoggedIn ? (

        <main className="pt-20">

          <StudentProfile />

          <ExploreSkills isLoggedIn={isLoggedIn} />

          <SwapRequests />

        </main>

      ) : (

        <main>

          <Hero />

          <Stats />

          <WhatIsSkillSwap />

          <HowItWorks />

          <ExploreSkills isLoggedIn={isLoggedIn} />

          <SkillExchange />

          <WhySkillSwap />

          <Community />

          <FinalCTA />

        </main>

      )}

      <Footer />

    </div>

  );

}

export default App;
