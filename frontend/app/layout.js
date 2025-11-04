
import './globals.css';

export const metadata = {
  title: 'Employee Directory',
  description: 'Directory app with GraphQL + Next.js + Apollo'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-slate-50">
          <header className="bg-white shadow">
            <div className="max-w-5xl mx-auto px-4 py-4">
              <h1 className="text-xl font-semibold">Employee Directory</h1>
            </div>
          </header>
          <main className="max-w-5xl mx-auto px-4 py-6">{children}</main>
        </div>
      </body>
    </html>
  );
}
