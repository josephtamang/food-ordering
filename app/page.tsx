"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#8E3F2E] flex flex-col items-center justify-between px-6">
      <div className="flex-1 flex items-center justify-center">
        <Image
          src="/logo.png"
          alt="The Friends Cafe"
          width={240}
          height={240}
          priority
        />
      </div>

      <div className="w-full flex items-center justify-center pb-10">
        <button
          onClick={() => router.push("/login")}
          className="w-[90%] max-w-md bg-[#FF7A4A] hover:bg-[#ff8b63] text-white py-4 rounded-full text-lg font-semibold shadow-2xl"
        >
          Get a meal
        </button>
      </div>
    </div>
  );
}
