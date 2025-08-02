
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { ArrowLeft, Heart, AlertTriangle, CheckCircle, XCircle, Download, Share2 } from 'lucide-react';
import jsPDF from 'jspdf';

const MatchingResult = ({ boyData, girlData, onBack, onHome }) => {
  const { toast } = useToast();

  // Mock compatibility data
  const compatibilityScore = Math.floor(Math.random() * 19) + 18; // Score between 18 and 36
  const maxScore = 36;
  const compatibilityPercentage = Math.round((compatibilityScore / maxScore) * 100);

  const gunas = [
    { name: 'Varna', points: Math.floor(Math.random() * 2), maxPoints: 1 },
    { name: 'Vashya', points: Math.floor(Math.random() * 3), maxPoints: 2 },
    { name: 'Tara', points: Math.floor(Math.random() * 4), maxPoints: 3 },
    { name: 'Yoni', points: Math.floor(Math.random() * 5), maxPoints: 4 },
    { name: 'Graha Maitri', points: Math.floor(Math.random() * 6), maxPoints: 5 },
    { name: 'Gana', points: Math.floor(Math.random() * 7), maxPoints: 6 },
    { name: 'Bhakoot', points: Math.floor(Math.random() * 8), maxPoints: 7 },
    { name: 'Nadi', points: Math.random() > 0.5 ? 8 : 0, maxPoints: 8 },
  ].map(g => ({...g, status: g.points === g.maxPoints ? 'match' : g.points === 0 ? 'no-match' : 'partial'}));

  const calculatedScore = gunas.reduce((acc, guna) => acc + guna.points, 0);

  const getScoreColor = (score) => {
    if (score < 18) return 'text-red-400';
    if (score < 28) return 'text-yellow-400';
    return 'text-green-400';
  };

  const getScoreLabel = (score) => {
    if (score < 18) return 'Needs Attention';
    if (score < 28) return 'Good Match';
    return 'Excellent Match';
  };

  const handleDownload = () => {
    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.text("AstroFreeKundli.com - Compatibility Report", 20, 20);
    doc.setFont("helvetica", "normal");
    doc.text(`For: ${boyData.name} & ${girlData.name}`, 20, 30);
    doc.text(`Compatibility Score: ${calculatedScore}/36`, 20, 40);
    doc.text("This is a basic report. For detailed analysis, visit our website.", 20, 60);
    doc.save(`AstroFreeKundli-Matching-${boyData.name}-${girlData.name}.pdf`);
    toast({
      title: "PDF Downloaded!",
      description: "Your compatibility report has been saved.",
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
            <Button onClick={handleDownload} className="divine-gradient">
              <Download className="w-4 h-4 mr-2" />
              Download Report
            </Button>
            <Button onClick={handleShare} variant="outline" className="border-yellow-400 text-yellow-400">
              <Share2 className="w-4 h-4 mr-2" />
              Share Results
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
            <Heart className="w-16 h-16 text-pink-400 mx-auto mb-4" />
            <h1 className="text-4xl font-bold playfair mb-4 text-yellow-400">
              Compatibility Report
            </h1>
            <div className="grid md:grid-cols-2 gap-8 mt-6">
              <div className="bg-blue-900/20 p-4 rounded-lg">
                <h3 className="font-bold text-blue-400 mb-2">👨 {boyData.name}</h3>
                <div className="text-sm text-gray-300">
                  <div>{boyData.birthDate} • {boyData.birthPlace}</div>
                </div>
              </div>
              <div className="bg-pink-900/20 p-4 rounded-lg">
                <h3 className="font-bold text-pink-400 mb-2">👩 {girlData.name}</h3>
                <div className="text-sm text-gray-300">
                  <div>{girlData.birthDate} • {girlData.birthPlace}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Compatibility Score */}
          <div className="cosmic-card p-8 rounded-xl text-center">
            <h2 className="text-3xl font-bold mb-6">Overall Compatibility</h2>
            
            <div className="relative w-64 h-64 mx-auto mb-6">
              <div className="compatibility-meter relative">
                <div 
                  className="compatibility-indicator"
                  style={{ left: `${compatibilityPercentage}%` }}
                />
              </div>
              <div className="mt-8">
                <div className={`text-6xl font-bold ${getScoreColor(calculatedScore)}`}>
                  {calculatedScore}/36
                </div>
                <div className="text-2xl font-semibold mt-2">
                  {compatibilityPercentage}% Match
                </div>
                <div className={`text-lg mt-2 ${getScoreColor(calculatedScore)}`}>
                  {getScoreLabel(calculatedScore)}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="p-3 bg-red-900/20 rounded-lg">
                <div className="text-red-400 font-bold">0-17</div>
                <div>Needs Attention</div>
              </div>
              <div className="p-3 bg-yellow-900/20 rounded-lg">
                <div className="text-yellow-400 font-bold">18-27</div>
                <div>Good Match</div>
              </div>
              <div className="p-3 bg-green-900/20 rounded-lg">
                <div className="text-green-400 font-bold">28-36</div>
                <div>Excellent Match</div>
              </div>
            </div>
          </div>

          {/* Guna Breakdown */}
          <div className="cosmic-card p-8 rounded-xl">
            <h2 className="text-3xl font-bold mb-6">Ashtakoota Analysis (36 Gunas)</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {gunas.map((guna, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 bg-white/5 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    {guna.status === 'match' && <CheckCircle className="w-5 h-5 text-green-400" />}
                    {guna.status === 'partial' && <AlertTriangle className="w-5 h-5 text-yellow-400" />}
                    {guna.status === 'no-match' && <XCircle className="w-5 h-5 text-red-400" />}
                    <div>
                      <div className="font-semibold">{guna.name}</div>
                      <div className="text-sm text-gray-400">
                        {guna.points}/{guna.maxPoints} points
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-lg font-bold ${
                      guna.status === 'match' ? 'text-green-400' :
                      guna.status === 'partial' ? 'text-yellow-400' : 'text-red-400'
                    }`}>
                      {guna.points}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Doshas & Alerts */}
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="cosmic-card p-8 rounded-xl">
              <h2 className="text-2xl font-bold mb-6 text-red-400">⚠️ Important Alerts</h2>
              <div className="space-y-4">
                <div className="p-4 bg-red-900/20 border border-red-400/30 rounded-lg">
                  <h3 className="font-bold text-red-400 mb-2">Manglik Dosha Detected</h3>
                  <p className="text-sm text-gray-300">Mars placement in girl's chart may affect marital harmony. Remedies recommended.</p>
                </div>
                <div className="p-4 bg-yellow-900/20 border border-yellow-400/30 rounded-lg">
                  <h3 className="font-bold text-yellow-400 mb-2">Bhakoot Dosha</h3>
                  <p className="text-sm text-gray-300">Moon sign compatibility needs attention. Perform specific pujas before marriage.</p>
                </div>
              </div>
            </div>

            <div className="cosmic-card p-8 rounded-xl">
              <h2 className="text-2xl font-bold mb-6 text-green-400">✅ Positive Aspects</h2>
              <div className="space-y-4">
                <div className="p-4 bg-green-900/20 border border-green-400/30 rounded-lg">
                  <h3 className="font-bold text-green-400 mb-2">Perfect Nadi Match</h3>
                  <p className="text-sm text-gray-300">Excellent health compatibility and progeny prospects.</p>
                </div>
                <div className="p-4 bg-blue-900/20 border border-blue-400/30 rounded-lg">
                  <h3 className="font-bold text-blue-400 mb-2">Strong Gana Match</h3>
                  <p className="text-sm text-gray-300">Similar temperament and lifestyle compatibility.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Cosmic Insights */}
          <div className="cosmic-card p-8 rounded-xl bg-gradient-to-r from-purple-900/20 to-pink-900/20">
            <h2 className="text-3xl font-bold mb-6">🧠 Cosmic-Powered Relationship Insights</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="p-4 bg-white/5 rounded-lg">
                  <h3 className="font-bold text-purple-400 mb-2">Emotional Compatibility</h3>
                  <p className="text-sm text-gray-300">Strong emotional bond expected. Both partners have complementary Moon positions indicating mutual understanding.</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <h3 className="font-bold text-purple-400 mb-2">Financial Harmony</h3>
                  <p className="text-sm text-gray-300">Jupiter aspects suggest good financial stability and shared prosperity after marriage.</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-white/5 rounded-lg">
                  <h3 className="font-bold text-purple-400 mb-2">Marriage Timing</h3>
                  <p className="text-sm text-gray-300">Jupiter transit in 2026 may delay marriage slightly, but will bring more stability when it happens.</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <h3 className="font-bold text-purple-400 mb-2">Remedies Impact</h3>
                  <p className="text-sm text-gray-300">Performing suggested remedies can improve compatibility score to {Math.min(36, calculatedScore + 4)}/36 within 6 months.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="cosmic-card p-8 rounded-xl">
            <h2 className="text-3xl font-bold mb-6">🔮 Recommendations</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-gradient-to-b from-orange-900/20 to-red-900/20 rounded-lg">
                <div className="text-4xl mb-4">🕉️</div>
                <h3 className="font-bold mb-2">Perform Mangal Shanti</h3>
                <p className="text-sm text-gray-300">Reduce Manglik Dosha effects through specific rituals</p>
              </div>
              <div className="text-center p-6 bg-gradient-to-b from-blue-900/20 to-purple-900/20 rounded-lg">
                <div className="text-4xl mb-4">💎</div>
                <h3 className="font-bold mb-2">Wear Red Coral</h3>
                <p className="text-sm text-gray-300">Girl should wear red coral to strengthen Mars</p>
              </div>
              <div className="text-center p-6 bg-gradient-to-b from-green-900/20 to-teal-900/20 rounded-lg">
                <div className="text-4xl mb-4">🌙</div>
                <h3 className="font-bold mb-2">Monday Fasting</h3>
                <p className="text-sm text-gray-300">Both partners fast on Mondays for 16 weeks</p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center cosmic-card p-8 rounded-xl">
            <h2 className="text-2xl font-bold mb-4">Need Detailed Consultation?</h2>
            <p className="text-gray-300 mb-6">Get personalized guidance from our expert astrologers for your marriage planning.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={handleDownload} className="divine-gradient px-8 py-3">
                Download Free Report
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

export default MatchingResult;