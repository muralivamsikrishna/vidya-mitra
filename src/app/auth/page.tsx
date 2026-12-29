"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck, ArrowRight, Info } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useApp } from "@/components/layout/app-providers";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function AuthPage() {
  const { status, toast } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const client = createSupabaseBrowserClient();
    if (!client) {
      toast(
        "Supabase credentials are not configured. Continue in Demo Mode without signing in.",
        "info"
      );
      return;
    }

    setLoading(true);
    try {
      const res =
        mode === "signin"
          ? await client.auth.signInWithPassword({ email, password })
          : await client.auth.signUp({ email, password });
      if (res.error) {
        toast(res.error.message, "error");
      } else {
        toast(
          mode === "signin"
            ? "Signed in successfully!"
            : "Account created! Check your email if confirmation is enabled.",
          "success"
        );
      }
    } catch {
      toast("Authentication error. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FB]">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <Card className="w-full max-w-md">
          <CardHeader>
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] mb-2">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <CardTitle>
              {mode === "signin" ? "Sign In to Vidya Mitra" : "Create Account"}
            </CardTitle>
            <CardDescription>
              Sync student sessions, knowledge gaps, and private school notices with Supabase Auth & Row Level Security.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!status.supabaseConfigured && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900 flex items-start gap-2.5">
                <Info className="h-4 w-4 shrink-0 mt-0.5 text-amber-700" />
                <div>
                  <p className="font-bold">Supabase is not configured in .env.local</p>
                  <p className="mt-0.5">
                    You can explore every feature right now in Demo Mode using local browser storage.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#14213D] mb-1">
                  Email
                </label>
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="learner@school.edu"
                  disabled={!status.supabaseConfigured}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#14213D] mb-1">
                  Password
                </label>
                <Input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  disabled={!status.supabaseConfigured}
                />
              </div>
              <Button
                type="submit"
                className="w-full"
                disabled={loading || !status.supabaseConfigured}
              >
                {loading
                  ? "Please wait…"
                  : mode === "signin"
                  ? "Sign In"
                  : "Create Account"}
              </Button>
            </form>

            <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
                className="font-semibold text-[#2563EB] hover:underline cursor-pointer"
              >
                {mode === "signin"
                  ? "Need an account? Sign up"
                  : "Already have an account? Sign in"}
              </button>
              <Link
                href="/get-started"
                className="inline-flex items-center gap-1 font-semibold text-[#14213D] hover:underline"
              >
                Continue Demo
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
