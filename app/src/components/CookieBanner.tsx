"use client";
import { useState, useEffect } from "react";

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("cookieConsent");
    if (!saved) setShow(true);
  }, []);

  const accept = () => {
    localStorage.setItem("cookieConsent", "accepted");
    setShow(false);
  };

  const reject = () => {
    localStorage.setItem("cookieConsent", "rejected");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black text-white p-4 flex justify-between items-center z-50">
      <p>This site uses cookies for better experience.</p>

      <div className="flex gap-3">
        <button
          onClick={reject}
          className="bg-gray-500 px-4 py-2"
        >
          Reject
        </button>

        <button
          onClick={accept}
          className="bg-green-600 px-4 py-2"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
