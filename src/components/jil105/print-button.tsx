"use client";

import { Printer } from "lucide-react";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="flex items-center gap-2 rounded-xl bg-brand-1 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-2"
    >
      <Printer size={16} /> Хэвлэх / PDF хадгалах
    </button>
  );
}
