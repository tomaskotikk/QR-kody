'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import QRDisplay from './QRDisplay'
import TemplateManager from './TemplateManager'
import { generateSPAYD, SPAYDData } from '@/lib/spayd'
import { validateAccountNumber, validateAmount, validateCurrency, validateDate } from '@/lib/validation'
import { CreditCard, DollarSign, MessageSquare, Hash, Calendar, QrCode, RotateCcw, Sun, Moon, User, Users } from 'lucide-react'
import toast from 'react-hot-toast'
import { useTheme } from './ThemeProvider'

interface FormData {
  account: string
  amount: string
  currency: string
  message: string
  vs: string
  ss: string
  ks: string
  dueDate: string
}

export default function QRGenerator() {
  const [spaydString, setSpaydString] = useState<string>('')
  const [qrSize, setQrSize] = useState<'small' | 'medium' | 'large'>('medium')
  const [paymentMode, setPaymentMode] = useState<'receive' | 'pay'>('receive')
  const { theme, toggleTheme } = useTheme()

  const handleReset = () => {
    reset()
    setSpaydString('')
  }

  const { register, handleSubmit, formState: { errors }, reset, watch } = useForm<FormData>({
    defaultValues: {
      currency: 'CZK'
    }
  })

  const onSubmit = (data: FormData) => {
    if (!validateAccountNumber(data.account)) {
      toast.error('Neplatný formát čísla účtu')
      return
    }
    if (!validateAmount(data.amount)) {
      toast.error('Neplatná částka')
      return
    }
    if (!validateCurrency(data.currency)) {
      toast.error('Neplatná měna')
      return
    }
    if (!validateDate(data.dueDate)) {
      toast.error('Neplatné datum')
      return
    }

    const spaydData: SPAYDData = {
      account: data.account,
      amount: data.amount || undefined,
      currency: data.currency,
      message: data.message || undefined,
      vs: data.vs || undefined,
      ss: data.ss || undefined,
      ks: data.ks || undefined,
      dueDate: data.dueDate || undefined,
    }

    const spayd = generateSPAYD(spaydData)
    setSpaydString(spayd)
    toast.success('QR kód byl úspěšně vygenerován!')
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
          <div className="flex items-center gap-3">
            <QrCode className="w-8 h-8 text-blue-600" />
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white">Generátor QR kódu</h2>
          </div>
          <button
            onClick={toggleTheme}
            className="flex items-center justify-center gap-2 px-3 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-sm"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            <span className="hidden sm:inline">{theme === 'dark' ? 'Světlý režim' : 'Tmavý režim'}</span>
            <span className="sm:hidden">{theme === 'dark' ? 'Světlý' : 'Tmavý'}</span>
          </button>
        </div>

        <TemplateManager onLoadTemplate={(template) => reset(template)} currentData={watch()} />

        {/* Výběr režimu platby */}
        <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-lg border border-blue-200 dark:border-gray-500">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Co chcete udělat?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => setPaymentMode('receive')}
              className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                paymentMode === 'receive'
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                  : 'border-gray-300 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-600'
              }`}
            >
              <div className="flex items-center gap-3">
                <User className="w-6 h-6" />
                <div className="text-left">
                  <div className="font-semibold text-gray-900 dark:text-gray-200">Přijímat platby</div>
                  <div className="text-sm text-gray-600 dark:text-gray-200">Vytvořit QR kód pro váš účet</div>
                </div>
              </div>
            </button>
            <button
              onClick={() => setPaymentMode('pay')}
              className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                paymentMode === 'pay'
                  ? 'border-green-500 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                  : 'border-gray-300 dark:border-gray-600 hover:border-green-300 dark:hover:border-green-600'
              }`}
            >
              <div className="flex items-center gap-3">
                <Users className="w-6 h-6" />
                <div className="text-left">
                  <div className="font-semibold text-gray-900 dark:text-gray-200">Zaplatit někomu</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Vytvořit QR kód pro platbu</div>
                </div>
              </div>
            </button>
          </div>
        </div>

        <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <div className="flex items-start gap-3">
            <div className="w-5 h-5 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-blue-600 dark:text-blue-400 text-xs font-bold">ℹ️</span>
            </div>
            <div className="text-sm text-blue-800 dark:text-blue-200">
              <div className="font-medium mb-2">Jak vyplnit údaje pro platbu:</div>
              <div className="space-y-2 text-xs">
                <div>
                  <strong className="text-blue-900 dark:text-blue-100">Pro přijímání plateb na váš účet:</strong><br/>
                  Zadejte <strong className="text-blue-900 dark:text-blue-100">své číslo účtu</strong> (např. 123456-0123456789/0800).<br/>
                  Lidé pak mohou skenovat QR kód a poslat vám peníze.
                </div>
                <div>
                  <strong className="text-blue-900 dark:text-blue-100">Pro platbu někomu jinému:</strong><br/>
                  Zadejte <strong className="text-blue-900 dark:text-blue-100">číslo účtu příjemce</strong> z faktury nebo pokynu k platbě.
                </div>
                <div>
                  <strong className="text-blue-900 dark:text-blue-100">Symboly (VS, SS, KS):</strong> Najdete je na fakturách nebo vám je sdělí příjemce.<br/>
                  Pokud je nemáte, nechte prázdné - banka je doplní automaticky.
                </div>
                <div>
                  <strong className="text-blue-900 dark:text-blue-100">Částka:</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                <CreditCard size={16} />
                Číslo účtu <span className="text-red-500 dark:text-red-400">*</span>
              </label>
              <input
                {...register('account', { required: true })}
                type="text"
                placeholder="Vaše číslo účtu: 123456-0123456789/0800"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white transition-colors"
              />
              {errors.account && <p className="text-red-500 text-sm mt-1">Povinné pole</p>}
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                <DollarSign size={16} />
                Částka <span className="text-gray-500 dark:text-gray-400"></span>
              </label>
              <input
                {...register('amount')}
                type="number"
                step="0.01"
                placeholder="1500.00"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white transition-colors"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                <DollarSign size={16} />
                Měna
              </label>
              <select
                {...register('currency')}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white transition-colors"
              >
                <option value="CZK">CZK</option>
                <option value="EUR">EUR</option>
                <option value="USD">USD</option>
              </select>
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                <MessageSquare size={16} />
                Zpráva pro příjemce <span className="text-gray-500 dark:text-gray-400">(volitelné)</span>
              </label>
              <input
                {...register('message')}
                type="text"
                placeholder="Popis platby (např. Platba za služby)"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white transition-colors"
              />
            </div>

            {paymentMode === 'pay' && (
              <>
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    <Hash size={16} />
                    Variabilní symbol (VS) <span className="text-gray-500 dark:text-gray-400">(volitelné)</span>
                    <div className="group relative">
                      <span className="text-xs text-gray-500 cursor-help">ℹ️</span>
                      <div className="absolute left-0 bottom-full mb-2 hidden group-hover:block w-80 p-3 bg-gray-900 text-white text-xs rounded-lg shadow-lg z-10">
                        <div className="font-semibold mb-1">Variabilní symbol (VS)</div>
                        <div className="text-gray-200">
                          Identifikuje konkrétní platbu. Najdete ho na fakturách, v e-mailech od dodavatelů nebo v bankovním systému.
                          <br/><br/>
                          <strong className="text-white">Příklady:</strong>
                          <br/>• Číslo faktury: 2024001
                          <br/>• Číslo objednávky: 12345
                          <br/>• Osobní číslo: 789
                          <br/><br/>
                          <strong className="text-white">Kde najít:</strong>
                          <br/>• Faktury a doklady
                          <br/>• E-mailová komunikace
                          <br/>• Bankovní aplikace (sekce platby)
                          <br/>• Pokud není uveden, nechte prázdné
                        </div>
                      </div>
                    </div>
                  </label>
                  <input
                    {...register('vs')}
                    type="text"
                    placeholder="123456"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white transition-colors"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    <Hash size={16} />
                    Specifický symbol (SS) <span className="text-gray-500 dark:text-gray-400">(volitelné)</span>
                    <div className="group relative">
                      <span className="text-xs text-gray-500 dark:text-gray-400 cursor-help">ℹ️</span>
                      <div className="absolute left-0 bottom-full mb-2 hidden group-hover:block w-80 p-3 bg-gray-900 text-white text-xs rounded-lg shadow-lg z-10">
                        <div className="font-semibold mb-1">Specifický symbol (SS)</div>
                        <div className="text-gray-200">
                          Doplňková identifikace platby. Používá se méně často než VS.
                          <br/><br/>
                          <strong className="text-white">Příklady:</strong>
                          <br/>• Číslo smlouvy: 2023/001
                          <br/>• Osobní číslo: 456
                          <br/>• Kód oddělení: 12
                          <br/><br/>
                          <strong className="text-white">Kde najít:</strong>
                          <br/>• Některé faktury (hlavně u státní správy)
                          <br/>• Specifické bankovní platby
                          <br/>• Pokud není uveden, nechte prázdné
                        </div>
                      </div>
                    </div>
                  </label>
                  <input
                    {...register('ss')}
                    type="text"
                    placeholder="789"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white transition-colors"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    <Hash size={16} />
                    Konstantní symbol (KS) <span className="text-gray-500 dark:text-gray-400">(volitelné)</span>
                    <div className="group relative">
                      <span className="text-xs text-gray-500 dark:text-gray-400 cursor-help">ℹ️</span>
                      <div className="absolute left-0 bottom-full mb-2 hidden group-hover:block w-80 p-3 bg-gray-900 text-white text-xs rounded-lg shadow-lg z-10">
                        <div className="font-semibold mb-1">Konstantní symbol (KS)</div>
                        <div className="text-gray-200">
                          Určuje typ platby. Každý typ má svůj kód.
                          <br/><br/>
                          <strong className="text-white">Nejběžnější kódy:</strong>
                          <br/>• 0308 - Nájemné
                          <br/>• 0008 - Úrok z úvěru
                          <br/>• 0058 - Poplatek za vedení účtu
                          <br/>• 0001 - Pojistné
                          <br/>• 0005 - Důchod
                          <br/>• 0061 - Inkaso
                          <br/><br/>
                          <strong className="text-white">Kde najít:</strong> Na fakturách nebo v bankovním systému
                        </div>
                      </div>
                    </div>
                  </label>
                  <input
                    {...register('ks')}
                    type="text"
                    placeholder="0308"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white transition-colors"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    <Calendar size={16} />
                    Datum splatnosti <span className="text-gray-500 dark:text-gray-400">(volitelné)</span>
                  </label>
                  <input
                    {...register('dueDate')}
                    type="date"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white transition-colors"
                  />
                </div>
              </>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-105 flex-1 sm:flex-initial"
            >
              <QrCode size={18} />
              <span className="hidden sm:inline">Vygenerovat QR kód</span>
              <span className="sm:hidden">Vygenerovat</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center justify-center gap-2 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 flex-1 sm:flex-initial"
            >
              <RotateCcw size={18} />
              <span className="hidden sm:inline">Reset</span>
              <span className="sm:hidden">Vymazat</span>
            </button>
          </div>
        </form>
      </div>

      {spaydString && (
        <QRDisplay spaydString={spaydString} size={qrSize} onSizeChange={setQrSize} />
      )}
    </div>
  )
}