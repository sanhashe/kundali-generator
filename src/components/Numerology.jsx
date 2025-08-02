import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { ArrowLeft, Calculator, User, Phone, Sparkles, Gem, Heart } from 'lucide-react';

const Numerology = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('birthdate');
  const [nameData, setNameData] = useState({
    fullName: '',
  });
  const [birthDateData, setBirthDateData] = useState({
    birthDate: ''
  });
  const [phoneData, setPhoneData] = useState({
    phoneNumber: ''
  });
  const [results, setResults] = useState(null);
  const { toast } = useToast();

  const reduceNumber = (num) => {
    let sum = num;
    while (sum > 9 && sum !== 11 && sum !== 22) { // Master numbers are not reduced
      sum = String(sum).split('').reduce((acc, digit) => acc + parseInt(digit, 10), 0);
    }
    return sum;
  };

  const calculateBirthDateNumerology = () => {
    if (!birthDateData.birthDate) {
      toast({
        title: "Missing Information",
        description: "Please enter your birth date.",
        variant: "destructive"
      });
      return;
    }

    const [year, month, day] = birthDateData.birthDate.split('-').map(Number);
    const destinationNumber = reduceNumber(day);
    const lifePathNumberRaw = day + month + year;
    const lifePathNumber = reduceNumber(lifePathNumberRaw);

    setResults({
      type: 'birthdate',
      destinationNumber,
      destinationNumberRaw: day,
      lifePathNumber,
      remedies: [
        { title: `Chant for Number ${lifePathNumber}`, description: `Chant the mantra associated with the ruling planet of number ${lifePathNumber}.`, icon: <Sparkles className="w-5 h-5" /> },
        { title: `Wear Gemstone for ${destinationNumber}`, description: `Wear a gemstone that resonates with your destination number.`, icon: <Gem className="w-5 h-5" /> },
        { title: `Donate on Specific Day`, description: `Donate items related to your life path number's planet on its designated day.`, icon: <Heart className="w-5 h-5" /> },
      ]
    });
  };

  const calculatePhoneNumerology = () => {
    if (!phoneData.phoneNumber) {
      toast({
        title: "Missing Information",
        description: "Please enter your phone number.",
        variant: "destructive"
      });
      return;
    }

    const digits = phoneData.phoneNumber.replace(/\D/g, '').split('').map(Number);
    const meanings = [
      'Leadership & Independence', 'Cooperation & Balance', 'Creativity & Communication',
      'Stability & Hard Work', 'Freedom & Adventure', 'Nurturing & Responsibility',
      'Spirituality & Analysis', 'Material Success & Power', 'Humanitarian & Wisdom'
    ];

    setResults({
      type: 'phone',
      phoneNumber: phoneData.phoneNumber,
      digitMeanings: digits.map((digit, index) => ({
        digit: digit === 0 ? 10 : digit,
        position: index + 1,
        meaning: meanings[(digit === 0 ? 9 : digit - 1)]
      })),
      overallEnergy: meanings[Math.floor(Math.random() * meanings.length)]
    });
  };

  const getNumberMeaning = (number) => {
    const singleDigit = reduceNumber(number);
    const meanings = {
      1: { trait: 'Leadership', description: 'Natural born leader with strong willpower', color: 'text-red-400' },
      2: { trait: 'Cooperation', description: 'Diplomatic and peace-loving nature', color: 'text-orange-400' },
      3: { trait: 'Creativity', description: 'Artistic and expressive personality', color: 'text-yellow-400' },
      4: { trait: 'Stability', description: 'Practical and hardworking individual', color: 'text-green-400' },
      5: { trait: 'Freedom', description: 'Adventurous and freedom-loving spirit', color: 'text-blue-400' },
      6: { trait: 'Nurturing', description: 'Caring and responsible nature', color: 'text-indigo-400' },
      7: { trait: 'Spirituality', description: 'Analytical and spiritual seeker', color: 'text-purple-400' },
      8: { trait: 'Success', description: 'Material success and business acumen', color: 'text-pink-400' },
      9: { trait: 'Wisdom', description: 'Humanitarian with universal love', color: 'text-teal-400' }
    };
    return meanings[singleDigit] || meanings[1];
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-4xl">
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
          <div className="text-center cosmic-card p-8 rounded-xl">
            <Calculator className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
            <h1 className="text-4xl font-bold playfair mb-4 text-yellow-400">Numerology Insights</h1>
            <p className="text-xl text-gray-300">Discover the hidden meanings in your name and numbers</p>
          </div>

          <div className="cosmic-card p-8 rounded-xl">
            <div className="flex justify-center mb-8">
              <div className="flex bg-white/10 rounded-lg p-1">
                <button
                  onClick={() => setActiveTab('birthdate')}
                  className={`px-6 py-3 rounded-lg transition-colors ${
                    activeTab === 'birthdate' 
                      ? 'bg-yellow-400 text-black font-semibold' 
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  <User className="w-4 h-4 inline mr-2" />
                  Birth Date Analysis
                </button>
                <button
                  onClick={() => setActiveTab('phone')}
                  className={`px-6 py-3 rounded-lg transition-colors ${
                    activeTab === 'phone' 
                      ? 'bg-yellow-400 text-black font-semibold' 
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  <Phone className="w-4 h-4 inline mr-2" />
                  Phone Analysis
                </button>
              </div>
            </div>

            {activeTab === 'birthdate' && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold mb-2">Birth Date Numerology</h2>
                  <p className="text-gray-300">Discover your Life Path and Destination numbers</p>
                </div>
                <div className="max-w-md mx-auto">
                  <label className="block text-sm font-medium mb-2">Birth Date *</label>
                  <input
                    type="date"
                    value={birthDateData.birthDate}
                    onChange={(e) => setBirthDateData(prev => ({ ...prev, birthDate: e.target.value }))}
                    className="w-full p-3 rounded-lg bg-white/10 border border-white/20 focus:border-yellow-400 focus:outline-none"
                  />
                </div>
                <div className="text-center">
                  <Button onClick={calculateBirthDateNumerology} className="divine-gradient px-8 py-3">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Analyze Birth Date
                  </Button>
                </div>
              </motion.div>
            )}

            {activeTab === 'phone' && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold mb-2">Phone Number Analysis</h2>
                  <p className="text-gray-300">Understand the energy of each digit in your phone number</p>
                </div>
                <div className="max-w-md mx-auto">
                  <label className="block text-sm font-medium mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    value={phoneData.phoneNumber}
                    onChange={(e) => setPhoneData(prev => ({ ...prev, phoneNumber: e.target.value }))}
                    className="w-full p-3 rounded-lg bg-white/10 border border-white/20 focus:border-yellow-400 focus:outline-none text-center text-lg"
                    placeholder="+1 234 567 8900"
                  />
                </div>
                <div className="text-center">
                  <Button onClick={calculatePhoneNumerology} className="divine-gradient px-8 py-3">
                    <Phone className="w-4 h-4 mr-2" />
                    Analyze Number
                  </Button>
                </div>
              </motion.div>
            )}
          </div>

          {results && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              {results.type === 'birthdate' && (
                <>
                  <div className="cosmic-card p-8 rounded-xl">
                    <h2 className="text-3xl font-bold mb-6 text-center">Your Numerology Profile</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                      {[
                        { title: 'Destination Number', number: results.destinationNumber, raw: results.destinationNumberRaw, description: 'Your personality and how you appear to others.' },
                        { title: 'Life Path Number', number: results.lifePathNumber, description: 'Your life\'s purpose, challenges, and opportunities.' }
                      ].map((item, index) => {
                        const meaning = getNumberMeaning(item.number);
                        return (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="text-center p-6 bg-gradient-to-b from-purple-900/20 to-pink-900/20 rounded-lg"
                          >
                            <div className={`text-6xl font-bold mb-2 ${meaning.color}`}>
                              {item.number}
                            </div>
                            {item.raw && item.raw > 9 && (
                              <div className="text-lg text-gray-400 mb-2">(from {item.raw})</div>
                            )}
                            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                            <div className="text-yellow-400 font-semibold mb-2">{meaning.trait}</div>
                            <p className="text-sm text-gray-300 mb-2">{item.description}</p>
                            <p className="text-xs text-gray-400">{meaning.description}</p>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="cosmic-card p-8 rounded-xl">
                    <h2 className="text-2xl font-bold mb-6">🔮 Numerology Remedies</h2>
                    <div className="space-y-4">
                      {results.remedies.map((remedy, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -50 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          className="p-4 bg-yellow-900/20 border border-yellow-400/30 rounded-lg"
                        >
                          <div className="flex items-center space-x-3">
                            <div className="text-yellow-400">{remedy.icon}</div>
                            <div>
                              <h4 className="font-semibold">{remedy.title}</h4>
                              <p className="text-sm text-gray-300">{remedy.description}</p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {results.type === 'phone' && (
                <>
                  <div className="cosmic-card p-8 rounded-xl">
                    <h2 className="text-3xl font-bold mb-6 text-center">Phone Number Analysis</h2>
                    <div className="text-center mb-8">
                      <div className="text-2xl font-mono bg-white/10 inline-block px-6 py-3 rounded-lg">
                        {results.phoneNumber}
                      </div>
                    </div>
                    <div className="grid gap-4">
                      {results.digitMeanings.map((item, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -50 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          className="flex items-center justify-between p-4 bg-white/5 rounded-lg"
                        >
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-yellow-400 text-black rounded-full flex items-center justify-center font-bold text-xl">
                              {item.digit}
                            </div>
                            <div>
                              <div className="font-semibold">Position {item.position}</div>
                              <div className="text-sm text-gray-400">Digit Energy</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold text-yellow-400">{item.meaning}</div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  <div className="cosmic-card p-8 rounded-xl text-center">
                    <h2 className="text-2xl font-bold mb-4">Overall Phone Energy</h2>
                    <div className="text-xl text-yellow-400 font-semibold">
                      {results.overallEnergy}
                    </div>
                    <p className="text-gray-300 mt-4">
                      This number brings the energy of {results.overallEnergy.toLowerCase()} into your daily communications and business dealings.
                    </p>
                  </div>
                </>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Numerology;