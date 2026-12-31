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
      "This is a frontend preview of Ironwall AI Log In. Connect your auth provider to complete login."
    );
  };

  return (
    <div className="p-[6px] 2xl:p-[8px] rounded-[16px] 2xl:rounded-[18px] border border-white/[0.08] bg-white/[0.02] w-full max-w-[460px] 2xl:max-w-[540px]">
      <div className="w-full rounded-[10px] border border-[#343434] bg-[#161616]/95 overflow-hidden">
        {/* macOS 3-dot top bar */}
        <div className="h-[34px] 2xl:h-[40px] px-3.5 2xl:px-4 border-b border-[#2e2e2e] flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
            <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
            <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
          </div>
          <span className="font-label text-[10px] 2xl:text-[11.5px] uppercase tracking-[0.08em] text-white/35">
            app.ironwall.ai
          </span>
        </div>

        {/* Label strip */}
        <div className="px-4 sm:px-6 2xl:px-7 py-2.5 2xl:py-3 bg-[#1c1c1c] border-b border-[#2e2e2e] font-label text-[10.5px] 2xl:text-[12px] uppercase tracking-[0.08em] text-[#f3b23a]">
          {mode === "signin" ? "// Log In" : "// Password Reset"}
        </div>

        <div className="p-4 sm:p-7 2xl:p-9 space-y-5 sm:space-y-6 2xl:space-y-7">
          {/* Heading */}
          <div className="space-y-1.5 2xl:space-y-2">
            <h1 className="font-heading text-[26px] sm:text-[36px] 2xl:text-[44px] leading-[1.08] text-white font-normal">
              {mode === "signin" ? "Log in to Ironwall AI" : "Reset your password"}
            </h1>
            <p className="text-[13.5px] sm:text-[14.5px] 2xl:text-[17px] leading-[1.5] text-white/60">
              {mode === "signin"
                ? "Manage firewall rules, live alerts, and red-team scans."
                : "Enter your work email and we will send you a reset link."}
            </p>
          </div>

          {statusMessage && (
            <div className="rounded-[6px] border border-[#f3b23a]/35 bg-[#231d16] px-4 py-3 text-[13.5px] 2xl:text-[15.5px] leading-[1.5] text-[#f6cf83]">
              {statusMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 2xl:space-y-5">
            {/* Work email */}
            <div className="space-y-2">
              <label
                htmlFor="signin-email"
                className="flex items-center gap-1.5 font-label text-[11.5px] 2xl:text-[13px] font-medium uppercase tracking-[0.06em] text-white/85"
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
                className="w-full h-[48px] 2xl:h-[56px] px-4 2xl:px-5 rounded-[4px] border border-white/[0.1] bg-[#1a1a1a] text-[14px] sm:text-[15px] 2xl:text-[17px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#f3b23a]/60 transition-colors"
              />
            </div>

            {/* Password */}
            {mode === "signin" && (
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="signin-password"
                    className="flex items-center gap-1.5 font-label text-[11.5px] 2xl:text-[13px] font-medium uppercase tracking-[0.06em] text-white/85"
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
                    className="font-label text-[11px] 2xl:text-[12.5px] text-white/50 hover:text-[#f3b23a] transition-colors cursor-pointer"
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
                    className="w-full h-[48px] 2xl:h-[56px] px-4 2xl:px-5 pr-16 rounded-[4px] border border-white/[0.1] bg-[#1a1a1a] text-[14px] sm:text-[15px] 2xl:text-[17px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#f3b23a]/60 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 font-label text-[10.5px] 2xl:text-[12px] uppercase tracking-[0.06em] text-white/45 hover:text-white/80 transition-colors cursor-pointer"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              className="group w-full h-[50px] 2xl:h-[58px] rounded-[4px] bg-[#ff7114] hover:bg-[#ff8330] text-black text-[14px] sm:text-[15px] 2xl:text-[17px] font-medium flex items-center justify-center gap-2.5 transition-colors cursor-pointer mt-2"
            >
              <span>
                {mode === "signin" ? "Log in" : "Reset Password"}
              </span>
              <span className="inline-flex items-center justify-center w-[20px] h-[20px] 2xl:w-[24px] 2xl:h-[24px] rounded-full bg-black text-white text-[11px] 2xl:text-[13px] leading-none transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </button>
          </form>

          {mode === "signin" ? (
            <>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-[#2e2e2e]" />
                <span className="font-label text-[10px] 2xl:text-[11.5px] uppercase tracking-[0.08em] text-white/35">
                  Or continue with
                </span>
                <div className="flex-1 h-px bg-[#2e2e2e]" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 2xl:gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setStatusMessage(
                      "Google SSO is ready to be connected to your identity provider."
                    )
                  }
                  className="h-[44px] 2xl:h-[50px] px-4 rounded-[4px] border border-[#3a3a3a] bg-[#202020] hover:bg-[#2a2a2a] hover:border-white/25 text-white/90 text-[13.5px] 2xl:text-[15.5px] font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <svg viewBox="0 0 48 48" className="w-[16px] h-[16px] 2xl:w-[19px] 2xl:h-[19px] shrink-0" aria-hidden="true">
                    <path
                      fill="#FFC107"
                      d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
                    />
                    <path
                      fill="#FF3D00"
                      d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
                    />
                    <path
                      fill="#4CAF50"
                      d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
                    />
                    <path
                      fill="#1976D2"
                      d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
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
                  className="h-[44px] 2xl:h-[50px] px-4 rounded-[4px] border border-[#3a3a3a] bg-[#202020] hover:bg-[#2a2a2a] hover:border-white/25 text-white/90 text-[13.5px] 2xl:text-[15.5px] font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-[15px] h-[15px] 2xl:w-[18px] 2xl:h-[18px] shrink-0 text-[#f3b23a]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3l7 3v6c0 4.5-3 7.9-7 9-4-1.1-7-4.5-7-9V6l7-3z" />
                    <path d="M9.5 12l1.8 1.8 3.7-3.8" />
                  </svg>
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
              ← Back to Log in
            </button>
          )}
        </div>

        {/* Bottom bar */}
        <div className="px-4 sm:px-6 2xl:px-7 py-3.5 sm:py-4 2xl:py-5 bg-[#1c1c1c] border-t border-[#2e2e2e] flex items-center justify-between gap-3 text-[13px] 2xl:text-[15px]">
          <span className="text-white/50">New to Ironwall AI?</span>
          <Link
            href="/get-access"
            className="font-medium text-[#ff7114] hover:text-[#ff8f42] transition-colors whitespace-nowrap"
          >
            Get Access →
          </Link>
        </div>
      </div>
    </div>
  );
}
