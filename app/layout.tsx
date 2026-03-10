import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'Калькулятор забора | Рассчитать стоимость онлайн',
  description: 'Калькулятор стоимости забора. Рассчитайте примерную стоимость материалов и установки ограждения для вашего участка.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
