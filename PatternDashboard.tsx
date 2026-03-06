import { useNavigate } from 'react-router';
import { Header } from './Header';
import { TrendingDown } from 'lucide-react';

export function PatternDashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <Header showBack={true} />
      
      <div className="px-4 pb-24">
        {/* Title */}
        <div className="mb-6">
          <h2 className="text-2xl mb-2">Your WildFit Patterns</h2>
        </div>

        {/* Streak Card */}
        <div className="bg-gradient-to-br from-[#2F7D57] to-[#245943] rounded-2xl p-6 mb-4 text-white">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-3xl">🔥</span>
            <h3 className="text-2xl">5 Day Alignment Streak</h3>
          </div>
          <p className="text-white/90 mb-6">Keep up the great work!</p>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <p className="text-white/80 text-sm mb-1">Sleep average</p>
              <p className="text-2xl">7.5h</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <p className="text-white/80 text-sm mb-1">Alkalizer</p>
              <p className="text-2xl">80%</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <p className="text-white/80 text-sm mb-1">Sugar-free days</p>
              <p className="text-2xl">6</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <p className="text-white/80 text-sm mb-1">Craving trend</p>
              <div className="flex items-center gap-1">
                <TrendingDown className="w-6 h-6" />
                <span className="text-2xl">Low</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Insight Card */}
        <div className="bg-gray-50 rounded-2xl p-5 mb-4">
          <h3 className="text-lg mb-3">Recent Insight</h3>
          <div className="border-l-4 border-[#2F7D57] pl-4">
            <p className="text-sm text-gray-500 mb-2">Day 20</p>
            <p className="text-gray-800 italic">"I noticed cravings hit when I skip sleep."</p>
          </div>
        </div>

        {/* Past Insights */}
        <div className="bg-gray-50 rounded-2xl p-5 mb-4">
          <h3 className="text-lg mb-3">Previous Reflections</h3>
          <div className="space-y-4">
            <div className="border-l-4 border-gray-300 pl-4">
              <p className="text-sm text-gray-500 mb-1">Day 19</p>
              <p className="text-gray-800 text-sm">"Drinking more water helped reduce afternoon cravings."</p>
            </div>
            <div className="border-l-4 border-gray-300 pl-4">
              <p className="text-sm text-gray-500 mb-1">Day 18</p>
              <p className="text-gray-800 text-sm">"I feel more energized when I stick to the alkalizer routine."</p>
            </div>
            <div className="border-l-4 border-gray-300 pl-4">
              <p className="text-sm text-gray-500 mb-1">Day 17</p>
              <p className="text-gray-800 text-sm">"Social situations are still challenging, but I'm getting better at choosing wisely."</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-4 border-t border-gray-100">
        <button
          onClick={() => navigate('/timeline')}
          className="w-full bg-black text-white py-4 rounded-full text-lg"
        >
          View Transformation Timeline
        </button>
      </div>
    </div>
  );
}
