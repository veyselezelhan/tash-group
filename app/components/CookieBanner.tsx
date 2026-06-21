"use client";

import { useEffect, useState } from "react";
import { cookieContent } from "@/lib/data";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("tashgroup-cookie");

    if (!accepted) {
      setVisible(true);
    }
  }, []);

  const close = () => {
    localStorage.setItem("tashgroup-cookie", "1");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-3 left-3 right-3 z-[60] rounded-[1.4rem] border border-black/10 bg-[#f5f1e8]/90 p-4 text-sm shadow-2xl backdrop-blur-xl md:bottom-5 md:left-5 md:right-auto md:max-w-[360px]">
      <p className="text-black/70">{cookieContent.text}</p>

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={close}
          className="rounded-full bg-[#12110f] px-4 py-2 text-xs font-medium text-[#f5f1e8]"
        >
          {cookieContent.accept}
        </button>

        <button
          type="button"
          onClick={close}
          className="rounded-full border border-black/10 px-4 py-2 text-xs font-medium"
        >
          {cookieContent.deny}
        </button>
      </div>
    </div>
  );
}
