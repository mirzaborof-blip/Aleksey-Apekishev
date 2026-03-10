"use client";

import { useEffect, useState } from "react";
import { usePriceStore, Prices, ProfnastilOption } from "@/store/usePriceStore";
import { Save, AlertCircle, CheckCircle2 } from "lucide-react";

export default function AdminPage() {
  const { prices, updatePrices } = usePriceStore();
  const [localPrices, setLocalPrices] = useState<Prices | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setLocalPrices(prices);
  }, [prices]);

  if (!mounted || !localPrices) return <div className="p-8">Загрузка...</div>;

  const handleSave = () => {
    updatePrices(localPrices);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleChange = (category: keyof Prices, key: string, value: string) => {
    const numValue = parseFloat(value) || 0;
    setLocalPrices(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        [category]: {
          ...prev[category as keyof Prices],
          [key]: numValue
        }
      };
    });
  };

  const handleProfnastilChange = (id: string, value: string) => {
    const numValue = parseFloat(value) || 0;
    setLocalPrices(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        profnastilOptions: (prev.profnastilOptions || []).map(opt => 
          opt.id === id ? { ...opt, priceSq: numValue } : opt
        )
      };
    });
  };

  return (
    <div className="min-h-screen bg-stone-50 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-stone-200 p-8">
        <div className="flex justify-between items-center mb-8 pb-6 border-b border-stone-100">
          <div>
            <h1 className="text-3xl font-bold text-stone-900">Панель администратора</h1>
            <p className="text-stone-500 mt-2">Управление ценами калькулятора</p>
          </div>
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-medium transition-colors"
          >
            <Save className="w-5 h-5" />
            Сохранить изменения
          </button>
        </div>

        {isSaved && (
          <div className="mb-8 p-4 bg-green-50 border border-green-200 text-green-700 rounded-xl flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5" />
            Цены успешно сохранены!
          </div>
        )}

        <div className="space-y-10">
          {/* Materials */}
          <section>
            <h2 className="text-xl font-bold text-stone-800 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center text-sm">1</span>
              Базовые материалы (за м.кв / п.м)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(localPrices.materials).map(([key, value]) => (
                <div key={key} className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-stone-600 capitalize">{key}</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      value={value}
                      onChange={(e) => handleChange('materials', key, e.target.value)}
                      className="w-full p-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none"
                    />
                    <span className="absolute right-4 top-3 text-stone-400">₽</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Profnastil Options */}
          <section>
            <h2 className="text-xl font-bold text-stone-800 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center text-sm">2</span>
              Профнастил (варианты покрытия и толщины)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(localPrices?.profnastilOptions || []).map((opt) => (
                <div key={opt.id} className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-stone-600">{opt.name}</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      value={opt.priceSq}
                      onChange={(e) => handleProfnastilChange(opt.id, e.target.value)}
                      className="w-full p-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none"
                    />
                    <span className="absolute right-4 top-3 text-stone-400">₽</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Components */}
          <section>
            <h2 className="text-xl font-bold text-stone-800 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center text-sm">3</span>
              Комплектующие
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(localPrices.components).map(([key, value]) => (
                <div key={key} className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-stone-600">{key}</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      value={value}
                      onChange={(e) => handleChange('components', key, e.target.value)}
                      className="w-full p-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none"
                    />
                    <span className="absolute right-4 top-3 text-stone-400">₽</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Works */}
          <section>
            <h2 className="text-xl font-bold text-stone-800 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center text-sm">4</span>
              Работы
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(localPrices.works).map(([key, value]) => (
                <div key={key} className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-stone-600">{key}</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      value={value}
                      onChange={(e) => handleChange('works', key, e.target.value)}
                      className="w-full p-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none"
                    />
                    <span className="absolute right-4 top-3 text-stone-400">₽</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
