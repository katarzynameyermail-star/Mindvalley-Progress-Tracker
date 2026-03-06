import { useNavigate } from 'react-router';
import { Header } from './Header';
import { TrendingDown, CheckCircle2, Circle } from 'lucide-react';

export function Timeline() {
  const navigate = useNavigate();

  // Calendar data - representing March 2026
  const calendarDays = [
    // Week 1
    { date: 1, checkIn: false, perfect: false },
    { date: 2, checkIn: false, perfect: false },
    { date: 3, checkIn: true, perfect: false },
    { date: 4, checkIn: true, perfect: true },
    { date: 5, checkIn: true, perfect: true },
    { date: 6, checkIn: true, perfect: false },
    { date: 7, checkIn: true, perfect: true },
    // Week 2
    { date: 8, checkIn: true, perfect: false },
    { date: 9, checkIn: true, perfect: true },
    { date: 10, checkIn: true, perfect: true },
    { date: 11, checkIn: true, perfect: true },
    { date: 12, checkIn: true, perfect: false },
    { date: 13, checkIn: true, perfect: true },
    { date: 14, checkIn: true, perfect: false },
    // Week 3
    { date: 15, checkIn: true, perfect: true },
    { date: 16, checkIn: true, perfect: true },
    { date: 17, checkIn: true, perfect: true },
    { date: 18, checkIn: true, perfect: true },
    { date: 19, checkIn: true, perfect: true },
    { date: 20, checkIn: true, perfect: true },
    { date: 21, checkIn: true, perfect: true },
    // Week 4
    { date: 22, checkIn: false, perfect: false },
    { date: 23, checkIn: false, perfect: false },
    { date: 24, checkIn: false, perfect: false },
    { date: 25, checkIn: false, perfect: false },
    { date: 26, checkIn: false, perfect: false },
    { date: 27, checkIn: false, perfect: false },
    { date: 28, checkIn: false, perfect: false },
    // Week 5
    { date: 29, checkIn: false, perfect: false },
    { date: 30, checkIn: false, perfect: false },
    { date: 31, checkIn: false, perfect: false },
  ];

  const weeklyData = [
    { week: 'Week 1 (Mar 3-7)', checkIns: 5, perfect: 3, streak: 5 },
    { week: 'Week 2 (Mar 8-14)', checkIns: 7, perfect: 5, streak: 7 },
    { week: 'Week 3 (Mar 15-21)', checkIns: 7, perfect: 7, streak: 7 },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header showBack={true} />
      
      <div className="px-4 pb-24">
        {/* Title */}
        <div className="mb-6">
          <h2 className="text-2xl mb-2">Your Transformation Timeline</h2>
          <p className="text-gray-600">March 2026 Progress</p>
        </div>

        {/* Achievement Banner */}
        <div className="bg-gradient-to-r from-[#2F7D57] to-[#3d9970] rounded-2xl p-5 mb-6 text-white">
          <div className="flex items-center gap-3">
            <TrendingDown className="w-8 h-8" />
            <div>
              <p className="text-sm text-white/90">Key Insight</p>
              <p className="text-lg">Sugar cravings decreased 40% since Week 2</p>
            </div>
          </div>
        </div>

        {/* Monthly Calendar View */}
        <div className="bg-gray-50 rounded-2xl p-5 mb-6">
          <h3 className="text-lg mb-4">March Check-Ins</h3>
          
          {/* Day labels */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
              <div key={i} className="text-center text-xs text-gray-500 font-medium">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-7 gap-2">
            {calendarDays.map((day) => (
              <div
                key={day.date}
                className={`aspect-square rounded-lg flex flex-col items-center justify-center text-sm relative ${
                  !day.checkIn
                    ? 'bg-white border border-gray-200 text-gray-400'
                    : day.perfect
                    ? 'bg-[#2F7D57] text-white font-medium'
                    : 'bg-[#2F7D57]/30 text-gray-800 font-medium'
                }`}
              >
                <span className="text-xs">{day.date}</span>
                {day.perfect && (
                  <CheckCircle2 className="w-3 h-3 absolute bottom-1" />
                )}
                {day.checkIn && !day.perfect && (
                  <Circle className="w-3 h-3 absolute bottom-1" />
                )}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-4 mt-4 text-xs text-gray-600">
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 bg-[#2F7D57] rounded"></div>
              <span>Perfect Day</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 bg-[#2F7D57]/30 rounded"></div>
              <span>Partial</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 bg-white border border-gray-200 rounded"></div>
              <span>No Check-in</span>
            </div>
          </div>
        </div>

        {/* Weekly Breakdown */}
        <div className="bg-gray-50 rounded-2xl p-5 mb-6">
          <h3 className="text-lg mb-4">Weekly Breakdown</h3>
          <div className="space-y-4">
            {weeklyData.map((week) => (
              <div key={week.week} className="bg-white rounded-xl p-4">
                <p className="text-sm text-gray-600 mb-3">{week.week}</p>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <p className="text-xs text-gray-500">Check-ins</p>
                    <p className="text-xl">{week.checkIns}/7</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Perfect Days</p>
                    <p className="text-xl text-[#2F7D57]">{week.perfect}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Streak</p>
                    <p className="text-xl">{week.streak} 🔥</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Overall Stats */}
        <div className="bg-gray-50 rounded-2xl p-5">
          <h3 className="text-lg mb-4">March Summary</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4">
              <p className="text-xs text-gray-500 mb-1">Total Check-ins</p>
              <p className="text-2xl">19/21</p>
              <p className="text-xs text-[#2F7D57] mt-1">90% completion</p>
            </div>
            <div className="bg-white rounded-xl p-4">
              <p className="text-xs text-gray-500 mb-1">Perfect Days</p>
              <p className="text-2xl text-[#2F7D57]">15</p>
              <p className="text-xs text-gray-600 mt-1">79% of check-ins</p>
            </div>
            <div className="bg-white rounded-xl p-4">
              <p className="text-xs text-gray-500 mb-1">Current Streak</p>
              <p className="text-2xl">7 days 🔥</p>
            </div>
            <div className="bg-white rounded-xl p-4">
              <p className="text-xs text-gray-500 mb-1">Best Streak</p>
              <p className="text-2xl">12 days</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-4 border-t border-gray-100">
        <button
          onClick={() => navigate('/')}
          className="w-full bg-black text-white py-4 rounded-full text-lg"
        >
          New Daily Check-In
        </button>
      </div>
    </div>
  );
}