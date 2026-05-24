import { useState, useEffect, useRef } from 'react';

export default function Timer() {
  const [inputMinutes, setInputMinutes] = useState('1');
  const [inputSeconds, setInputSeconds] = useState('0');
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isSetup, setIsSetup] = useState(true);
  const intervalRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prevTime => {
          const newTime = prevTime - 1000;
          if (newTime <= 0) {
            setIsRunning(false);
            playAlarm();
            return 0;
          }
          return newTime;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning, timeLeft]);

  const playAlarm = () => {
    // Create a simple beep sound
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gain.gain.setValueAtTime(0.3, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  };

  const formatTime = (milliseconds) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return {
      minutes: String(minutes).padStart(2, '0'),
      seconds: String(seconds).padStart(2, '0'),
    };
  };

  const handleSetTimer = () => {
    const mins = parseInt(inputMinutes) || 0;
    const secs = parseInt(inputSeconds) || 0;
    const totalMs = (mins * 60 + secs) * 1000;

    if (totalMs > 0) {
      setTimeLeft(totalMs);
      setIsSetup(false);
    }
  };

  const handleStart = () => setIsRunning(true);
  const handlePause = () => setIsRunning(false);

  const handleReset = () => {
    setTimeLeft(0);
    setIsRunning(false);
    setIsSetup(true);
    setInputMinutes('1');
    setInputSeconds('0');
  };

  const handleAddMinute = () => {
    setInputMinutes(prev => String(Math.min(parseInt(prev) || 0, 59) + 1));
  };

  const handleAddSecond = () => {
    setInputSeconds(prev => {
      const current = parseInt(prev) || 0;
      return String(current === 59 ? 0 : current + 1);
    });
  };

  const { minutes, seconds } = formatTime(timeLeft);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-orange-50 to-red-100 p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-md w-full">
        {/* Header */}
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">Timer</h1>

        {isSetup ? (
          <>
            {/* Input Setup */}
            <div className="mb-8 space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Minutes
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    min="0"
                    max="59"
                    value={inputMinutes}
                    onChange={(e) => {
                      let val = parseInt(e.target.value) || 0;
                      val = Math.max(0, Math.min(59, val));
                      setInputMinutes(String(val));
                    }}
                    className="flex-1 border-2 border-gray-300 rounded-lg p-3 text-center font-mono text-xl focus:border-orange-500 focus:outline-none"
                  />
                  <button
                    onClick={handleAddMinute}
                    className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg transition duration-200"
                  >
                    +
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Seconds
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    min="0"
                    max="59"
                    value={inputSeconds}
                    onChange={(e) => {
                      let val = parseInt(e.target.value) || 0;
                      val = Math.max(0, Math.min(59, val));
                      setInputSeconds(String(val));
                    }}
                    className="flex-1 border-2 border-gray-300 rounded-lg p-3 text-center font-mono text-xl focus:border-orange-500 focus:outline-none"
                  />
                  <button
                    onClick={handleAddSecond}
                    className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg transition duration-200"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Set Button */}
            <button
              onClick={handleSetTimer}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105 active:scale-95"
            >
              Set Timer
            </button>
          </>
        ) : (
          <>
            {/* Time Display */}
            <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl p-8 mb-8 text-center">
              <div className="font-mono text-6xl font-bold text-white tracking-wider">
                {minutes}:{seconds}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-300 rounded-full h-2 mb-8 overflow-hidden">
              <div
                className="bg-gradient-to-r from-orange-500 to-red-600 h-full transition-all duration-300"
                style={{
                  width: `${
                    ((parseInt(inputMinutes || '0') * 60 + parseInt(inputSeconds || '0')) * 1000 - timeLeft) /
                    ((parseInt(inputMinutes || '0') * 60 + parseInt(inputSeconds || '0')) * 1000) *
                    100
                  }%`,
                }}
              ></div>
            </div>

            {/* Controls */}
            <div className="flex gap-4 mb-6">
              {!isRunning ? (
                <button
                  onClick={handleStart}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105 active:scale-95"
                >
                  Start
                </button>
              ) : (
                <button
                  onClick={handlePause}
                  className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105 active:scale-95"
                >
                  Pause
                </button>
              )}
              <button
                onClick={handleReset}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105 active:scale-95"
              >
                Reset
              </button>
            </div>

            {/* Status */}
            <div className="text-center text-gray-600 font-semibold">
              {isRunning ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-3 h-3 bg-orange-500 rounded-full animate-pulse"></span>
                  Running
                </span>
              ) : timeLeft > 0 ? (
                <span>Paused</span>
              ) : (
                <span className="text-green-600 font-bold">Time's up!</span>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
