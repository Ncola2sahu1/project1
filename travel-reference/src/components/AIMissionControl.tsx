import { Brain, MapPinned, Wallet, Train, Hotel, CloudSun } from "lucide-react";
import { useEffect, useState } from "react";
import { AI_THOUGHTS } from "../data/aiThoughts";
const steps = [
    {
        icon: <MapPinned size={22} />,
        title: "Locking Destination",
        desc: "Verifying places and nearby attractions",
    },
    {
        icon: <Wallet size={22} />,
        title: "Optimizing Budget",
        desc: "Finding the best value within your budget",
    },
    {
        icon: <Train size={22} />,
        title: "Comparing Transport",
        desc: "Flights, trains and road routes",
    },
    {
        icon: <Hotel size={22} />,
        title: "Finding Hotels",
        desc: "Checking ratings and availability",
    },
    {
        icon: <CloudSun size={22} />,
        title: "Checking Weather",
        desc: "Planning according to weather forecast",
    },
];

export default function AIMissionControl() {
    const [thought, setThought] = useState(0);
    const [progress, setProgress] = useState(0);

    useEffect(() => {

        const timer = setInterval(() => {

            setThought(prev =>
                prev === AI_THOUGHTS.length - 1
                    ? 0
                    : prev + 1
            );

        }, 1500);

        return () => clearInterval(timer);

    }, []);
    const getStatus = () => {

        if (progress < 20)
            return {
                title: "📍 Scanning Destination",
                color: "text-cyan-300"
            };

        if (progress < 40)
            return {
                title: "🏨 Finding Best Hotels",
                color: "text-green-300"
            };

        if (progress < 60)
            return {
                title: "🚆 Comparing Routes",
                color: "text-yellow-300"
            };

        if (progress < 80)
            return {
                title: "💰 Optimizing Budget",
                color: "text-orange-300"
            };

        if (progress < 100)
            return {
                title: "🧠 Finalizing Journey",
                color: "text-pink-300"
            };

        return {
            title: "🚀 Mission Ready",
            color: "text-emerald-300"
        };

    };
    useEffect(() => {

        const timer = setInterval(() => {

            setProgress(prev => {

                if (prev >= 100) {
                    clearInterval(timer);
                    return 100;
                }

                return prev + Math.floor(Math.random() * 5) + 1;

            });

        }, 250);

        return () => clearInterval(timer);

    }, []);
    return (
        <section className="max-w-6xl mx-auto mt-10">

            <div className="overflow-hidden rounded-3xl bg-slate-950 text-white shadow-2xl border border-cyan-500/20">

                <div className="bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 p-8">

                    <div className="flex items-center gap-5">

                        <div className="h-16 w-16 rounded-full bg-white/10 flex items-center justify-center animate-pulse">

                            <Brain size={34} />

                        </div>

                        <div>

                            <h2 className="text-3xl font-bold">

                                AskMe AI Mission Control

                            </h2>

                            <p className="opacity-90 mt-2">

                                Building your smartest journey...

                            </p>

                        </div>

                    </div>

                </div>

                <div className="p-8">

                    <div className="mb-8">
                        <div className="mt-3 flex justify-between text-sm">

                            <span className="text-slate-400">

                                Mission Progress

                            </span>

                            <span className="font-semibold text-cyan-300">

                                {progress}%

                            </span>

                        </div>

                        <div className="h-3 rounded-full bg-slate-800 overflow-hidden">

                            <div
                                className="h-full bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 transition-all duration-300"
                                style={{
                                    width: `${progress}%`
                                }}
                            />

                        </div>

                    </div>

                    <div className="grid md:grid-cols-2 gap-5">

                        {steps.map((step) => (

                            <div
                                key={step.title}
                                className="rounded-2xl bg-slate-900 border border-slate-800 p-5 hover:border-cyan-400 transition-all"
                            >
                                <div className="flex items-start gap-4">

                                    <div className="text-cyan-400 mt-1">

                                        {step.icon}

                                    </div>

                                    <div>

                                        <h3 className="font-semibold text-lg">

                                            {step.title}

                                        </h3>

                                        <p className="text-slate-400 mt-1">

                                            {step.desc}

                                        </p>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                    <div className="mt-8 rounded-2xl bg-cyan-500/10 border border-cyan-400/20 p-5">

                        <p className={`font-semibold text-lg ${getStatus().color}`}>

                            {getStatus().title}

                        </p>
                        <p className="text-sm text-slate-500 mt-2">

                            Progress : {progress}% Complete

                        </p>

                        <p className="mt-3 text-slate-300 animate-pulse">

                            {AI_THOUGHTS[thought]}
                        </p>

                    </div>

                </div>

            </div>

        </section>
    );
}