"use client"
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { questions } from "./questions";
import FinalScreen from "./FinalScreen";

export default function QuestionForm() {
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState<{ [key: string]: any }>({});
    const [currentLang, setCurrentLang] = useState<"pl" | "en" | "ua" | "ru" | "by">("pl");

    const handleSingle = (answer: string) => {
        const key = questions[step].key;
        setAnswers({ ...answers, [key]: answer });
        setStep(step + 1);
    };

    const handleNumber = (value: string) => {
        const key = questions[step].key;
        setAnswers({ ...answers, [key]: Number(value) });
    };

    const handleMulti = (option: string) => {
        const key = questions[step].key;
        const current = answers[key] || [];
        if (current.includes(option)) {
            setAnswers({ ...answers, [key]: current.filter((o: string) => o !== option) });
        } else {
            setAnswers({ ...answers, [key]: [...current, option] });
        }
    };

    const handleNext = () => setStep(step + 1);
    const handleRestart = () => { setStep(0); setAnswers({}); };

    const current = questions[step];
    const progressPercent = Math.round((step / questions.length) * 100);

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg">
            {/* Язык с флагами */}
            <div className="flex gap-2 justify-center mb-4">
                {[
                    { lang: "pl", label: "Polski", flag: "🇵🇱" },
                    { lang: "en", label: "English", flag: "🇬🇧" },
                    { lang: "ua", label: "Українська", flag: "🇺🇦" },
                    { lang: "ru", label: "Русский", flag: "🇷🇺" },
                    { lang: "by", label: "Беларуская", flag: "🇧🇾" },
                ].map(({ lang, label, flag }) => (
                    <button
                        key={lang}
                        className={`px-3 py-1 rounded-xl border flex items-center gap-1 transition ${currentLang === lang ? "bg-green-600 text-white border-green-600" : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"}`}
                        onClick={() => setCurrentLang(lang as any)}
                    >
                        <span>{flag}</span> <span className="text-sm font-medium">{label}</span>
                    </button>
                ))}
            </div>

            {/* Анимированный прогресс-бар */}
            <div className="w-full bg-gray-200 h-2 rounded-full mb-4 overflow-hidden">
                <motion.div
                    className="bg-green-600 h-2 rounded-full"
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ type: "spring", stiffness: 120, damping: 20 }}
                />
            </div>

            <AnimatePresence mode="wait">
                {step < questions.length ? (
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.4 }}
                    >
                        <p className="text-xl font-semibold mb-2">{current.text[currentLang]}</p>
                        {current.hint && <p className="text-gray-500 text-sm mb-4">{current.hint[currentLang]}</p>}

                        {current.type === "single" && current.options && (
                            <div className="flex flex-col gap-3">
                                {current.options[currentLang].map(opt => (
                                    <motion.button
                                        key={opt}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="bg-green-600 text-white p-3 rounded-xl shadow-md hover:bg-green-700 transition w-full text-center font-medium"
                                        onClick={() => handleSingle(opt)}
                                    >
                                        {opt}
                                    </motion.button>
                                ))}
                            </div>
                        )}

                        {current.type === "number" && (
                            <div className="flex flex-col gap-3">
                                <input type="number" className="border p-2 rounded shadow-inner" value={answers[current.key] || ""} onChange={(e) => handleNumber(e.target.value)} />
                                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-green-600 text-white px-4 py-2 rounded shadow-md hover:bg-green-700 transition w-full font-medium" onClick={handleNext}>
                                    Dalej
                                </motion.button>
                            </div>
                        )}

                        {current.type === "multi" && current.options && (
                            <div className="flex flex-col gap-3">
                                {current.options[currentLang].map(opt => (
                                    <motion.button
                                        key={opt}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className={`p-3 rounded-xl transition border shadow-inner ${answers[current.key]?.includes(opt) ? "bg-green-600 text-white" : "bg-white text-black border-gray-300 hover:bg-gray-100"}`}
                                        onClick={() => handleMulti(opt)}
                                    >
                                        {opt}
                                    </motion.button>
                                ))}
                                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="mt-3 bg-green-600 text-white px-4 py-2 rounded shadow-md hover:bg-green-700 transition w-full font-medium" onClick={handleNext}>
                                    Dalej
                                </motion.button>
                            </div>
                        )}
                    </motion.div>
                ) : (
                    <FinalScreen answers={answers} currentLang={currentLang} onRestart={handleRestart} onDownloadPDF={() => alert("PDF coming soon")} />
                )}
            </AnimatePresence>
        </div>
    );
}