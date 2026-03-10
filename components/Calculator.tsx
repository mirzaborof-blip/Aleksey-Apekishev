"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { usePriceStore } from "@/store/usePriceStore";
import { 
  Calculator as CalcIcon, 
  Ruler, 
  ArrowUpDown, 
  Paintbrush, 
  DoorClosed, 
  DoorOpen, 
  Maximize2, 
  Layers, 
  Truck,
  CheckCircle2,
  FileSpreadsheet
} from "lucide-react";

type MaterialType = 'profnastil' | 'evroshtaketnik' | 'rabitza' | '3d' | 'zhaluzi';

const MATERIALS = [
  { id: 'profnastil', name: 'Профнастил', image: 'https://prof-zabory.ru/images/all/profnastil.png' },
  { id: 'evroshtaketnik', name: 'Евроштакетник', image: 'https://prof-zabory.ru/images/all/euro.png' },
  { id: 'rabitza', name: 'Сетка рабица', image: 'https://prof-zabory.ru/images/all/rabitsa.png' },
  { id: '3d', name: '3D-забор', image: 'https://prof-zabory.ru/images/all/3d.png' },
  { id: 'zhaluzi', name: 'Жалюзи', image: 'https://prof-zabory.ru/images/all/zhaluzi.png' },
] as const;

export function Calculator() {
  const { prices } = usePriceStore();
  const [mounted, setMounted] = useState(false);
  const [material, setMaterial] = useState<MaterialType>('profnastil');
  const [profnastilOptionId, setProfnastilOptionId] = useState<string>(prices?.profnastilOptions?.[2]?.id || 'polimer_0_4');
  const [length, setLength] = useState<number>(100);
  const [height, setHeight] = useState<number>(2);
  const [pillarsThickness, setPillarsThickness] = useState<number>(2);
  const [painting, setPainting] = useState<boolean>(true);
  const [gatesCount, setGatesCount] = useState<number>(1);
  const [gatesWidth, setGatesWidth] = useState<number>(4);
  const [wicketsCount, setWicketsCount] = useState<number>(1);
  const [lagsCount, setLagsCount] = useState<number>(2);
  const [distance, setDistance] = useState<number>(0);
  
  // Generate a random invoice number on the client side only, or use a static one for SSR
  const [invoiceNumber] = useState("752068");

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="min-h-[600px] flex items-center justify-center">Загрузка калькулятора...</div>;

  // --- Calculations ---
  const selectedMaterialObj = MATERIALS.find(m => m.id === material) || MATERIALS[0];
  
  // Quantities
  const gatesTotalWidth = gatesCount * gatesWidth;
  const wicketsTotalWidth = wicketsCount * 1; // standard wicket width 1m
  const fenceLength = Math.max(0, length - gatesTotalWidth - wicketsTotalWidth);
  const pillars60x60Count = Math.ceil(fenceLength / 2.5);
  const pillars80x80Count = (gatesCount * 2) + (wicketsCount * 2);
  const pillars80x80Length = height + 1.5;
  
  const lagsLength = length * lagsCount;
  const paintingLength = painting ? (lagsLength + pillars60x60Count * (height + 1) + pillars80x80Count * pillars80x80Length) : 0;
  const materialArea = length * height;
  const screwsCount = Math.ceil(length * 8);

  // Prices
  const pillar60x60Price = pillarsThickness === 2 ? prices.components.pillar60x60_2mm : prices.components.pillar60x60_1_5mm;
  const pillar80x80Price = prices.components.pillar80x80;
  const lagPrice = prices.components.lag;
  const paintingPrice = prices.components.painting;
  
  let materialPrice = 0;
  let materialNameExtra = '';
  if (material === 'profnastil') {
    const options = prices?.profnastilOptions || [];
    const opt = options.find(o => o.id === profnastilOptionId) || options[2] || { priceSq: 1491, name: 'С полимерным покр. толщина 0,4мм' };
    materialPrice = opt.priceSq;
    materialNameExtra = ` ${opt.name}`;
  } else {
    materialPrice = prices.materials[material as keyof typeof prices.materials];
    materialNameExtra = ' толщиной 0,4мм';
  }

  const gatePrice = prices.components.gateBase + (gatesWidth - 4) * prices.components.gatePerMeter;
  const wicketPrice = prices.components.wicket;
  const screwPrice = prices.components.screw;

  const workFencePrice = prices.works.fence;
  const workGateWicketPrice = prices.works.gateWicket;

  // Arrays for tables
  const materialsList = [
    { name: `Столб 60x60 толщиной ${pillarsThickness} мм h${height + 1.0}`, unit: 'шт.', count: pillars60x60Count, price: pillar60x60Price },
    ...(pillars80x80Count > 0 ? [{ name: `Столб 80x80 толщиной 2 мм h${pillars80x80Length}`, unit: 'шт.', count: pillars80x80Count, price: pillar80x80Price }] : []),
    { name: `Лаги проф.труба 40x20 толщиной 1,5 мм`, unit: 'п.м.', count: lagsLength, price: lagPrice },
    ...(painting ? [{ name: `Грунтовка ГФ-021 для каркасов забора, ворот и калитки`, unit: 'п.м.', count: paintingLength, price: paintingPrice }] : []),
    { name: `${selectedMaterialObj.name}${materialNameExtra}`, unit: material === 'rabitza' ? 'п.м.' : 'м.кв.', count: material === 'rabitza' ? length : materialArea, price: materialPrice },
    ...(gatesCount > 0 ? [{ name: `Ворота распашные ${gatesWidth * 1000}x${height * 1000}мм`, unit: 'шт.', count: gatesCount, price: gatePrice }] : []),
    ...(wicketsCount > 0 ? [{ name: `Калитка 1180x${height * 1000}мм на 1-м столбе`, unit: 'шт.', count: wicketsCount, price: wicketPrice }] : []),
    { name: `Саморезы оцинкованные в цвет`, unit: 'шт.', count: screwsCount, price: screwPrice },
  ];

  const worksList = [
    { name: `Установка забора из материала: ${selectedMaterialObj.name} h${height.toFixed(1)}м`, unit: 'п.м.', count: length, price: workFencePrice },
    ...(gatesCount > 0 || wicketsCount > 0 ? [{ name: `Установка каркасов ворот и калитки`, unit: 'шт.', count: gatesCount + wicketsCount, price: workGateWicketPrice }] : []),
  ];

  const deliveryCost = distance > 70 ? (distance - 70) * 50 : 0;
  const isDeliveryFree = distance <= 70;

  // Totals
  const materialsTotal = materialsList.reduce((acc, item) => acc + item.count * item.price, 0);
  const worksTotal = worksList.reduce((acc, item) => acc + item.count * item.price, 0);
  const grandTotal = materialsTotal + worksTotal + deliveryCost;

  return (
    <div className="flex flex-col gap-8">
      
      {/* Inputs Section */}
      <div className="bg-white rounded-3xl shadow-xl border border-stone-100 p-6 md:p-10">
        <h2 className="text-2xl font-semibold mb-8 flex items-center gap-3">
          <CalcIcon className="w-6 h-6 text-orange-600" />
          Параметры забора
        </h2>

        {/* Material Selection */}
        <div className="mb-10">
          <label className="block text-sm font-medium text-stone-700 mb-4">Материал ограждения</label>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {MATERIALS.map((m) => (
              <button
                key={m.id}
                onClick={() => setMaterial(m.id as MaterialType)}
                className={`relative flex flex-col items-center p-3 rounded-2xl border-2 transition-all duration-200 overflow-hidden group ${
                  material === m.id 
                    ? 'border-orange-500 bg-orange-50/50' 
                    : 'border-stone-200 hover:border-orange-200 hover:bg-stone-50'
                }`}
              >
                <div className="w-full h-20 mb-3 rounded-xl overflow-hidden bg-stone-100 relative">
                  <Image src={m.image} alt={m.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <span className={`text-sm font-medium text-center ${material === m.id ? 'text-orange-700' : 'text-stone-600'}`}>
                  {m.name}
                </span>
                {material === m.id && (
                  <div className="absolute top-2 right-2 bg-orange-500 text-white rounded-full p-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                )}
              </button>
            ))}
          </div>
          
          {material === 'profnastil' && (
            <div className="mt-6">
              <label className="block text-sm font-medium text-stone-700 mb-2">Выбрать толщину и покрытие:</label>
              <select 
                className="w-full md:w-1/2 p-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all bg-white"
                value={profnastilOptionId}
                onChange={(e) => setProfnastilOptionId(e.target.value)}
              >
                {(prices?.profnastilOptions || []).map(opt => (
                  <option key={opt.id} value={opt.id}>{opt.name}</option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Length */}
          <div className="space-y-3">
            <label className="flex items-center justify-between text-sm font-medium text-stone-700">
              <span className="flex items-center gap-2"><Ruler className="w-4 h-4 text-stone-400" /> Длина забора (м)</span>
              <span className="text-orange-600 font-semibold">{length} м</span>
            </label>
            <input 
              type="range" min="10" max="200" step="1" 
              value={length} onChange={(e) => setLength(Number(e.target.value))}
              className="w-full accent-orange-500"
            />
          </div>

          {/* Height */}
          <div className="space-y-3">
            <label className="flex items-center justify-between text-sm font-medium text-stone-700">
              <span className="flex items-center gap-2"><ArrowUpDown className="w-4 h-4 text-stone-400" /> Высота забора (м)</span>
              <span className="text-orange-600 font-semibold">{height} м</span>
            </label>
            <input 
              type="range" min="1.5" max="3" step="0.1" 
              value={height} onChange={(e) => setHeight(Number(e.target.value))}
              className="w-full accent-orange-500"
            />
          </div>

          {/* Gates Count */}
          <div className="space-y-3">
            <label className="flex items-center justify-between text-sm font-medium text-stone-700">
              <span className="flex items-center gap-2"><DoorOpen className="w-4 h-4 text-stone-400" /> Количество ворот</span>
              <span className="text-orange-600 font-semibold">{gatesCount} шт</span>
            </label>
            <input 
              type="range" min="0" max="5" step="1" 
              value={gatesCount} onChange={(e) => setGatesCount(Number(e.target.value))}
              className="w-full accent-orange-500"
            />
          </div>

          {/* Gates Width */}
          <div className="space-y-3">
            <label className="flex items-center justify-between text-sm font-medium text-stone-700">
              <span className="flex items-center gap-2"><Maximize2 className="w-4 h-4 text-stone-400" /> Ширина ворот (м)</span>
              <span className="text-orange-600 font-semibold">{gatesWidth} м</span>
            </label>
            <input 
              type="range" min="3" max="6" step="0.5" 
              value={gatesWidth} onChange={(e) => setGatesWidth(Number(e.target.value))}
              className="w-full accent-orange-500"
              disabled={gatesCount === 0}
            />
          </div>

          {/* Wickets Count */}
          <div className="space-y-3">
            <label className="flex items-center justify-between text-sm font-medium text-stone-700">
              <span className="flex items-center gap-2"><DoorClosed className="w-4 h-4 text-stone-400" /> Количество калиток</span>
              <span className="text-orange-600 font-semibold">{wicketsCount} шт</span>
            </label>
            <input 
              type="range" min="0" max="5" step="1" 
              value={wicketsCount} onChange={(e) => setWicketsCount(Number(e.target.value))}
              className="w-full accent-orange-500"
            />
          </div>

          {/* Lags Count */}
          <div className="space-y-3">
            <label className="flex items-center justify-between text-sm font-medium text-stone-700">
              <span className="flex items-center gap-2"><Layers className="w-4 h-4 text-stone-400" /> Горизонтали (лаги)</span>
              <span className="text-orange-600 font-semibold">{lagsCount} шт</span>
            </label>
            <input 
              type="range" min="2" max="4" step="1" 
              value={lagsCount} onChange={(e) => setLagsCount(Number(e.target.value))}
              className="w-full accent-orange-500"
            />
          </div>

          {/* Distance */}
          <div className="space-y-3 md:col-span-2">
            <label className="flex items-center justify-between text-sm font-medium text-stone-700">
              <span className="flex items-center gap-2"><Truck className="w-4 h-4 text-stone-400" /> Расстояние от МКАД (км)</span>
              <span className="text-orange-600 font-semibold">{distance} км</span>
            </label>
            <input 
              type="range" min="0" max="150" step="5" 
              value={distance} onChange={(e) => setDistance(Number(e.target.value))}
              className="w-full accent-orange-500"
            />
          </div>
        </div>

        {/* Toggles */}
        <div className="mt-10 flex flex-col sm:flex-row gap-6">
          <label className="flex items-center gap-3 cursor-pointer group">
            <div className={`w-12 h-6 rounded-full transition-colors relative ${painting ? 'bg-orange-500' : 'bg-stone-200'}`}>
              <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${painting ? 'translate-x-6' : ''}`} />
            </div>
            <input type="checkbox" className="hidden" checked={painting} onChange={(e) => setPainting(e.target.checked)} />
            <span className="text-sm font-medium text-stone-700 group-hover:text-stone-900 flex items-center gap-2">
              <Paintbrush className="w-4 h-4 text-stone-400" /> Покраска каркаса
            </span>
          </label>
          
          <label className="flex items-center gap-3 cursor-pointer group">
            <div className={`w-12 h-6 rounded-full transition-colors relative ${pillarsThickness === 2 ? 'bg-orange-500' : 'bg-stone-200'}`}>
              <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${pillarsThickness === 2 ? 'translate-x-6' : ''}`} />
            </div>
            <input type="checkbox" className="hidden" checked={pillarsThickness === 2} onChange={(e) => setPillarsThickness(e.target.checked ? 2 : 1.5)} />
            <span className="text-sm font-medium text-stone-700 group-hover:text-stone-900">
              Усиленные столбы (2мм)
            </span>
          </label>
        </div>
      </div>

      {/* Results Section (Invoice Style) */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#f0f0f0] rounded-3xl shadow-xl border border-stone-200 p-6 md:p-10 overflow-x-auto"
      >
        <div className="min-w-[700px] bg-white p-8 border border-stone-300 shadow-sm">
          
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-stone-900">Ваш индивидуальный номер расчёта: {invoiceNumber}</h2>
            <p className="text-red-600 font-semibold mt-2 text-lg">Предложение действует до конца текущей недели</p>
          </div>

          {/* Materials Table */}
          <div className="mb-8">
            <h3 className="text-orange-600 italic font-semibold text-lg mb-2">Расчет стоимости материала:</h3>
            <table className="w-full border-collapse border border-stone-800 text-sm">
              <thead>
                <tr className="bg-stone-50">
                  <th className="border border-stone-800 px-3 py-2 text-left w-12">№</th>
                  <th className="border border-stone-800 px-3 py-2 text-left">Наименование</th>
                  <th className="border border-stone-800 px-3 py-2 text-left w-20">Ед.изм</th>
                  <th className="border border-stone-800 px-3 py-2 text-left w-20">Кол-во</th>
                  <th className="border border-stone-800 px-3 py-2 text-left w-28">Цена</th>
                  <th className="border border-stone-800 px-3 py-2 text-left w-36">Сумма</th>
                </tr>
              </thead>
              <tbody>
                {materialsList.map((item, i) => (
                  <tr key={i}>
                    <td className="border border-stone-800 px-3 py-2">{i + 1}</td>
                    <td className="border border-stone-800 px-3 py-2">{item.name}</td>
                    <td className="border border-stone-800 px-3 py-2">{item.unit}</td>
                    <td className="border border-stone-800 px-3 py-2">{item.count}</td>
                    <td className="border border-stone-800 px-3 py-2 text-right">{item.price.toLocaleString('ru-RU')}</td>
                    <td className="border border-stone-800 px-3 py-2 text-right">{(item.count * item.price).toLocaleString('ru-RU')} руб.</td>
                  </tr>
                ))}
                <tr className="font-bold bg-stone-50">
                  <td colSpan={5} className="border border-stone-800 px-3 py-2 text-right uppercase">Стоимость материалов:</td>
                  <td className="border border-stone-800 px-3 py-2 text-right">{materialsTotal.toLocaleString('ru-RU')} руб.</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Works Table */}
          <div className="mb-8">
            <h3 className="text-orange-600 italic font-semibold text-lg mb-2">Расчет стоимости работ:</h3>
            <table className="w-full border-collapse border border-stone-800 text-sm">
              <thead>
                <tr className="bg-stone-50">
                  <th className="border border-stone-800 px-3 py-2 text-left w-12">№</th>
                  <th className="border border-stone-800 px-3 py-2 text-left">Наименование</th>
                  <th className="border border-stone-800 px-3 py-2 text-left w-20">Ед.изм</th>
                  <th className="border border-stone-800 px-3 py-2 text-left w-20">Кол-во</th>
                  <th className="border border-stone-800 px-3 py-2 text-left w-28">Цена</th>
                  <th className="border border-stone-800 px-3 py-2 text-left w-36">Сумма</th>
                </tr>
              </thead>
              <tbody>
                {worksList.map((item, i) => (
                  <tr key={i}>
                    <td className="border border-stone-800 px-3 py-2">{i + 1}</td>
                    <td className="border border-stone-800 px-3 py-2">{item.name}</td>
                    <td className="border border-stone-800 px-3 py-2">{item.unit}</td>
                    <td className="border border-stone-800 px-3 py-2">{item.count}</td>
                    <td className="border border-stone-800 px-3 py-2 text-right">{item.price.toLocaleString('ru-RU')}</td>
                    <td className="border border-stone-800 px-3 py-2 text-right">{(item.count * item.price).toLocaleString('ru-RU')} руб.</td>
                  </tr>
                ))}
                <tr className="font-bold bg-stone-50">
                  <td colSpan={5} className="border border-stone-800 px-3 py-2 text-right uppercase">Стоимость монтажа:</td>
                  <td className="border border-stone-800 px-3 py-2 text-right">{worksTotal.toLocaleString('ru-RU')} руб.</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Delivery Table */}
          <div className="mb-12">
            <h3 className="text-orange-600 italic font-semibold text-lg mb-2">Доставка:</h3>
            <table className="w-full border-collapse border border-stone-800 text-sm">
              <thead>
                <tr className="bg-stone-50">
                  <th className="border border-stone-800 px-3 py-2 text-left w-12">№</th>
                  <th className="border border-stone-800 px-3 py-2 text-left">Наименование</th>
                  <th className="border border-stone-800 px-3 py-2 text-left w-20">Ед.изм</th>
                  <th className="border border-stone-800 px-3 py-2 text-left w-20">Кол-во</th>
                  <th className="border border-stone-800 px-3 py-2 text-left w-36">Сумма</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-stone-800 px-3 py-2">1</td>
                  <td className="border border-stone-800 px-3 py-4 text-lg" colSpan={3}>
                    {isDeliveryFree 
                      ? `Для Вашего забора Доставка до 70 км от МКАД в Подарок!` 
                      : `Доставка ${distance} км от МКАД (первые 70 км бесплатно)`}
                  </td>
                  <td className="border border-stone-800 px-3 py-2 text-right">
                    {deliveryCost > 0 ? `${deliveryCost.toLocaleString('ru-RU')} руб.` : ''}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Grand Total */}
          <div className="border border-stone-800 flex items-stretch">
            <div className="flex-1 px-4 py-4 text-xl text-stone-700 flex items-center">
              Итоговая стоимость договора
            </div>
            <div className="px-6 py-4 text-3xl font-bold text-stone-900 border-l border-stone-800 bg-stone-50 min-w-[250px] text-right">
              {grandTotal.toLocaleString('ru-RU')} руб.
            </div>
          </div>

        </div>
      </motion.div>

    </div>
  );
}
