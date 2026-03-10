export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-stone-900 mb-4">Страница не найдена</h2>
        <p className="text-stone-600 mb-8">Запрашиваемая страница не существует.</p>
        <a href="/" className="bg-orange-500 text-white px-6 py-3 rounded-xl hover:bg-orange-600 transition-colors">
          На главную
        </a>
      </div>
    </div>
  );
}
