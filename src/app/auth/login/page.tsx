"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Mail, Lock, ArrowRight } from "lucide-react";
import { useAppStore } from "@/lib/store";
import toast from "react-hot-toast";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAppStore();
  const router = useRouter();

  const fillDemo = () => {
    setEmail("alex@taggz.io");
    setPassword("demo1234");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }
    if (email !== "alex@taggz.io" || password !== "demo1234") {
      toast.error("Invalid credentials. Use the demo account below.");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    login(email, password);
    toast.success("Welcome back, Alex!");
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-bg-primary flex">
      {/* Left - Branding (desktop only) */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-bg-secondary via-bg-primary to-bg-secondary relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--accent)_0%,_transparent_50%)] opacity-10" />
        <div className="relative z-10 p-12 max-w-md">
          <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center mb-8">
            <span className="text-on-accent font-bold text-2xl">T</span>
          </div>
          <h1 className="text-4xl font-bold text-text-primary mb-4">
            Welcome Back
          </h1>
          <p className="text-text-secondary text-lg leading-relaxed">
            Sign in to discover events, manage your tickets, and connect with
            your community.
          </p>
        </div>
      </div>

      {/* Right - Form */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
              <span className="text-on-accent font-bold text-lg">T</span>
            </div>
            <span className="font-bold text-xl text-text-primary">Taggz</span>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-2">
            Welcome Back
          </h2>
          <p className="text-text-secondary mb-8">
            Sign in to your account to continue
          </p>

          {/* Demo Credentials */}
          <button
            type="button"
            onClick={fillDemo}
            className="w-full bg-accent/10 border border-accent/20 rounded-xl p-4 mb-6 text-left hover:bg-accent/15 transition-colors"
          >
            <p className="text-xs font-semibold text-accent mb-1.5">DEMO ACCOUNT &mdash; click to auto-fill</p>
            <div className="flex items-center gap-6 text-sm">
              <span className="text-text-secondary">
                Email: <strong className="text-text-primary font-mono">alex@taggz.io</strong>
              </span>
              <span className="text-text-secondary">
                Pass: <strong className="text-text-primary font-mono">demo1234</strong>
              </span>
            </div>
          </button>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Email
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="curator@taggz.io"
                  className="w-full bg-bg-card border border-border rounded-xl pl-11 pr-4 py-3.5 text-sm text-text-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full bg-bg-card border border-border rounded-xl pl-11 pr-12 py-3.5 text-sm text-text-primary"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-border bg-bg-card accent-accent"
                />
                Remember me
              </label>
              <a
                href="#"
                className="text-sm text-accent hover:underline"
              >
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-accent text-on-accent py-3.5 rounded-xl font-semibold hover:bg-accent-hover transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-on-accent/30 border-t-bg-primary rounded-full animate-spin" />
              ) : (
                <>
                  Sign In <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-border" />
            <span className="text-text-muted text-sm">Or continue with</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 py-3 bg-bg-card border border-border rounded-xl text-sm font-medium text-text-secondary hover:border-accent/30 transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Google
            </button>
            <button className="flex items-center justify-center gap-2 py-3 bg-bg-card border border-border rounded-xl text-sm font-medium text-text-secondary hover:border-accent/30 transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.18 0-.36-.02-.53-.06-.01-.18-.04-.56-.04-.95 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.22.05.44.05.67zm3.44 7.95c-.1.06-2.444 1.41-2.444 4.33 0 3.38 2.97 4.58 3.06 4.6-.01.06-.47 1.68-1.58 3.32-.96 1.42-1.96 2.84-3.52 2.84-1.52 0-2.04-.95-3.87-.95-1.78 0-2.43.97-3.83.97-1.43 0-2.41-1.31-3.53-2.91-1.28-1.87-2.37-4.79-2.37-7.54 0-4.43 2.88-6.78 5.72-6.78 1.5 0 2.76 1 3.71 1 .92 0 2.35-1.06 4.08-1.06.67 0 3.05.06 4.56 2.3z" />
              </svg>
              Apple
            </button>
          </div>

          <p className="mt-8 text-center text-sm text-text-secondary">
            Don&apos;t have an account?{" "}
            <Link href="/auth/signup" className="text-accent font-semibold hover:underline">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
