import QRGenerator from '@/components/QRGenerator'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 px-4">
          <div className="inline-flex items-center gap-2 sm:gap-3 bg-white dark:bg-gray-800 px-4 sm:px-6 py-3 rounded-full shadow-lg mb-4">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm sm:text-lg">QR</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              QR Platba
            </h1>
          </div>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto px-4">
            Zdarma vytvořte QR kód pro bankovní platbu podle českého standardu SPAYD.
            Okamžité generování, stažení a tisk.
          </p>
        </div>
        <QRGenerator />
      </div>
    </main>
  )
}