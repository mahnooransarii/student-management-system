"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { Student } from "@/types/student";

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const avatarColors = [
  "bg-teal-600",
  "bg-indigo-600",
  "bg-amber-600",
  "bg-rose-600",
  "bg-violet-600",
];

function colorFor(id: string) {
  const sum = id.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return avatarColors[sum % avatarColors.length];
}

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchStudents() {
    const { data, error } = await supabase
      .from("students")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching students:", error.message);
    } else {
      setStudents(data);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchStudents();
  }, []);

  async function handleDelete(id: string, name: string) {
    const confirmed = confirm(`Are you sure you want to delete this student?`);
    if (!confirmed) return;

    const { error } = await supabase.from("students").delete().eq("id", id);

    if (error) {
      alert("Error: " + error.message);
    } else {
      setStudents(students.filter((s) => s.id !== id));
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-teal-600 flex items-center justify-center">
              <span className="text-white text-sm font-bold">🎓</span>
            </div>
            <span className="font-semibold text-slate-900">Students</span>
          </Link>
          <Link
            href="/students/add"
            className="bg-teal-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors"
          >
            + Add Student
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <p className="text-slate-400">Loading...</p>
          </div>
        ) : students.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-slate-200 animate-fade-in">
            <p className="text-slate-500 mb-4">Add Your First Student.</p>
            <Link
              href="/students/add"
              className="text-teal-600 font-medium hover:underline"
            >
              No students have been added yet →
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100 overflow-hidden">
            {students.map((student, index) => (
              <div
                key={student.id}
                style={{ animationDelay: `${index * 60}ms` }}
                className="flex items-center justify-between px-5 py-4 hover:bg-slate-50 hover:shadow-sm transition-all animate-fade-in-up opacity-0"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-full ${colorFor(
                      student.id
                    )} flex items-center justify-center flex-shrink-0`}
                  >
                    <span className="text-white text-sm font-semibold">
                      {initials(student.name)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">
                      {student.name}
                    </p>
                    <p className="text-sm text-slate-500">
                      Roll No {student.roll_no} · Class {student.class}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Link
                    href={`/students/${student.id}/edit`}
                    className="text-sm text-slate-600 font-medium hover:text-teal-600 transition-colors"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(student.id, student.name)}
                    className="text-sm text-rose-600 font-medium hover:text-rose-700 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}