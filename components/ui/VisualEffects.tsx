"use client";

import dynamic from "next/dynamic";
import {
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";

const CustomCursor = dynamic(
  () => import("@/components/ui/CustomCursor"),
  { ssr: false }
);

const SplashCursor = dynamic(
  () => import("@/components/ui/SplashCursor"),
  { ssr: false }
);

function subscribeToVisualEffects(
  onStoreChange: () => void
) {
  const finePointer = window.matchMedia(
    "(pointer: fine)"
  );
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  finePointer.addEventListener(
    "change",
    onStoreChange
  );
  reducedMotion.addEventListener(
    "change",
    onStoreChange
  );

  return () => {
    finePointer.removeEventListener(
      "change",
      onStoreChange
    );
    reducedMotion.removeEventListener(
      "change",
      onStoreChange
    );
  };
}

function getVisualEffectsSnapshot() {
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  );
}

function getServerVisualEffectsSnapshot() {
  return false;
}

type WindowWithOptionalIdle = Omit<
  Window,
  "requestIdleCallback" | "cancelIdleCallback"
> & {
  requestIdleCallback?: (
    callback: IdleRequestCallback,
    options?: IdleRequestOptions
  ) => number;
  cancelIdleCallback?: (handle: number) => void;
};

export default function VisualEffects() {
  const canRenderEffects =
    useSyncExternalStore(
      subscribeToVisualEffects,
      getVisualEffectsSnapshot,
      getServerVisualEffectsSnapshot
    );

  const [showSplashCursor, setShowSplashCursor] =
    useState(false);

  useEffect(() => {
    const root = document.documentElement;

    if (!canRenderEffects) {
      root.removeAttribute("data-custom-cursor");

      return;
    }

    root.dataset.customCursor = "true";

    const browserWindow =
      window as WindowWithOptionalIdle;

    let timeoutId: number | undefined;
    let idleId: number | undefined;

    if (browserWindow.requestIdleCallback) {
      idleId = browserWindow.requestIdleCallback(
        () => setShowSplashCursor(true),
        { timeout: 1500 }
      );
    } else {
      timeoutId = browserWindow.setTimeout(
        () => setShowSplashCursor(true),
        800
      );
    }

    return () => {
      root.removeAttribute("data-custom-cursor");

      if (idleId !== undefined) {
        browserWindow.cancelIdleCallback?.(
          idleId
        );
      }

      if (timeoutId !== undefined) {
        browserWindow.clearTimeout(
          timeoutId
        );
      }
    };
  }, [canRenderEffects]);

  if (!canRenderEffects) {
    return null;
  }

  return (
    <>
      <CustomCursor />
      {showSplashCursor && <SplashCursor />}
    </>
  );
}
