
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { ArrowLeft, MapPin, Clock, Calendar, User, Mail } from 'lucide-react';
import KundliResult from '@/components/KundliResult';

const KundliGenerator = ({ onBack }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    gender: '',
    birthDate: '',
    birthTime: '',
    timeFormat: 'AM',
    birthPlace: '',
    email: 'aveenaaavtr@gmail.com',
    unknownTime: false
  });
  const [showResult, setShowResult] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      // Generate Kundli
      if (!formData.name || !formData.birthDate || !formData.birthPlace) {
        toast({
          title: "Missing Information",
          description: "Please fill in all required fields to generate your Kundli.",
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
    return <KundliResult formData={formData} onBack={() => setShowResult(false)} onHome={onBack} />;
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-2xl">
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
          className="cosmic-card p-8 rounded-xl"
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold playfair mb-4 text-yellow-400">Generate Your Free Kundli</h1>
            <div className="flex justify-center space-x-2 mb-6">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-full ${
                    i <= step ? 'bg-yellow-400' : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>
            <p className="text-gray-300">Step {step} of 4</p>
          </div>

          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="text-center mb-6">
                <User className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                <h2 className="text-2xl font-semibold">Personal Information</h2>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Full Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full p-3 rounded-lg bg-white/10 border border-white/20 focus:border-yellow-400 focus:outline-none"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Gender *</label>
                <div className="grid grid-cols-2 gap-4">
                  {['Male', 'Female'].map((gender) => (
                    <button
                      key={gender}
                      onClick={() => handleInputChange('gender', gender)}
                      className={`p-3 rounded-lg border transition-colors ${
                        formData.gender === gender
                          ? 'bg-yellow-400 text-black border-yellow-400'
                          : 'bg-white/10 border-white/20 hover:border-yellow-400'
                      }`}
                    >
                      {gender}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="text-center mb-6">
                <Calendar className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                <h2 className="text-2xl font-semibold">Birth Date</h2>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Date of Birth *</label>
                <input
                  type="date"
                  value={formData.birthDate}
                  onChange={(e) => handleInputChange('birthDate', e.target.value)}
                  className="w-full p-3 rounded-lg bg-white/10 border border-white/20 focus:border-yellow-400 focus:outline-none"
                />
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="text-center mb-6">
                <Clock className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                <h2 className="text-2xl font-semibold">Birth Time</h2>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="unknownTime"
                    checked={formData.unknownTime}
                    onChange={(e) => handleInputChange('unknownTime', e.target.checked)}
                    className="w-4 h-4"
                  />
                  <label htmlFor="unknownTime" className="text-sm">Don't know exact time? (We'll use sunrise)</label>
                </div>

                {!formData.unknownTime && (
                  <div className="flex space-x-2">
                    <input
                      type="time"
                      value={formData.birthTime}
                      onChange={(e) => handleInputChange('birthTime', e.target.value)}
                      className="flex-1 p-3 rounded-lg bg-white/10 border border-white/20 focus:border-yellow-400 focus:outline-none"
                    />
                    <select
                      value={formData.timeFormat}
                      onChange={(e) => handleInputChange('timeFormat', e.target.value)}
                      className="p-3 rounded-lg bg-white/10 border border-white/20 focus:border-yellow-400 focus:outline-none"
                    >
                      <option value="AM">AM</option>
                      <option value="PM">PM</option>
                    </select>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="text-center mb-6">
                <MapPin className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                <h2 className="text-2xl font-semibold">Birth Place & Contact</h2>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Birth Place *</label>
                <input
                  type="text"
                  value={formData.birthPlace}
                  onChange={(e) => handleInputChange('birthPlace', e.target.value)}
                  className="w-full p-3 rounded-lg bg-white/10 border border-white/20 focus:border-yellow-400 focus:outline-none"
                  placeholder="Enter city, state, country"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email for PDF Download</label>
                <div className="flex items-center space-x-2">
                  <Mail className="w-5 h-5 text-yellow-400" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="flex-1 p-3 rounded-lg bg-white/10 border border-white/20 focus:border-yellow-400 focus:outline-none"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
            </motion.div>
          )}

          <div className="flex justify-between mt-8">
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
              {step === 4 ? '🚀 Generate Kundli' : 'Next'}
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default KundliGenerator;
