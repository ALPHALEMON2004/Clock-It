
import { useState, useEffect } from 'react';
import Stopwatch from './components/Stopwatch';
import Timer from './components/Timer';

function App() {
  const [activeTab, setActiveTab] = useState('stopwatch');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 px-6 py-16 md:py-24">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
          {/* Bunny Image */}
          <div className="flex-shrink-0 w-40 h-40 md:w-56 md:h-56 flex items-center justify-center">
            <div className="text-8xl md:text-9xl drop-shadow-lg hover:scale-105 transition-transform duration-300">
              🐰⏰
            </div>
          </div>

          {/* Text Section */}
          <div className="text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 mb-4 leading-tight">
              Understand the Value of Time
            </h1>
            <p className="text-lg text-gray-700 font-semibold max-w-md mb-4">
              Master your time with precision. Track, measure, and make every second count.
            </p>
            {/* Real-time Clock */}
            <div className="bg-white rounded-lg shadow-lg p-4 inline-block">
              <p className="text-sm text-gray-600 font-semibold mb-2">Current Time</p>
              <p className="text-3xl font-black text-blue-600">
                {currentTime.toLocaleTimeString('en-US', { 
                  hour: '2-digit', 
                  minute: '2-digit', 
                  second: '2-digit',
                  hour12: true 
                })}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
        <div className="flex max-w-2xl mx-auto">
          <button
            onClick={() => setActiveTab('stopwatch')}
            className={`flex-1 py-4 px-6 font-bold text-lg transition-all duration-200 border-b-4 ${
              activeTab === 'stopwatch'
                ? 'text-blue-600 border-blue-600 bg-blue-50'
                : 'text-gray-600 border-transparent hover:text-blue-600'
            }`}
          >
            ⏱ Stopwatch
          </button>
          <button
            onClick={() => setActiveTab('timer')}
            className={`flex-1 py-4 px-6 font-bold text-lg transition-all duration-200 border-b-4 ${
              activeTab === 'timer'
                ? 'text-orange-600 border-orange-600 bg-orange-50'
                : 'text-gray-600 border-transparent hover:text-orange-600'
            }`}
          >
            ⏰ Timer
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="pt-20">
        {activeTab === 'stopwatch' && <Stopwatch />}
        {activeTab === 'timer' && <Timer />}
      </div>
    </>
  );
}

export default App;
