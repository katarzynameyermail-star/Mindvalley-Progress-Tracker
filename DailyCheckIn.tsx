import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Header } from './Header';

export function DailyCheckIn() {
  const navigate = useNavigate();
  const [sleepHours, setSleepHours] = useState<number | null>(null);
  const [wokeUpRested, setWokeUpRested] = useState(false);
  const [drankAlkalizer, setDrankAlkalizer] = useState(false);
  const [noSugar, setNoSugar] = useState(false);
  const [noDairy, setNoDairy] = useState(false);
  const [cravingLevel, setCravingLevel] = useState<number | null>(null);
  const [reflection, setReflection] = useState('');

  const handleSave = () => {
    // Save the data (in a real app, this would save to backend)
    navigate('/patterns');
  };

  return (
    <div className="min-h-screen bg-white">
      <Header showBack={true} />
      
      <div className="px-4 pb-24">
        {/* Title Section */}
        <div className="mb-6">
          <h2 className="text-sm text-gray-500 mb-1">Day 20 – Daily Alignment</h2>
          <p className="text-gray-600">Observe how your body and choices aligned today.</p>
        </div>

        {/* Sleep Card */}
        <div className="bg-gray-50 rounded-2xl p-5 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">🌙</span>
            <h3 className="text-lg">Sleep</h3>
          </div>
          <p className="text-gray-600 mb-4">How many hours did you sleep?</p>
          <div className="flex gap-2 mb-4">
            {[5, 6, 7, 8, 9].map((hours) => (
              <button
                key={hours}
                onClick={() => setSleepHours(hours)}
                className={`flex-1 py-3 rounded-full transition-colors ${
                  sleepHours === hours
                    ? 'bg-[#2F7D57] text-white'
                    : 'bg-white border-2 border-gray-200 text-gray-800'
                }`}
              >
                {hours === 9 ? '9+' : hours}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={wokeUpRested}
              onChange={(e) => setWokeUpRested(e.target.checked)}
              className="w-5 h-5 rounded accent-[#2F7D57]"
            />
            <span className="text-gray-800">I woke up rested</span>
          </label>
        </div>

        {/* Nutrition Card */}
        <div className="bg-gray-50 rounded-2xl p-5 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">🍏</span>
            <h3 className="text-lg">Daily Nutrition</h3>
          </div>
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={drankAlkalizer}
                onChange={(e) => setDrankAlkalizer(e.target.checked)}
                className="w-5 h-5 rounded accent-[#2F7D57]"
              />
              <span className="text-gray-800">I drank the Alkalizer today</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={noSugar}
                onChange={(e) => setNoSugar(e.target.checked)}
                className="w-5 h-5 rounded accent-[#2F7D57]"
              />
              <span className="text-gray-800">No sugar today</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={noDairy}
                onChange={(e) => setNoDairy(e.target.checked)}
                className="w-5 h-5 rounded accent-[#2F7D57]"
              />
              <span className="text-gray-800">No dairy today</span>
            </label>
          </div>
        </div>

        {/* Sugar Cravings Card */}
        <div className="bg-gray-50 rounded-2xl p-5 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">🍬</span>
            <h3 className="text-lg">Sugar Cravings</h3>
          </div>
          <p className="text-gray-600 mb-4">How strong were your cravings today?</p>
          <div className="flex justify-between items-center mb-2">
            {[1, 2, 3, 4, 5].map((level) => (
              <button
                key={level}
                onClick={() => setCravingLevel(level)}
                className={`w-12 h-12 rounded-full border-2 transition-all ${
                  cravingLevel === level
                    ? 'bg-[#2F7D57] border-[#2F7D57]'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                {cravingLevel === level && (
                  <div className="w-6 h-6 bg-white rounded-full mx-auto"></div>
                )}
              </button>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>None</span>
            <span>Very Strong</span>
          </div>
        </div>

        {/* Awareness Reflection Card */}
        <div className="bg-gray-50 rounded-2xl p-5 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">🧠</span>
            <h3 className="text-lg">What did you notice today?</h3>
          </div>
          <textarea
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            placeholder="What did you observe about your hunger, emotions, or food choices today?"
            className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-[#2F7D57] focus:outline-none resize-none"
            rows={4}
          />
        </div>
      </div>

      {/* Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-4 border-t border-gray-100">
        <button
          onClick={handleSave}
          className="w-full bg-black text-white py-4 rounded-full text-lg"
        >
          Save Daily Insight
        </button>
      </div>
    </div>
  );
}
