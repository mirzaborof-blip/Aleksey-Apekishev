"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-stone-900 mb-4">Что-то пошло не так!</h2>
        <p className="text-stone-600 mb-8">{error.message || "Произошла непредвиденная ошибка."}</p>
        <button
          onClick={() => reset()}
          className="bg-orange-500 text-white px-6 py-3 rounded-xl hover:bg-orange-600 transition-colors"
        >
          Попробовать снова
        </button>
      </div>
    </div>
  );
}
