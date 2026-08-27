import React, { useEffect, useRef, useState } from "react";

function Pomodoro1() {
  const WORK_TIME = 25 * 60;
  const SHORT_BREAK = 15 * 60;
  const LONG_BREAK = 5 * 60;

  const [time, setTime] = useState(WORK_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState("FOCUS TIME");
  const [sessions, setSessions] = useState(0);
  const [showMessage, setShowMessage] = useState(false);

  const intervalRef = useRef(null);

  // --------------------------------------------------
  // FORMAT TIME
  // --------------------------------------------------

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");

    const secs = (seconds % 60)
      .toString()
      .padStart(2, "0");

    return `${mins}:${secs}`;
  };

  // --------------------------------------------------
  // TOTAL TIME BASED ON MODE
  // --------------------------------------------------

  const getTotalTime = () => {
    if (mode === "FOCUS TIME") return WORK_TIME;
    if (mode === "SHORT BREAK") return SHORT_BREAK;
    return LONG_BREAK;
  };

  const progress =
    ((getTotalTime() - time) / getTotalTime()) * 100;

  // --------------------------------------------------
  // TIMER
  // --------------------------------------------------

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setIsRunning(false);

            if (mode === "FOCUS TIME") {
              setSessions((prevSessions) => prevSessions + 1);
            }

            setShowMessage(true);

            setTimeout(() => {
              setShowMessage(false);
            }, 4000);

            return 0;
          }

          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning, mode]);

  // --------------------------------------------------
  // START / PAUSE
  // --------------------------------------------------

  const handleStartPause = () => {
    if (time === 0) {
      setTime(getTotalTime());
    }

    setIsRunning((prev) => !prev);
  };

  // --------------------------------------------------
  // CHANGE MODE
  // --------------------------------------------------

  const changeMode = (seconds, label) => {
    clearInterval(intervalRef.current);

    setIsRunning(false);
    setTime(seconds);
    setMode(label);
    setShowMessage(false);
  };

  // --------------------------------------------------
  // RESET
  // --------------------------------------------------

  const handleReset = () => {
    clearInterval(intervalRef.current);

    setIsRunning(false);
    setTime(getTotalTime());
    setShowMessage(false);
  };

  return (
    <div className="min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#10052b] via-[#32105f] to-[#5b1685] text-white relative">

      {/* =====================================================
          ANIMATED BACKGROUND
      ===================================================== */}

      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        <div className="absolute w-40 h-40 sm:w-60 sm:h-60 bg-cyan-400/10 rounded-full blur-3xl top-10 left-5 animate-pulse" />

        <div className="absolute w-52 h-52 sm:w-72 sm:h-72 bg-purple-500/20 rounded-full blur-3xl bottom-10 right-5 animate-pulse" />

        <div className="absolute w-32 h-32 bg-pink-500/10 rounded-full blur-3xl top-1/2 left-1/2" />

      </div>

      {/* =====================================================
          MAIN CONTAINER
      ===================================================== */}

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-8 sm:px-6 lg:px-10">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="text-center">

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight">

            Pomo
            <span className="text-cyan-400">Flow</span>

          </h1>

          <p className="mt-2 text-sm sm:text-base md:text-lg text-gray-300">
            Stay focused. Stay productive.
          </p>

        </div>

        {/* =====================================================
            SESSION COUNTER
        ===================================================== */}

        <div className="mt-5">

          <div className="px-5 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-md shadow-lg">

            <span className="text-gray-300 text-sm">
              Completed Sessions:
            </span>

            <span className="ml-2 font-bold text-cyan-400">
              {sessions}
            </span>

          </div>

        </div>

        {/* =====================================================
            TIMER SECTION
        ===================================================== */}

        <div className="relative mt-7 sm:mt-10">

          {/* Outer Glow */}

          <div className="absolute inset-0 rounded-full bg-cyan-400/10 blur-2xl scale-110" />

          {/* Progress Circle */}

          <div
            className="
              relative
              w-64 h-64
              xs:w-72 xs:h-72
              sm:w-80 sm:h-80
              md:w-96 md:h-96
              rounded-full
              flex
              items-center
              justify-center
            "
            style={{
              background: `conic-gradient(
                #22d3ee ${progress * 3.6}deg,
                rgba(255,255,255,0.08) ${progress * 3.6}deg
              )`,
            }}
          >

            {/* Inner Circle */}

            <div
              className="
                w-[calc(100%-18px)]
                h-[calc(100%-18px)]
                rounded-full
                bg-[#170b38]/95
                backdrop-blur-xl
                flex flex-col
                items-center
                justify-center
                border border-white/10
                shadow-[inset_0_0_40px_rgba(34,211,238,0.08)]
              "
            >

              {/* Timer */}

              <h2
                className="
                  text-5xl
                  xs:text-6xl
                  sm:text-7xl
                  md:text-8xl
                  font-black
                  tracking-tight
                  text-green-400
                "
              >
                {formatTime(time)}
              </h2>

              {/* Mode */}

              <p className="mt-2 text-xs sm:text-sm md:text-lg tracking-[3px] sm:tracking-[5px] text-gray-300">
                {mode}
              </p>

              {/* Progress */}

              <p className="mt-3 text-xs sm:text-sm text-gray-500">
                {Math.round(progress)}% completed
              </p>

            </div>

          </div>

        </div>

        {/* =====================================================
            COMPLETE MESSAGE
        ===================================================== */}

        {showMessage && (
          <div className="mt-5 px-5 py-3 rounded-2xl bg-green-500/15 border border-green-400/30 backdrop-blur-md text-center animate-pulse">

            <p className="text-green-300 font-semibold text-sm sm:text-base">
              🎉 Time's up! Great job!
            </p>

          </div>
        )}

        {/* =====================================================
            CONTROL BUTTONS
        ===================================================== */}

        <div className="flex items-center gap-3 sm:gap-5 mt-7 sm:mt-9">

          {/* Start / Pause */}

          <button
            onClick={handleStartPause}
            className="
              min-w-[140px]
              sm:min-w-[180px]
              bg-cyan-500
              hover:bg-cyan-400
              text-white
              px-7
              sm:px-12
              py-3
              sm:py-4
              rounded-full
              text-lg
              sm:text-2xl
              font-bold
              shadow-[0_0_25px_rgba(34,211,238,0.35)]
              hover:shadow-[0_0_40px_rgba(34,211,238,0.55)]
              transition-all
              duration-300
              hover:scale-105
              active:scale-95
            "
          >
            {isRunning ? "⏸ Pause" : "▶ Start"}
          </button>

          {/* Reset */}

          <button
            onClick={handleReset}
            className="
              w-12
              h-12
              sm:w-14
              sm:h-14
              rounded-full
              bg-white/10
              hover:bg-white/20
              border
              border-white/20
              backdrop-blur-md
              flex
              items-center
              justify-center
              text-xl
              sm:text-2xl
              transition-all
              duration-300
              hover:rotate-180
            "
            title="Reset Timer"
          >
            🔄
          </button>

        </div>

        {/* =====================================================
            MODE BUTTONS
        ===================================================== */}

        <div className="mt-8 sm:mt-10 w-full max-w-2xl">

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">

            {/* Work */}

            <button
              onClick={() =>
                changeMode(WORK_TIME, "FOCUS TIME")
              }
              className={`
                group
                border
                ${
                  mode === "FOCUS TIME"
                    ? "border-green-400 bg-green-400/15"
                    : "border-green-400/40 bg-white/5"
                }
                text-green-300
                px-4
                py-3
                sm:py-4
                rounded-2xl
                text-base
                sm:text-lg
                font-semibold
                backdrop-blur-md
                transition-all
                duration-300
                hover:bg-green-500/20
                hover:scale-[1.03]
              `}
            >
              <span className="text-xl sm:text-2xl">
                💻
              </span>

              <span className="ml-2">
                Work
              </span>

              <span className="block text-xs text-gray-400 mt-1">
                25 Minutes
              </span>

            </button>

            {/* Short Break */}

            <button
              onClick={() =>
                changeMode(SHORT_BREAK, "SHORT BREAK")
              }
              className={`
                group
                border
                ${
                  mode === "SHORT BREAK"
                    ? "border-orange-400 bg-orange-400/15"
                    : "border-orange-400/40 bg-white/5"
                }
                text-orange-300
                px-4
                py-3
                sm:py-4
                rounded-2xl
                text-base
                sm:text-lg
                font-semibold
                backdrop-blur-md
                transition-all
                duration-300
                hover:bg-orange-500/20
                hover:scale-[1.03]
              `}
            >
              <span className="text-xl sm:text-2xl">
                ☕
              </span>

              <span className="ml-2">
                Short
              </span>

              <span className="block text-xs text-gray-400 mt-1">
                15 Minutes
              </span>

            </button>

            {/* Long Break */}

            <button
              onClick={() =>
                changeMode(LONG_BREAK, "LONG BREAK")
              }
              className={`
                group
                border
                ${
                  mode === "LONG BREAK"
                    ? "border-pink-400 bg-pink-400/15"
                    : "border-pink-400/40 bg-white/5"
                }
                text-pink-300
                px-4
                py-3
                sm:py-4
                rounded-2xl
                text-base
                sm:text-lg
                font-semibold
                backdrop-blur-md
                transition-all
                duration-300
                hover:bg-pink-500/20
                hover:scale-[1.03]
              `}
            >
              <span className="text-xl sm:text-2xl">
                🌴
              </span>

              <span className="ml-2">
                Long
              </span>

              <span className="block text-xs text-gray-400 mt-1">
                5 Minutes
              </span>

            </button>

          </div>

        </div>

        {/* =====================================================
            PRODUCTIVITY INFO
        ===================================================== */}

        <div className="mt-8 sm:mt-10 flex flex-wrap justify-center gap-3 sm:gap-5">

          <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-gray-300">
            🎯 Stay Focused
          </div>

          <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-gray-300">
            🧠 Take Breaks
          </div>

          <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-gray-300">
            🚀 Be Productive
          </div>

        </div>

        {/* =====================================================
            FOOTER
        ===================================================== */}

        <p className="text-gray-400 mt-8 sm:mt-10 text-xs sm:text-sm md:text-base text-center">
          One Pomodoro at a Time 🚀
        </p>

      </div>

    </div>
  );
}

export default Pomodoro1;