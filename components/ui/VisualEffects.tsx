"use client";

import dynamic from "next/dynamic";

import CustomCursor from "@/components/ui/CustomCursor";

const SplashCursor = dynamic(() => import("@/components/ui/SplashCursor"));

export default function VisualEffects() {
  return (
    <>
      <CustomCursor />
      <SplashCursor />
    </>
  );
}
