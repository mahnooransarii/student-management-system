"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function VerifyPage() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading"
  );
  const [studentName, setStudentName] = useState("");

  useEffect(() => {
    async function verify() {
      if (!token) {
        setStatus("error");
        return;
      }

      // Pehle token se student dhoondo
      const { data, error: fetchError } = await supabase
        .from("students")
        .select("*")
        .eq("verification_token", token)
        .single();

      if (fetchError || !data) {
        setStatus("error");
        return;
      }

      // Phir is_verified ko true kar do
      const { error: updateError } = await supabase
        .from("students")
        .update({ is_verified: true })
        .eq("verification_token", token);

      if (updateError) {
        setStatus("error");
        return;
      }

      setStudentName(data.name);
      setStatus("success");
    }

    verify();
  }, [token]);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6">
      <div className="max-w-sm w-full bg-white rounded-xl border border-slate-200 p-8 text-center animate-fade-in-up">
        {status === "loading" && (
          <p className="text-slate-500">Verifying...</p>
        )}

        {status === "success" && (
          <>
            <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center">
              <span className="text-teal-600 text-xl">✓</span>
            </div>
            <h1 className="text-lg font-semibold text-slate-900 mb-2">
              Verification Successful!
            </h1>
            <p className="text-sm text-slate-500 mb-6">
              {studentName}, your email has been successfully verified.
            </p>
          </>
        )}

        {status === "error" && (
          <>
            <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center">
              <span className="text-rose-600 text-xl">✕</span>
            </div>
            <h1 className="text-lg font-semibold text-slate-900 mb-2">
                Invalid link
            </h1>
            <p className="text-sm text-slate-500 mb-6">
              This verification link is invalid or has expired.
            </p>
          </>
        )}

        <Link
          href="/students"
          className="text-sm font-medium text-teal-600 hover:underline"
        >
          ← Back to Students List
        </Link>
      </div>
    </div>
  );
}