import { Calculator } from "@/components/Calculator";
import { Phone, Menu, MapPin } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900 selection:bg-orange-200">
      {/* Header */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/logo.svg" alt="Проф-Заборы" className="h-12 w-auto" />
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-2 text-stone-600">
              <MapPin className="w-5 h-5 text-orange-500" />
              <span className="text-sm font-medium">Москва и МО</span>
            </div>
            <div className="flex flex-col items-end">
              <a href="tel:+74992815961" className="text-lg font-bold text-stone-900 hover:text-orange-500 transition-colors flex items-center gap-2">
                <Phone className="w-5 h-5 text-orange-500" />
                +7 (499) 281-59-61
              </a>
              <span className="text-xs text-stone-500">Ежедневно с 9:00 до 21:00</span>
            </div>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-lg font-medium transition-colors">
              Вызвать замерщика
            </button>
          </div>

          <button className="md:hidden p-2 text-stone-600">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-16 pb-16 md:pt-24 md:pb-24 overflow-hidden bg-stone-900">
        <div className="absolute inset-0 bg-[url('https://prof-zabory.ru/images/26/banner-26-1.jpg')] bg-cover bg-center opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900 via-stone-900/80 to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10 max-w-6xl">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
              Калькулятор стоимости забора под ключ
            </h1>
            <p className="text-lg md:text-xl text-stone-300 mb-10">
              Рассчитайте точную стоимость материалов и монтажа ограждения для вашего участка в Москве и Московской области.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <Calculator />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 py-8 text-center text-stone-400">
        <div className="container mx-auto px-4">
          <p>© {new Date().getFullYear()} Проф-Заборы. Все права защищены.</p>
          <a href="/admin" className="text-sm text-stone-600 hover:text-orange-500 mt-4 inline-block transition-colors">
            Панель администратора
          </a>
        </div>
      </footer>
    </main>
  );
}
