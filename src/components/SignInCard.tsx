"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function SignInCard() {
  const [mode, setMode] = useState<"signin" | "forgot">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "forgot") {
      setStatusMessage(
        `If an account exists for ${email || "your email"}, we sent a password reset link.`
      );
      return;
    }
    setStatusMessage(
      "This is a frontend preview of ZeroDrift Sign In. Connect your auth provider to complete login."
    );
  };

  return (
    <div className="p-[6px] rounded-[16px] border border-white/[0.08] bg-white/[0.02] w-full max-w-[460px]">
      <div className="w-full rounded-[10px] border border-[#343434] bg-[#161616]/95 overflow-hidden">
        {/* macOS 3-dot top bar */}
        <div className="h-[34px] px-3.5 border-b border-[#2e2e2e] flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
            <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
            <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
          </div>
          <span className="font-label text-[10px] uppercase tracking-[0.08em] text-white/35">
            app.zerodrift.ai
          </span>
        </div>

        {/* Label strip */}
        <div className="px-6 py-2.5 bg-[#1c1c1c] border-b border-[#2e2e2e] font-label text-[10.5px] uppercase tracking-[0.08em] text-[#f3b23a]">
          {mode === "signin" ? "// Sign In" : "// Password Recovery"}
        </div>

        <div className="p-6 sm:p-7 space-y-6">
          {/* Heading */}
          <div className="space-y-1.5">
            <h1 className="font-heading text-[32px] sm:text-[36px] leading-[1.08] text-white font-normal">
              {mode === "signin" ? "Sign in to ZeroDrift" : "Reset your password"}
            </h1>
            <p className="text-[14.5px] leading-[1.5] text-white/60">
              {mode === "signin"
                ? "Access your policies, live verdicts, and audit evidence."
                : "Enter your work email and we will send you a recovery link."}
            </p>
          </div>

          {statusMessage && (
            <div className="rounded-[6px] border border-[#f3b23a]/35 bg-[#231d16] px-4 py-3 text-[13.5px] leading-[1.5] text-[#f6cf83]">
              {statusMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Work email */}
            <div className="space-y-2">
              <label
                htmlFor="signin-email"
                className="flex items-center gap-1.5 font-label text-[11.5px] font-medium uppercase tracking-[0.06em] text-white/85"
              >
                <span className="text-[#f3b23a]">→</span>
                <span>Work email</span>
              </label>
              <input
                id="signin-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setStatusMessage(null);
                }}
                placeholder="name@company.com"
                className="w-full h-[48px] px-4 rounded-[4px] border border-white/[0.1] bg-[#1a1a1a] text-[15px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#f3b23a]/60 transition-colors"
              />
            </div>

            {/* Password */}
            {mode === "signin" && (
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="signin-password"
                    className="flex items-center gap-1.5 font-label text-[11.5px] font-medium uppercase tracking-[0.06em] text-white/85"
                  >
                    <span className="text-[#f3b23a]">→</span>
                    <span>Password</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setMode("forgot");
                      setStatusMessage(null);
                    }}
                    className="font-label text-[11px] text-white/50 hover:text-[#f3b23a] transition-colors cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    id="signin-password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setStatusMessage(null);
                    }}
                    placeholder="Enter your password"
                    className="w-full h-[48px] px-4 pr-16 rounded-[4px] border border-white/[0.1] bg-[#1a1a1a] text-[15px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#f3b23a]/60 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 font-label text-[10.5px] uppercase tracking-[0.06em] text-white/45 hover:text-white/80 transition-colors cursor-pointer"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              className="group w-full h-[50px] rounded-[4px] bg-[#ff7114] hover:bg-[#ff8330] text-black text-[15px] font-medium flex items-center justify-center gap-2.5 transition-colors cursor-pointer mt-2"
            >
              <span>
                {mode === "signin" ? "Sign in" : "Send recovery link"}
              </span>
              <span className="inline-flex items-center justify-center w-[20px] h-[20px] rounded-full bg-black text-white text-[11px] leading-none transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </button>
          </form>

          {mode === "signin" ? (
            <>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-[#2e2e2e]" />
                <span className="font-label text-[10px] uppercase tracking-[0.08em] text-white/35">
                  Or continue with
                </span>
                <div className="flex-1 h-px bg-[#2e2e2e]" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setStatusMessage(
                      "Google SSO is ready to be connected to your identity provider."
                    )
                  }
                  className="h-[44px] px-4 rounded-[4px] border border-[#3a3a3a] bg-[#202020] hover:bg-[#2a2a2a] hover:border-white/25 text-white/90 text-[13.5px] font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <svg viewBox="0 0 24 24" className="w-[15px] h-[15px]" aria-hidden="true">
                    <path
                      fill="#EA4335"
                      d="M12 10.2v3.9h5.4c-.2 1.2-1.4 3.6-5.4 3.6-3.2 0-5.9-2.7-5.9-6s2.7-6 5.9-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.1 14.6 2.2 12 2.2 6.6 2.2 2.2 6.6 2.2 12s4.4 9.8 9.8 9.8c5.6 0 9.4-4 9.4-9.5 0-.6-.1-1.1-.2-1.6H12z"
                    />
                  </svg>
                  <span>Google</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setStatusMessage(
                      "Enterprise SAML SSO is available for Business and Enterprise plans."
                    )
                  }
                  className="h-[44px] px-4 rounded-[4px] border border-[#3a3a3a] bg-[#202020] hover:bg-[#2a2a2a] hover:border-white/25 text-white/90 text-[13.5px] font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>SAML SSO</span>
                </button>
              </div>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMode("signin");
                setStatusMessage(null);
              }}
              className="w-full font-label text-[12px] text-white/60 hover:text-white transition-colors cursor-pointer"
            >
              ← Back to Sign in
            </button>
          )}
        </div>

        {/* Bottom bar */}
        <div className="px-6 py-4 bg-[#1c1c1c] border-t border-[#2e2e2e] flex items-center justify-between gap-3 text-[13px]">
          <span className="text-white/50">New to ZeroDrift?</span>
          <Link
            href="/demo"
            className="font-medium text-[#ff7114] hover:text-[#ff8f42] transition-colors"
          >
            Get a Demo →
          </Link>
        </div>
      </div>
    </div>
  );
}
