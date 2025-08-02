import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { 
  Star, 
  Heart, 
  Calculator, 
  Gem, 
  Users, 
  FileText, 
  Phone,
  Sparkles
} from 'lucide-react';
import KundliGenerator from '@/components/KundliGenerator';
import KundaliMatching from '@/components/KundaliMatching';
import Numerology from '@/components/Numerology';
import DailyHoroscope from '@/components/DailyHoroscope';

const HomePage = () => {
  const [activeSection, setActiveSection] = useState('home');
  const { toast } = useToast();

  const handleFeatureClick = (feature) => {
    if (feature === 'kundli') {
      setActiveSection('kundli');
    } else if (feature === 'matching') {
      setActiveSection('matching');
    } else if (feature === 'numerology') {
      setActiveSection('numerology');
    } else if (feature === 'horoscope') {
      setActiveSection('horoscope');
    } else {
      toast({
        title: "🚧 Feature Coming Soon!",
        description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
      });
    }
  };

  if (activeSection === 'kundli') {
    return <KundliGenerator onBack={() => setActiveSection('home')} />;
  }

  if (activeSection === 'matching') {
    return <KundaliMatching onBack={() => setActiveSection('home')} />;
  }

  if (activeSection === 'numerology') {
    return <Numerology onBack={() => setActiveSection('home')} />;
  }

  if (activeSection === 'horoscope') {
    return <DailyHoroscope onBack={() => setActiveSection('home')} />;
  }

  return (
    <div className="min-h-screen">
      {/* AdSense Top Banner */}
      <div className="ad-banner">
        <span>Advertisement Space - 728x90</span>
      </div>

      {/* Navigation */}
      <nav className="bg-black/20 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Star className="w-8 h-8 text-yellow-400" />
              <span className="text-2xl font-bold playfair text-yellow-400">AstroFreeKundli</span>
            </div>
            <div className="hidden md:flex space-x-6">
              <button className="hover:text-yellow-400 transition-colors">Home</button>
              <button onClick={() => handleFeatureClick('kundli')} className="hover:text-yellow-400 transition-colors">Kundli</button>
              <button onClick={() => handleFeatureClick('matching')} className="hover:text-yellow-400 transition-colors">Matching</button>
              <button onClick={() => handleFeatureClick('numerology')} className="hover:text-yellow-400 transition-colors">Numerology</button>
              <button onClick={() => handleFeatureClick('horoscope')} className="hover:text-yellow-400 transition-colors">Horoscope</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 temple-silhouette">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <img  className="w-32 h-32 mx-auto mb-8" alt="Lord Ganesha, remover of obstacles" src="https://images.unsplash.com/photo-1694880863360-c31b60e7d2af" />
            
            <h1 className="text-5xl md:text-7xl font-bold playfair mb-6 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 bg-clip-text text-transparent">
              Free Kundli & Accurate Predictions Powered by Cosmic Insights
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 text-gray-300">
              Discover your destiny with personalized Vedic astrology reports
            </p>
            
            <div className="flex flex-col lg:flex-row gap-4 justify-center">
              <Button 
                onClick={() => handleFeatureClick('kundli')}
                className="divine-gradient text-white px-8 py-4 text-lg font-semibold rounded-full hover:scale-105 transition-transform"
              >
                🔮 Generate Free Kundli
              </Button>
              <Button 
                onClick={() => handleFeatureClick('matching')}
                variant="outline" 
                className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black px-8 py-4 text-lg font-semibold rounded-full"
              >
                ❤️ Match Kundali Now
              </Button>
               <Button 
                onClick={() => handleFeatureClick('numerology')}
                className="divine-gradient text-white px-8 py-4 text-lg font-semibold rounded-full hover:scale-105 transition-transform"
              >
                🔢 Numerology Insights
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-black/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold playfair mb-4">Why Choose AstroFreeKundli?</h2>
            <p className="text-xl text-gray-300">Experience the power of ancient wisdom with modern Cosmic technology</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Star className="w-12 h-12 text-yellow-400" />,
                title: "Birth Chart Analysis",
                description: "Detailed SVG planetary positions and cosmic insights",
                action: () => handleFeatureClick('kundli')
              },
              {
                icon: <Heart className="w-12 h-12 text-pink-400" />,
                title: "Marriage Compatibility",
                description: "36 Gunas system with Cosmic-powered relationship insights",
                action: () => handleFeatureClick('matching')
              },
              {
                icon: <Calculator className="w-12 h-12 text-blue-400" />,
                title: "Numerology Insights",
                description: "Name & mobile number analysis with corrections",
                action: () => handleFeatureClick('numerology')
              },
              {
                icon: <Gem className="w-12 h-12 text-purple-400" />,
                title: "Planetary Remedies",
                description: "Gemstones, mantras & donations for weak planets",
                action: () => handleFeatureClick('remedies')
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="cosmic-card p-6 rounded-xl text-center hover:scale-105 transition-transform cursor-pointer"
                onClick={feature.action}
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-gradient-to-r from-red-900/20 to-orange-900/20">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-8 text-center">
            <div className="flex items-center space-x-2">
              <Users className="w-8 h-8 text-yellow-400" />
              <div>
                <div className="text-2xl font-bold">10,000+</div>
                <div className="text-sm text-gray-300">Kundlis Generated</div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <FileText className="w-8 h-8 text-yellow-400" />
              <div>
                <div className="text-2xl font-bold">Pandit-Verified</div>
                <div className="text-sm text-gray-300">Reports</div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Sparkles className="w-8 h-8 text-yellow-400" />
              <div>
                <div className="text-2xl font-bold">Cosmic-Powered</div>
                <div className="text-sm text-gray-300">Predictions</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <img  className="w-24 h-24 mx-auto mb-6" alt="Goddess Lakshmi of wealth and prosperity" src="https://images.unsplash.com/photo-1663218421400-92a20f32c641" />
            <h2 className="text-4xl font-bold playfair mb-4">Our Services</h2>
            <p className="text-xl text-gray-300">Unlock deeper insights with our special offerings</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="cosmic-card p-8 rounded-xl"
            >
              <FileText className="w-12 h-12 text-yellow-400 mb-4" />
              <h3 className="text-2xl font-semibold mb-4">Detailed PDF Report</h3>
              <p className="text-gray-300 mb-6">Complete astrological analysis with remedies and predictions, available for free.</p>
              <Button 
                onClick={() => handleFeatureClick('kundli')}
                className="divine-gradient w-full py-3 rounded-full"
              >
                Generate Your Report
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="cosmic-card p-8 rounded-xl"
            >
              <Phone className="w-12 h-12 text-yellow-400 mb-4" />
              <h3 className="text-2xl font-semibold mb-4">Talk to Astrologer</h3>
              <p className="text-gray-300 mb-6">Personal consultation with certified Vedic astrologers.</p>
              <Button 
                onClick={() => handleFeatureClick('consultation')}
                className="divine-gradient w-full py-3 rounded-full"
              >
                Schedule Consultation
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/40 py-12 border-t border-white/10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Star className="w-8 h-8 text-yellow-400" />
                <span className="text-2xl font-bold playfair text-yellow-400">AstroFreeKundli</span>
              </div>
              <p className="text-gray-300">Your trusted partner in Vedic astrology and spiritual guidance.</p>
            </div>
            <div>
              <span className="text-lg font-semibold mb-4 block">Services</span>
              <ul className="space-y-2 text-gray-300">
                <li><button onClick={() => handleFeatureClick('kundli')} className="hover:text-yellow-400">Free Kundli</button></li>
                <li><button onClick={() => handleFeatureClick('matching')} className="hover:text-yellow-400">Kundali Matching</button></li>
                <li><button onClick={() => handleFeatureClick('numerology')} className="hover:text-yellow-400">Numerology</button></li>
                <li><button onClick={() => handleFeatureClick('horoscope')} className="hover:text-yellow-400">Daily Horoscope</button></li>
              </ul>
            </div>
            <div>
              <span className="text-lg font-semibold mb-4 block">More</span>
              <ul className="space-y-2 text-gray-300">
                <li><button onClick={() => handleFeatureClick('consultation')} className="hover:text-yellow-400">Astrologer Consultation</button></li>
                <li><button onClick={() => handleFeatureClick('remedies')} className="hover:text-yellow-400">Remedies</button></li>
              </ul>
            </div>
            <div>
              <span className="text-lg font-semibold mb-4 block">Contact</span>
              <p className="text-gray-300">Email: aveenaaavtr@gmail.com</p>
              <p className="text-gray-300 mt-2">Experience divine guidance through ancient wisdom</p>
            </div>
          </div>
          
          {/* Footer Ad */}
          <div className="ad-banner mt-8 rounded-lg">
            <span>Advertisement Space - 728x90</span>
          </div>
          
          <div className="border-t border-white/10 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 AstroFreeKundli.com. All rights reserved. Powered by Cosmic Insights & Ancient Wisdom.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;