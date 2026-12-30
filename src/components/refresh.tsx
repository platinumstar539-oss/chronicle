"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
export function Refresh() {
  const router = useRouter();
  useEffect(() => { const i = setInterval(() => router.refresh(), 3000); return () => clearInterval(i); }, [router]);
  return null;
}
