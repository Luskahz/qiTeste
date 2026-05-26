import type { EnvironmentSnapshot } from "@/domain/types/answer.types";

function detectDeviceType(userAgent: string, screenWidth: number) {
  if (/ipad|tablet/i.test(userAgent)) {
    return "TABLET" as const;
  }

  if (/mobile|iphone|android/i.test(userAgent) || screenWidth < 768) {
    return "MOBILE" as const;
  }

  if (screenWidth >= 768) {
    return "DESKTOP" as const;
  }

  return "UNKNOWN" as const;
}

function detectBrowser(userAgent: string) {
  if (/edg\//i.test(userAgent)) {
    return "Edge";
  }

  if (/chrome|crios/i.test(userAgent) && !/edg\//i.test(userAgent)) {
    return "Chrome";
  }

  if (/safari/i.test(userAgent) && !/chrome|crios|android/i.test(userAgent)) {
    return "Safari";
  }

  if (/firefox|fxios/i.test(userAgent)) {
    return "Firefox";
  }

  return "Unknown";
}

function detectPlatform(userAgent: string) {
  if (/iphone|ipad|ios/i.test(userAgent)) {
    return "iOS";
  }

  if (/android/i.test(userAgent)) {
    return "Android";
  }

  if (/win/i.test(userAgent)) {
    return "Windows";
  }

  if (/mac/i.test(userAgent)) {
    return "macOS";
  }

  if (/linux/i.test(userAgent)) {
    return "Linux";
  }

  return "Unknown";
}

export function buildEnvironmentSnapshot(): EnvironmentSnapshot {
  const userAgent = window.navigator.userAgent;

  return {
    deviceType: detectDeviceType(userAgent, window.innerWidth),
    platform: detectPlatform(userAgent),
    browser: detectBrowser(userAgent),
    screenWidth: window.innerWidth,
    screenHeight: window.innerHeight,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    locale: window.navigator.language
  };
}
