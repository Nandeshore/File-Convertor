import './globals.css';

export const metadata = {
  title: 'Image Converter',
  description: 'Convert your images online',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
