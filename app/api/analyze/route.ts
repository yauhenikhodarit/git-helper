import { NextResponse } from "next/server"

export async function POST(req: Request) {

    const data = await req.json()

    const benefits: string[] = []

    let refund = 0

    const income = Number(data.income || 0)

    if (data.children === "tak") {
        benefits.push("Ulga na dzieci")
        refund += 1112
    }

    if (data.internet === "tak") {
        benefits.push("Ulga internetowa")
        refund += 760 * 0.12
    }

    if (data.donations === "tak") {
        benefits.push("Odliczenie darowizn")
        refund += 300
    }

    if (data.married === "tak" && data.jointTax === "tak") {
        benefits.push("Wspólne rozliczenie małżonków")
        refund += income * 0.03
    }

    if (data.abroad === "tak") {
        benefits.push("Dochody zagraniczne do rozliczenia")
    }

    return NextResponse.json({
        benefits,
        refund: Math.round(refund)
    })

}