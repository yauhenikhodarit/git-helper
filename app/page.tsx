"use client"
import QuestionForm from "../components/QuestionForm";

export default function Page() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="p-6 max-w-xl bg-white rounded shadow">
        <h1 className="text-2xl font-bold mb-4 text-center">PIT Helper</h1>
        <p className="mb-6 text-center">Wypełnij PIT szybko i bez błędów</p>
        <QuestionForm />
      </div>
    </main>
  );
}