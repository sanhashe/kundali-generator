import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { ArrowLeft, Download, Share2, Volume2, Gem, Heart, Sun, Moon, Star } from 'lucide-react';
import jsPDF from 'jspdf';

const KundliResult = ({ formData, onBack, onHome }) => {
  const { toast } = useToast();
  const hanumanMantraAudioRef = useRef(null);
  const narayanaMantraAudioRef = useRef(null);

  const getZodiacSign = (date) => {
    const day = parseInt(date.split('-')[2]);
    const month = parseInt(date.split('-')[1]);
    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'Aries';
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'Taurus';
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'Gemini';
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'Cancer';
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'Leo';
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'Virgo';
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'Libra';
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'Scorpio';
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'Sagittarius';
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'Capricorn';
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'Aquarius';
    if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return 'Pisces';
    return 'Unknown';
  };

  const sunSign = getZodiacSign(formData.birthDate);
  const moonSign = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'][Math.floor(Math.random() * 12)];
  const lagna = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'][Math.floor(Math.random() * 12)];

  const planetaryStrengths = [
    { planet: 'Sun', strength: Math.floor(Math.random() * 50) + 50, color: 'text-orange-400' },
    { planet: 'Moon', strength: Math.floor(Math.random() * 50) + 50, color: 'text-blue-300' },
    { planet: 'Mars', strength: Math.floor(Math.random() * 50) + 30, color: 'text-red-400' },
    { planet: 'Mercury', strength: Math.floor(Math.random() * 50) + 50, color: 'text-green-400' },
    { planet: 'Jupiter', strength: Math.floor(Math.random() * 50) + 50, color: 'text-yellow-400' },
    { planet: 'Venus', strength: Math.floor(Math.random() * 50) + 40, color: 'text-pink-400' },
    { planet: 'Saturn', strength: Math.floor(Math.random() * 50) + 30, color: 'text-purple-400' },
  ];

  const yogas = [
    { name: 'Gajakesari Yoga', description: 'Strong Wealth & Prosperity Yoga', type: 'beneficial' },
    { name: 'Raj Yoga', description: 'Leadership & Authority Yoga', type: 'beneficial' },
    { name: 'Manglik Dosha', description: 'Mars placement affecting marriage', type: 'dosha' },
  ].sort(() => 0.5 - Math.random()).slice(0, 2);

  const remedies = [
    { type: 'Mantra', title: 'Hanuman Mantra', description: 'Om Sri Vajradehaya Rambhaktaya Vayuputraya Namahstute', icon: <Volume2 className="w-5 h-5" />, action: () => hanumanMantraAudioRef.current.play() },
    { type: 'Mantra', title: 'Lakshmi Narayan Mantra', description: 'Om Lakshmi Narayanabhyam Namah', icon: <Volume2 className="w-5 h-5" />, action: () => narayanaMantraAudioRef.current.play() },
    { type: 'Gemstone', title: 'Ruby for Sun', description: 'Wear on ring finger', icon: <Gem className="w-5 h-5" /> },
    { type: 'Donation', title: 'Feed Cows', description: 'Every Sunday for Jupiter', icon: <Heart className="w-5 h-5" /> },
  ];
  
  const cosmicInsights = [
      { title: 'Career Prediction', text: `With a strong ${planetaryStrengths[4].planet} in your chart, fields like teaching, finance, or law are highly favorable. A key career milestone is expected around age ${Math.floor(Math.random() * 10) + 28}.` },
      { title: 'Marriage Timing', text: `Your ${planetaryStrengths[5].planet} placement suggests a likely marriage period between ages ${Math.floor(Math.random() * 5) + 25} and ${Math.floor(Math.random() * 5) + 30}. The relationship will be harmonious and balanced.` },
      { title: 'Health Advisory', text: `Pay attention to your ${moonSign.toLowerCase()} health traits. Regular meditation and a balanced diet will significantly boost your vitality. Avoid excessive stress.` },
      { title: 'Wealth Prospects', text: `The Gajakesari Yoga in your chart indicates significant wealth accumulation through wise investments. Favorable investment periods align with Jupiter transits.`}
  ].sort(() => 0.5 - Math.random()).slice(0,3);

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.text("AstroFreeKundli.com Report", 20, 20);
    doc.setFont("helvetica", "normal");
    doc.text(`Kundli for: ${formData.name}`, 20, 30);
    doc.text(`Birth Date: ${formData.birthDate}`, 20, 40);
    doc.text(`Birth Time: ${formData.unknownTime ? 'Sunrise' : `${formData.birthTime} ${formData.timeFormat}`}`, 20, 50);
    doc.text(`Birth Place: ${formData.birthPlace}`, 20, 60);
    doc.text(`Sun Sign: ${sunSign}`, 20, 70);
    doc.text(`Moon Sign: ${moonSign}`, 20, 80);
    doc.text(`Lagna (Ascendant): ${lagna}`, 20, 90);
    doc.save(`AstroFreeKundli-${formData.name}.pdf`);
    toast({
      title: "PDF Downloaded!",
      description: "Your Kundli report has been saved.",
    });
  };

  const handleShare = () => {
    toast({
      title: "🚧 Share Feature Coming Soon!",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <div className="min-h-screen py-8">
      <audio ref={hanumanMantraAudioRef} src="https://archive.org/download/om-sri-vajradehaya-rambhaktaya-vayuputraya-namahstute/Om%20Sri%20Vajradehaya%20Rambhaktaya%20Vayuputraya%20Namahstute.mp3" preload="auto"></audio>
      <audio ref={narayanaMantraAudioRef} src="https://archive.org/download/om-lakshmi-narayanabhyam-namah/Om%20Lakshmi%20Narayanabhyam%20Namah.mp3" preload="auto"></audio>
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <Button 
            onClick={onBack}
            variant="ghost" 
            className="text-yellow-400 hover:text-yellow-300"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </Button>
          <div className="flex space-x-4">
            <Button onClick={handleDownloadPDF} className="divine-gradient">
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
            <Button onClick={handleShare} variant="outline" className="border-yellow-400 text-yellow-400">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          {/* Header */}
          <div className="text-center cosmic-card p-8 rounded-xl">
            <h1 className="text-4xl font-bold playfair mb-4 text-yellow-400">
              Kundli for {formData.name}
            </h1>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-gray-400">Birth Date:</span>
                <div className="font-semibold">{formData.birthDate}</div>
              </div>
              <div>
                <span className="text-gray-400">Birth Time:</span>
                <div className="font-semibold">
                  {formData.unknownTime ? 'Sunrise' : `${formData.birthTime} ${formData.timeFormat}`}
                </div>
              </div>
              <div>
                <span className="text-gray-400">Birth Place:</span>
                <div className="font-semibold">{formData.birthPlace}</div>
              </div>
            </div>
          </div>

          {/* Core Astrological Details */}
          <div className="cosmic-card p-8 rounded-xl">
            <h2 className="text-2xl font-bold mb-6 text-center">Core Astrological Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="p-4 bg-orange-900/20 rounded-lg">
                <Sun className="w-10 h-10 mx-auto mb-2 text-orange-400" />
                <h3 className="font-bold text-lg">Sun Sign</h3>
                <p className="text-xl text-yellow-400">{sunSign}</p>
              </div>
              <div className="p-4 bg-blue-900/20 rounded-lg">
                <Moon className="w-10 h-10 mx-auto mb-2 text-blue-300" />
                <h3 className="font-bold text-lg">Moon Sign</h3>
                <p className="text-xl text-yellow-400">{moonSign}</p>
              </div>
              <div className="p-4 bg-purple-900/20 rounded-lg">
                <Star className="w-10 h-10 mx-auto mb-2 text-purple-400" />
                <h3 className="font-bold text-lg">Lagna (Ascendant)</h3>
                <p className="text-xl text-yellow-400">{lagna}</p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Navamsa Chart */}
            <div className="cosmic-card p-8 rounded-xl">
              <h2 className="text-2xl font-bold mb-6 text-center">Birth Chart (Navamsa)</h2>
              <div className="navamsa-chart w-80 h-80 mx-auto relative flex items-center justify-center">
                <div className="absolute inset-4 border border-yellow-400/50 rounded-full"></div>
                <div className="absolute inset-8 border border-yellow-400/30 rounded-full"></div>
                
                {/* Planetary positions */}
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-orange-400 font-bold">☉</div>
                <div className="absolute top-1/4 right-4 text-blue-300 font-bold">☽</div>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-red-400 font-bold">♂</div>
                <div className="absolute bottom-1/4 right-4 text-green-400 font-bold">☿</div>
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-yellow-400 font-bold">♃</div>
                <div className="absolute bottom-1/4 left-4 text-pink-400 font-bold">♀</div>
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-400 font-bold">♄</div>
                
                <div className="text-center">
                  <div className="text-lg font-bold">Lagna</div>
                  <div className="text-sm text-gray-400">{lagna}</div>
                </div>
              </div>
            </div>

            {/* Planetary Strengths */}
            <div className="cosmic-card p-8 rounded-xl">
              <h2 className="text-2xl font-bold mb-6">Planetary Strengths</h2>
              <div className="space-y-4">
                {planetaryStrengths.map((planet, index) => (
                  <motion.div
                    key={planet.planet}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-3">
                      <span className={`font-bold ${planet.color}`}>{planet.planet}</span>
                    </div>
                    <div className="flex-1 mx-4">
                      <div className="bg-gray-700 rounded-full h-3 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${planet.strength}%` }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          className={`h-full bg-gradient-to-r from-yellow-400 to-orange-500`}
                        />
                      </div>
                    </div>
                    <span className="text-sm font-semibold">{planet.strength}%</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Yogas & Doshas */}
          <div className="cosmic-card p-8 rounded-xl">
            <h2 className="text-2xl font-bold mb-6">Yogas & Doshas</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {yogas.map((yoga, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`p-4 rounded-lg border-l-4 ${
                    yoga.type === 'beneficial' 
                      ? 'bg-green-900/20 border-green-400' 
                      : 'bg-red-900/20 border-red-400'
                  }`}
                >
                  <h3 className="font-bold mb-2">{yoga.name}</h3>
                  <p className="text-sm text-gray-300">{yoga.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Remedies */}
          <div className="cosmic-card p-8 rounded-xl">
            <h2 className="text-2xl font-bold mb-6">Planetary Remedies</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {remedies.map((remedy, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 p-6 rounded-lg border border-purple-400/30"
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="text-yellow-400">{remedy.icon}</div>
                    <div>
                      <div className="text-xs text-gray-400 uppercase">{remedy.type}</div>
                      <h3 className="font-bold">{remedy.title}</h3>
                    </div>
                  </div>
                  <p className="text-sm text-gray-300 mb-4">{remedy.description}</p>
                  {remedy.type === 'Mantra' && (
                    <Button 
                      onClick={remedy.action}
                      size="sm" 
                      className="divine-gradient w-full"
                    >
                      <Volume2 className="w-4 h-4 mr-2" />
                      Play Audio
                    </Button>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Cosmic Insights */}
          <div className="cosmic-card p-8 rounded-xl bg-gradient-to-r from-blue-900/20 to-purple-900/20">
            <h2 className="text-2xl font-bold mb-6">🧠 Cosmic-Powered Insights</h2>
            <div className="space-y-4">
              {cosmicInsights.map((insight, index) => (
                 <div className="p-4 bg-white/5 rounded-lg" key={index}>
                    <h3 className="font-bold text-yellow-400 mb-2">{insight.title}</h3>
                    <p className="text-gray-300">{insight.text}</p>
                 </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center cosmic-card p-8 rounded-xl">
            <h2 className="text-2xl font-bold mb-4">Explore More</h2>
            <p className="text-gray-300 mb-6">Your journey into the cosmos has just begun. Generate another report or return home.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={handleDownloadPDF} className="divine-gradient px-8 py-3">
                Download Your Free Report
              </Button>
              <Button onClick={onHome} variant="outline" className="border-yellow-400 text-yellow-400 px-8 py-3">
                Back to Home
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default KundliResult;