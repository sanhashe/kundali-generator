import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { ArrowLeft, Heart, Users, AlertTriangle } from 'lucide-react';
import MatchingResult from '@/components/MatchingResult';

const KundaliMatching = ({ onBack }) => {
  const [step, setStep] = useState(1);
  const [boyData, setBoyData] = useState({
    name: '',
    birthDate: '',
    birthTime: '',
    timeFormat: 'AM',
    birthPlace: '',
    unknownTime: false
  });
  const [girlData, setGirlData] = useState({
    name: '',
    birthDate: '',
    birthTime: '',
    timeFormat: 'AM',
    birthPlace: '',
    unknownTime: false
  });
  const [showResult, setShowResult] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (person, field, value) => {
    if (person === 'boy') {
      setBoyData(prev => ({ ...prev, [field]: value }));
    } else {
      setGirlData(prev => ({ ...prev, [field]: value }));
    }
  };

  const handleNext = () => {
    if (step < 2) {
      setStep(step + 1);
    } else {
      // Validate and show results
      if (!boyData.name || !boyData.birthDate || !boyData.birthPlace ||
          !girlData.name || !girlData.birthDate || !girlData.birthPlace) {
        toast({
          title: "Missing Information",
          description: "Please fill in all required fields for both partners.",
          variant: "destructive"
        });
        return;
      }
      setShowResult(true);
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  if (showResult) {
    return <MatchingResult boyData={boyData} girlData={girlData} onBack={() => setShowResult(false)} onHome={onBack} />;
  }

  const renderPersonForm = (person, data, title, icon) => (
    <div className="cosmic-card p-6 rounded-xl">
      <div className="text-center mb-6">
        <div className="text-4xl mb-2">{icon}</div>
        <h3 className="text-xl font-bold">{title}</h3>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Full Name *</label>
          <input
            type="text"
            value={data.name}
            onChange={(e) => handleInputChange(person, 'name', e.target.value)}
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20 focus:border-yellow-400 focus:outline-none"
            placeholder="Enter full name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Birth Date *</label>
          <input
            type="date"
            value={data.birthDate}
            onChange={(e) => handleInputChange(person, 'birthDate', e.target.value)}
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20 focus:border-yellow-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Birth Time</label>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id={`${person}UnknownTime`}
                checked={data.unknownTime}
                onChange={(e) => handleInputChange(person, 'unknownTime', e.target.checked)}
                className="w-4 h-4"
              />
              <label htmlFor={`${person}UnknownTime`} className="text-sm">Don't know exact time?</label>
            </div>
            
            {!data.unknownTime && (
              <div className="flex space-x-2">
                <input
                  type="time"
                  value={data.birthTime}
                  onChange={(e) => handleInputChange(person, 'birthTime', e.target.value)}
                  className="flex-1 p-3 rounded-lg bg-white/10 border border-white/20 focus:border-yellow-400 focus:outline-none"
                />
                <select
                  value={data.timeFormat}
                  onChange={(e) => handleInputChange(person, 'timeFormat', e.target.value)}
                  className="p-3 rounded-lg bg-white/10 border border-white/20 focus:border-yellow-400 focus:outline-none"
                >
                  <option value="AM">AM</option>
                  <option value="PM">PM</option>
                </select>
              </div>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Birth Place *</label>
          <input
            type="text"
            value={data.birthPlace}
            onChange={(e) => handleInputChange(person, 'birthPlace', e.target.value)}
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20 focus:border-yellow-400 focus:outline-none"
            placeholder="Enter city, state, country"
          />
        </div>
      </div>
    </div>
  );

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
          <div className="text-center cosmic-card p-8 rounded-xl">
            <img  className="w-24 h-24 mx-auto mb-4" alt="Lord Shiva in meditation" src="https://images.unsplash.com/photo-1691188440447-54aea5619541" />
            <h1 className="text-4xl font-bold playfair mb-4 text-yellow-400">Kundali Matching</h1>
            <p className="text-xl text-gray-300 mb-6">Discover your compatibility through ancient Vedic wisdom</p>
            
            <div className="flex justify-center space-x-2 mb-4">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-full ${
                    i <= step ? 'bg-yellow-400' : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>
            <p className="text-gray-300">Step {step} of 2</p>
          </div>

          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="grid lg:grid-cols-2 gap-8"
            >
              {renderPersonForm('boy', boyData, "Groom's Details", '👨')}
              {renderPersonForm('girl', girlData, "Bride's Details", '👩')}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="cosmic-card p-8 rounded-xl"
            >
              <div className="text-center mb-8">
                <Users className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                <h2 className="text-3xl font-bold mb-4">Review & Confirm</h2>
                <p className="text-gray-300">Please review the information before generating compatibility report</p>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                <div className="bg-blue-900/20 p-6 rounded-lg">
                  <h3 className="text-xl font-bold mb-4 text-blue-400">👨 Groom's Information</h3>
                  <div className="space-y-2 text-sm">
                    <div><span className="text-gray-400">Name:</span> {boyData.name}</div>
                    <div><span className="text-gray-400">Birth Date:</span> {boyData.birthDate}</div>
                    <div><span className="text-gray-400">Birth Time:</span> {boyData.unknownTime ? 'Sunrise' : `${boyData.birthTime} ${boyData.timeFormat}`}</div>
                    <div><span className="text-gray-400">Birth Place:</span> {boyData.birthPlace}</div>
                  </div>
                </div>

                <div className="bg-pink-900/20 p-6 rounded-lg">
                  <h3 className="text-xl font-bold mb-4 text-pink-400">👩 Bride's Information</h3>
                  <div className="space-y-2 text-sm">
                    <div><span className="text-gray-400">Name:</span> {girlData.name}</div>
                    <div><span className="text-gray-400">Birth Date:</span> {girlData.birthDate}</div>
                    <div><span className="text-gray-400">Birth Time:</span> {girlData.unknownTime ? 'Sunrise' : `${girlData.birthTime} ${girlData.timeFormat}`}</div>
                    <div><span className="text-gray-400">Birth Place:</span> {girlData.birthPlace}</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 bg-yellow-900/20 border border-yellow-400/30 rounded-lg">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="w-5 h-5 text-yellow-400 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-yellow-400">Important Note</h4>
                    <p className="text-sm text-gray-300">Our compatibility analysis is based on traditional Vedic astrology principles including the 36 Gunas system, planetary positions, and AI-enhanced insights.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          <div className="flex justify-between">
            <Button
              onClick={handlePrevious}
              variant="outline"
              disabled={step === 1}
              className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black"
            >
              Previous
            </Button>
            <Button
              onClick={handleNext}
              className="divine-gradient px-8"
            >
              {step === 2 ? '💕 Check Compatibility' : 'Next'}
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default KundaliMatching;