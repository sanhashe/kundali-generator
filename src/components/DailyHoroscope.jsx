
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { ArrowLeft, Sun, Moon, Star, Heart, Briefcase, DollarSign, Activity, Share2 } from 'lucide-react';

const DailyHoroscope = ({ onBack }) => {
  const [selectedSign, setSelectedSign] = useState('');
  const [horoscope, setHoroscope] = useState(null);
  const { toast } = useToast();

  const zodiacSigns = [
    { name: 'Aries', symbol: '♈', dates: 'Mar 21 - Apr 19', element: 'Fire', color: 'text-red-400' },
    { name: 'Taurus', symbol: '♉', dates: 'Apr 20 - May 20', element: 'Earth', color: 'text-green-400' },
    { name: 'Gemini', symbol: '♊', dates: 'May 21 - Jun 20', element: 'Air', color: 'text-yellow-400' },
    { name: 'Cancer', symbol: '♋', dates: 'Jun 21 - Jul 22', element: 'Water', color: 'text-blue-400' },
    { name: 'Leo', symbol: '♌', dates: 'Jul 23 - Aug 22', element: 'Fire', color: 'text-orange-400' },
    { name: 'Virgo', symbol: '♍', dates: 'Aug 23 - Sep 22', element: 'Earth', color: 'text-green-500' },
    { name: 'Libra', symbol: '♎', dates: 'Sep 23 - Oct 22', element: 'Air', color: 'text-pink-400' },
    { name: 'Scorpio', symbol: '♏', dates: 'Oct 23 - Nov 21', element: 'Water', color: 'text-red-500' },
    { name: 'Sagittarius', symbol: '♐', dates: 'Nov 22 - Dec 21', element: 'Fire', color: 'text-purple-400' },
    { name: 'Capricorn', symbol: '♑', dates: 'Dec 22 - Jan 19', element: 'Earth', color: 'text-gray-400' },
    { name: 'Aquarius', symbol: '♒', dates: 'Jan 20 - Feb 18', element: 'Air', color: 'text-cyan-400' },
    { name: 'Pisces', symbol: '♓', dates: 'Feb 19 - Mar 20', element: 'Water', color: 'text-indigo-400' }
  ];

  const generateHoroscope = (sign) => {
    const predictions = {
      love: [
        "Venus brings romantic opportunities your way today.",
        "A meaningful conversation could deepen your relationship.",
        "Single? Keep your heart open to unexpected connections.",
        "Past relationships may resurface for closure.",
        "Your charm is irresistible today - use it wisely!"
      ],
      career: [
        "Jupiter's influence brings career advancement opportunities.",
        "A collaborative project shows promising results.",
        "Your leadership skills are recognized by superiors.",
        "Financial negotiations favor your position today.",
        "Creative solutions to work problems emerge naturally."
      ],
      health: [
        "Mars energizes your physical vitality and stamina.",
        "Mental clarity improves with meditation or quiet time.",
        "Pay attention to your body's signals for rest.",
        "Outdoor activities boost your energy levels significantly.",
        "Stress management techniques prove especially effective."
      ],
      finance: [
        "Mercury supports smart financial decisions today.",
        "An unexpected source of income may surprise you.",
        "Investment opportunities require careful consideration.",
        "Avoid impulsive purchases - patience pays off.",
        "Financial partnerships show positive developments."
      ]
    };

    const luckyNumbers = Array.from({length: 3}, () => Math.floor(Math.random() * 99) + 1);
    const luckyColors = ['Golden Yellow', 'Deep Red', 'Royal Blue', 'Emerald Green', 'Purple', 'Silver'];
    const luckyColor = luckyColors[Math.floor(Math.random() * luckyColors.length)];

    return {
      sign: sign.name,
      symbol: sign.symbol,
      date: new Date().toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }),
      overview: `The cosmic energies align favorably for ${sign.name} today. ${sign.element} signs experience heightened intuition and clarity.`,
      love: predictions.love[Math.floor(Math.random() * predictions.love.length)],
      career: predictions.career[Math.floor(Math.random() * predictions.career.length)],
      health: predictions.health[Math.floor(Math.random() * predictions.health.length)],
      finance: predictions.finance[Math.floor(Math.random() * predictions.finance.length)],
      luckyNumbers,
      luckyColor,
      rating: Math.floor(Math.random() * 3) + 3 // 3-5 stars
    };
  };

  const handleSignSelect = (sign) => {
    setSelectedSign(sign.name);
    setHoroscope(generateHoroscope(sign));
  };

  const handleShare = () => {
    toast({
      title: "🚧 Share Feature Coming Soon!",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const renderStars = (rating) => {
    return Array.from({length: 5}, (_, i) => (
      <Star 
        key={i} 
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-600'}`} 
      />
    ));
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex items-center mb-8">
          <Button 
            onClick={onBack}
            variant="ghost" 
            className="text-yellow-400 hover:text-yellow-300"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </Button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          {/* Header */}
          <div className="text-center cosmic-card p-8 rounded-xl">
            <Sun className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
            <h1 className="text-4xl font-bold playfair mb-4 text-yellow-400">Daily Horoscope</h1>
            <p className="text-xl text-gray-300">Discover what the stars have in store for you today</p>
            <div className="mt-4 text-sm text-gray-400">
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
          </div>

          {!horoscope ? (
            /* Zodiac Sign Selection */
            <div className="cosmic-card p-8 rounded-xl">
              <h2 className="text-2xl font-bold mb-8 text-center">Choose Your Zodiac Sign</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {zodiacSigns.map((sign, index) => (
                  <motion.button
                    key={sign.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    onClick={() => handleSignSelect(sign)}
                    className="p-6 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 hover:border-yellow-400/50 transition-all group"
                  >
                    <div className={`text-4xl mb-2 ${sign.color} group-hover:scale-110 transition-transform`}>
                      {sign.symbol}
                    </div>
                    <div className="font-bold text-lg mb-1">{sign.name}</div>
                    <div className="text-xs text-gray-400 mb-2">{sign.dates}</div>
                    <div className="text-xs text-gray-500">{sign.element}</div>
                  </motion.button>
                ))}
              </div>
            </div>
          ) : (
            /* Horoscope Display */
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              {/* Horoscope Header */}
              <div className="cosmic-card p-8 rounded-xl text-center">
                <div className="flex items-center justify-center space-x-4 mb-6">
                  <div className="text-6xl">{horoscope.symbol}</div>
                  <div>
                    <h2 className="text-4xl font-bold playfair text-yellow-400">{horoscope.sign}</h2>
                    <div className="text-gray-300">{horoscope.date}</div>
                  </div>
                </div>
                
                <div className="flex justify-center space-x-1 mb-4">
                  {renderStars(horoscope.rating)}
                </div>
                
                <p className="text-lg text-gray-300 max-w-2xl mx-auto">{horoscope.overview}</p>
                
                <div className="flex justify-center mt-6">
                  <Button onClick={handleShare} variant="outline" className="border-yellow-400 text-yellow-400">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share Horoscope
                  </Button>
                </div>
              </div>

              {/* Detailed Predictions */}
              <div className="grid md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="cosmic-card p-6 rounded-xl"
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <Heart className="w-8 h-8 text-pink-400" />
                    <h3 className="text-xl font-bold">Love & Relationships</h3>
                  </div>
                  <p className="text-gray-300">{horoscope.love}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="cosmic-card p-6 rounded-xl"
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <Briefcase className="w-8 h-8 text-blue-400" />
                    <h3 className="text-xl font-bold">Career & Work</h3>
                  </div>
                  <p className="text-gray-300">{horoscope.career}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="cosmic-card p-6 rounded-xl"
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <Activity className="w-8 h-8 text-green-400" />
                    <h3 className="text-xl font-bold">Health & Wellness</h3>
                  </div>
                  <p className="text-gray-300">{horoscope.health}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="cosmic-card p-6 rounded-xl"
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <DollarSign className="w-8 h-8 text-yellow-400" />
                    <h3 className="text-xl font-bold">Money & Finance</h3>
                  </div>
                  <p className="text-gray-300">{horoscope.finance}</p>
                </motion.div>
              </div>

              {/* Lucky Elements */}
              <div className="cosmic-card p-8 rounded-xl">
                <h2 className="text-2xl font-bold mb-6 text-center">🍀 Today's Lucky Elements</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="text-center">
                    <h3 className="text-xl font-bold mb-4 text-yellow-400">Lucky Numbers</h3>
                    <div className="flex justify-center space-x-4">
                      {horoscope.luckyNumbers.map((number, index) => (
                        <div 
                          key={index}
                          className="w-16 h-16 bg-yellow-400 text-black rounded-full flex items-center justify-center text-xl font-bold"
                        >
                          {number}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-bold mb-4 text-yellow-400">Lucky Color</h3>
                    <div className="inline-block px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-white font-semibold">
                      {horoscope.luckyColor}
                    </div>
                  </div>
                </div>
              </div>

              {/* Moon Phase & Planetary Info */}
              <div className="cosmic-card p-8 rounded-xl bg-gradient-to-r from-blue-900/20 to-purple-900/20">
                <h2 className="text-2xl font-bold mb-6 text-center">🌙 Cosmic Influences</h2>
                <div className="grid md:grid-cols-3 gap-6 text-center">
                  <div>
                    <Moon className="w-12 h-12 text-blue-300 mx-auto mb-3" />
                    <h3 className="font-bold mb-2">Moon Phase</h3>
                    <p className="text-sm text-gray-300">Waxing Crescent - Growth & Manifestation</p>
                  </div>
                  <div>
                    <Sun className="w-12 h-12 text-orange-400 mx-auto mb-3" />
                    <h3 className="font-bold mb-2">Planetary Ruler</h3>
                    <p className="text-sm text-gray-300">Mercury in 7th house - Communication focus</p>
                  </div>
                  <div>
                    <Star className="w-12 h-12 text-yellow-400 mx-auto mb-3" />
                    <h3 className="font-bold mb-2">Transit Alert</h3>
                    <p className="text-sm text-gray-300">Jupiter trine Venus - Positive energy flow</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={() => setHoroscope(null)}
                  variant="outline" 
                  className="border-yellow-400 text-yellow-400 px-8 py-3"
                >
                  Choose Different Sign
                </Button>
                <Button 
                  onClick={() => toast({
                    title: "🚧 Weekly Horoscope Coming Soon!",
                    description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
                  })}
                  className="divine-gradient px-8 py-3"
                >
                  Get Weekly Horoscope
                </Button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default DailyHoroscope;
