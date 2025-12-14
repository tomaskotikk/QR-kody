'use client'

import { useRef } from 'react'
import QRCode from 'qrcode.react'
import { Download, Copy, Printer, Settings, QrCode } from 'lucide-react'
import toast from 'react-hot-toast'

interface QRDisplayProps {
  spaydString: string
  size: 'small' | 'medium' | 'large'
  onSizeChange: (size: 'small' | 'medium' | 'large') => void
}

const sizeMap = {
  small: 200,
  medium: 300,
  large: 400,
}

const responsiveSizeMap = {
  small: { default: 200, mobile: 180 },
  medium: { default: 300, mobile: 250 },
  large: { default: 400, mobile: 300 },
}

export default function QRDisplay({ spaydString, size, onSizeChange }: QRDisplayProps) {
  const qrRef = useRef<HTMLDivElement>(null)

  // Detekce mobilního zařízení
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640

  // Získání velikosti QR kódu s ohledem na responsive design
  const getQRSize = () => {
    const sizeConfig = responsiveSizeMap[size]
    return isMobile ? sizeConfig.mobile : sizeConfig.default
  }

  const downloadQR = () => {
    const canvas = qrRef.current?.querySelector('canvas')
    if (canvas) {
      const link = document.createElement('a')
      link.download = 'qr-kod.png'
      link.href = canvas.toDataURL()
      link.click()
      toast.success('QR kód byl stažen!')
    }
  }

  const copySPAYD = async () => {
    try {
      await navigator.clipboard.writeText(spaydString)
      toast.success('SPAYD řetězec zkopírován do schránky!')
    } catch (err) {
      toast.error('Chyba při kopírování')
    }
  }

  const printQR = () => {
    window.print()
    toast.success('Otevírám tisk...')
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 qr-print border border-gray-200 dark:border-gray-700">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
          <QrCode size={16} className="text-green-600 dark:text-green-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Vygenerovaný QR kód</h3>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 flex justify-center">
          <div ref={qrRef}>
            <QRCode value={spaydString} size={getQRSize()} />
          </div>
        </div>

        <div className="flex-1 space-y-4">
          <div className="hidden sm:block">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              <Settings size={16} />
              Velikost QR kódu
            </label>
            <select
              value={size}
              onChange={(e) => onSizeChange(e.target.value as 'small' | 'medium' | 'large')}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white transition-colors"
            >
              <option value="small">Malý (200px)</option>
              <option value="medium">Střední (300px)</option>
              <option value="large">Velký (400px)</option>
            </select>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={downloadQR}
              className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-105 flex-1"
            >
              <Download size={18} />
              <span className="hidden sm:inline">Stáhnout QR</span>
              <span className="sm:hidden">Stáhnout</span>
            </button>
            <button
              onClick={copySPAYD}
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-105 flex-1"
            >
              <Copy size={18} />
              <span className="hidden sm:inline">Zkopírovat SPAYD</span>
              <span className="sm:hidden">Kopírovat</span>
            </button>
            <button
              onClick={printQR}
              className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-105 flex-1"
            >
              <Printer size={18} />
              <span className="hidden sm:inline">Tisknout</span>
              <span className="sm:hidden">Tisk</span>
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              SPAYD řetězec
            </label>
            <textarea
              value={spaydString}
              readOnly
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white font-mono text-sm spayd-text"
              rows={3}
            />
          </div>
        </div>
      </div>
    </div>
  )
}