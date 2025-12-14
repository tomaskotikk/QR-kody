'use client'

import { useState, useEffect } from 'react'
import { Save, Trash2, BookOpen, Plus } from 'lucide-react'
import toast from 'react-hot-toast'

interface Template {
  name: string
  data: {
    account: string
    amount: string
    currency: string
    message: string
    vs: string
    ss: string
    ks: string
    dueDate: string
  }
}

interface TemplateManagerProps {
  onLoadTemplate: (data: Template['data']) => void
  currentData: Template['data']
}

export default function TemplateManager({ onLoadTemplate, currentData }: TemplateManagerProps) {
  const [templates, setTemplates] = useState<Template[]>([])
  const [templateName, setTemplateName] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('qr-templates')
    if (saved) {
      setTemplates(JSON.parse(saved))
    }
  }, [])

  const saveTemplate = (data: Template['data']) => {
    if (!templateName.trim()) {
      toast.error('Zadejte název šablony')
      return
    }

    const updated = [...templates, { name: templateName, data }]
    setTemplates(updated)
    localStorage.setItem('qr-templates', JSON.stringify(updated))
    setTemplateName('')
    toast.success(`Šablona "${templateName}" byla uložena!`)
  }

  const deleteTemplate = (index: number) => {
    const templateName = templates[index].name
    const updated = templates.filter((_, i) => i !== index)
    setTemplates(updated)
    localStorage.setItem('qr-templates', JSON.stringify(updated))
    toast.success(`Šablona "${templateName}" byla smazána!`)
  }

  const loadTemplate = (template: Template) => {
    onLoadTemplate(template.data)
    toast.success(`Šablona "${template.name}" byla načtena!`)
  }

  return (
    <div className="mb-6 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-lg border border-blue-200 dark:border-gray-500">
      <div className="flex items-center gap-3 mb-4">
        <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
        <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Šablony plateb</h4>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <input
          type="text"
          value={templateName}
          onChange={(e) => setTemplateName(e.target.value)}
          placeholder="Název šablony (např. Měsíční nájemné)"
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-600 dark:border-gray-500 dark:text-white transition-colors"
        />
        <button
          onClick={() => saveTemplate(currentData)}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 sm:flex-initial"
        >
          <Plus size={16} />
          <span className="hidden sm:inline">Uložit šablonu</span>
          <span className="sm:hidden">Uložit</span>
        </button>
      </div>

      {templates.length > 0 && (
        <div className="space-y-3">
          <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300">Uložené šablony:</h5>
          {templates.map((template, index) => (
            <div key={index} className="flex items-center justify-between bg-white dark:bg-gray-600 p-3 rounded-lg shadow-sm border border-gray-200 dark:border-gray-500">
              <span className="text-gray-900 dark:text-white font-medium">{template.name}</span>
              <div className="flex gap-2">
                <button
                  onClick={() => loadTemplate(template)}
                  className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium px-3 py-1 rounded hover:bg-blue-50 dark:hover:bg-blue-900 transition-colors"
                >
                  Načíst
                </button>
                <button
                  onClick={() => deleteTemplate(index)}
                  className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 p-1 rounded hover:bg-red-50 dark:hover:bg-red-900 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}