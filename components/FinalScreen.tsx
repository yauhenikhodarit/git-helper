"use client"
import React from "react";
import { motion } from "framer-motion";
import { finalScreenContent } from "./finalScreenContent";

type Props = {
    answers: { [key: string]: any };
    currentLang: "pl" | "en" | "ua" | "ru" | "by";
    onRestart: () => void;
    onDownloadPDF: () => void;
};

export default function FinalScreen({ answers, currentLang, onRestart, onDownloadPDF }: Props) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.5 }}
            className="p-6 max-w-md mx-auto bg-white rounded-xl shadow-md"
        >
            <h1 className="text-2xl font-bold mb-4">{finalScreenContent.title[currentLang]}</h1>

            <div className="mb-4">
                <h2 className="font-semibold">{finalScreenContent.answersLabel[currentLang]}</h2>
                <ul className="list-disc list-inside">
                    {Object.entries(answers).map(([key, val]) => (
                        <li key={key}>{key}: {Array.isArray(val) ? val.join(", ") : val}</li>
                    ))}
                </ul>
            </div>

            <div className="mb-4">
                <h2 className="font-semibold">{finalScreenContent.ulgHeader[currentLang]}</h2>
                <ul className="list-disc list-inside">
                    {finalScreenContent.ulgList.map((ulga) => (
                        <li key={ulga.key}>
                            {ulga.label[currentLang]}: {ulga.available ? "✅" : "❌"} - {ulga.estimatedReturn} PLN
                        </li>
                    ))}
                </ul>
            </div>

            <p className="text-sm text-gray-500 mb-4">{finalScreenContent.disclaimer[currentLang]}</p>

            <div className="flex flex-col sm:flex-row gap-2">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    onClick={onDownloadPDF}
                >
                    {finalScreenContent.buttons.downloadPDF[currentLang]}
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                    onClick={onRestart}
                >
                    {finalScreenContent.buttons.restart[currentLang]}
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                    onClick={() => alert("Consult us")}
                >
                    {finalScreenContent.buttons.consult[currentLang]}
                </motion.button>
            </div>
        </motion.div>
    );
}