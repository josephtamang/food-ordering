"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-white flex items-start justify-center px-6 pt-12">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-6">
          <Image src="/logo.png" alt="Foody" width={96} height={96} priority />
          <h2 className="text-2xl font-semibold text-black mt-4">Sign Up</h2>
        </div>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            className="w-full bg-[#f5f5f5] border border-transparent rounded-lg px-4 py-3 text-sm placeholder-gray-400"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full bg-[#f5f5f5] border border-transparent rounded-lg px-4 py-3 text-sm placeholder-gray-400"
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full bg-[#f5f5f5] border border-transparent rounded-lg px-4 py-3 text-sm placeholder-gray-400 pr-20"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[#b86a5b] font-medium"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full bg-[#f5f5f5] border border-transparent rounded-lg px-4 py-3 text-sm placeholder-gray-400"
          />
        </div>

        <div className="mt-8">
          <button
            onClick={() => router.push("/login")}
            className="w-full bg-[#b86a5b] hover:bg-[#c07968] text-white py-3 rounded-full font-semibold shadow-lg"
          >
            Sign Up
          </button>
        </div>

        <p className="text-center text-sm text-gray-400 mt-6">Already have an account?</p>
      </div>
    </div>
  );
}
