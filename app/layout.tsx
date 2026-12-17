import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'REYVO | Experiencia automotriz',
  description:
    'Explora una experiencia automotriz cinematográfica: diseño, rendimiento y tecnología en REYVO.',
  keywords: 'REYVO, automóviles, superdeportivos, experiencia automotriz, motos',
  openGraph: {
    title: 'REYVO | Experiencia automotriz',
    description: 'Explora REYVO.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-[#050505] text-white antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
