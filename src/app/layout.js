import './globals.css';

export const metadata = {
  title: 'Water Quality Assessment Dashboard',
  description: 'Smart water quality monitoring system with rule-based evaluation',
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
