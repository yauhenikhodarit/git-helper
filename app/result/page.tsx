"use client"

import { useSearchParams } from "next/navigation"

export default function Result() {


    const params = useSearchParams()

    const data = params.get("data")

    const result = data ? JSON.parse(data) : { benefits: [] }

    return (

        <main className="flex flex-col items-center p-10 gap-4">

            <h1 className="text-2xl font-bold">
                Twoje ulgi
            </h1>

            <ul>

                {result.benefits.map((b: string, i: number) => (

                    <li key={i} className="flex gap-2 py-2">
                        ✅ {b}
                    </li>

                ))}

            </ul>
            <p className="text-2xl font-bold text-green-600">
                Możliwy zwrot podatku: {result.refund} zł
            </p>
            <p className="text-gray-500 text-sm">
                Szacunkowa kwota zwrotu na podstawie Twoich odpowiedzi
            </p>



            <button className="bg-green-600 text-white p-3 rounded-xl mt-2 hover:bg-green-700 transition">
                Wypełnij PIT za mnie
            </button>
            <a
                href="/"
                className="bg-blue-500 text-white p-3 rounded-xl mt-4"
            >
                Wypełnij ponownie
            </a>

        </main>

    )

}