import { useRef, useState } from "react";

const App = () => {
    const [time, setTime] = useState<number>(0);
    const intervalRef = useRef<number | null>(null);

    function handleStart() {
        if(intervalRef.current !== null) return;

        intervalRef.current = window.setInterval(() => {
            setTime((time) => time +1);
        }, 1000)
    }

    function handleStop() {
        if(intervalRef.current !== null){
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    }

    function handleReset() {
        handleStop();
        setTime(0);
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 flex items-center justify-center px-4">
            <div className="w-full max-w-md">
                <div className="rounded-3xl border border-white/10 bg-white/10 p-8 text-center shadow-2xl backdrop-blur-xl">

                    <p className="mb-2 text-sm font-medium uppercase tracking-[0.3em] text-indigo-300">
                        Stopwatch
                    </p>

                    <h1 className="mb-8 text-7xl font-bold tracking-tight text-white tabular-nums">
                        {String(Math.floor(time / 60)).padStart(2, "0")}:
                        {String(time % 60).padStart(2, "0")}
                    </h1>

                    <div className="grid grid-cols-3 gap-3">
                        <button
                            onClick={handleStart}
                            className="rounded-xl bg-emerald-500 px-4 py-3 font-semibold text-white transition hover:bg-emerald-400 active:scale-95"
                        >
                            Start
                        </button>

                        <button
                            onClick={handleStop}
                            className="rounded-xl bg-red-500 px-4 py-3 font-semibold text-white transition hover:bg-red-400 active:scale-95"
                        >
                            Stop
                        </button>

                        <button
                            onClick={handleReset}
                            className="rounded-xl bg-slate-700 px-4 py-3 font-semibold text-white transition hover:bg-slate-600 active:scale-95"
                        >
                            Reset
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default App;