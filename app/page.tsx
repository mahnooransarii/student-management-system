import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center px-6">
      <div className="max-w-xl text-center animate-fade-in">
        <div className="mx-auto mb-6 w-14 h-14 rounded-2xl bg-teal-600 flex items-center justify-center">
       <span className="text-white text-2xl font-bold">🎓</span>
        </div>

        <h1 className="text-3xl font-bold text-slate-900 mb-3">
          Student Management System
        </h1>
        <p className="text-slate-500 mb-8">
          A comprehensive system designed to maintain, update, and manage student information in an organized manner.
        </p>

        <Link
          href="/students"
          className="inline-block bg-teal-600 text-white font-medium px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors"
        >
          View Students →
        </Link>
      </div>
    </main>
  );
}