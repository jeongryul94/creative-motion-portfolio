"use client";
import { Printer } from "lucide-react";

export function PrintProfile() {
  return <button type="button" onClick={() => window.print()} className="pill-link print:hidden"><Printer className="size-4" aria-hidden />인쇄 / PDF로 저장</button>;
}
