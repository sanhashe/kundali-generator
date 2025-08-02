
import React from 'react';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import HomePage from '@/components/HomePage';
import { StarField } from '@/components/StarField';

function App() {
  return (
    <>
      <Helmet>
        <title>AstroFreeKundli.com - Free Kundli & Cosmic-Powered Vedic Predictions</title>
        <meta name="description" content="AstroFreeKundli.com delivers accurate Vedic predictions using Cosmic insights. Get your free Kundli, marriage compatibility, numerology insights, and Cosmic-powered astrology reports." />
        <meta name="keywords" content="kundli, free kundli, astrology, vedic astrology, astrofreekundli, horoscope, marriage compatibility, numerology, birth chart, predictions, cosmic insights" />
        <meta property="og:title" content="AstroFreeKundli.com - Free Kundli & Cosmic-Powered Vedic Predictions" />
        <meta property="og:description" content="Discover your destiny with personalized Vedic astrology reports, free Kundli generation, and Cosmic-powered predictions from AstroFreeKundli.com." />
        <meta property="og:type" content="website" />
      </Helmet>
      
      <div className="min-h-screen relative">
        <StarField />
        <HomePage />
        <Toaster />
      </div>
    </>
  );
}

export default App;
