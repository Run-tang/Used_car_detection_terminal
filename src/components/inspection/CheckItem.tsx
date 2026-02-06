'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react'

export interface CheckOption {
  value: string
  label: string
  color?: 'green' | 'red' | 'yellow' | 'gray'
}

interface CheckItemProps {
  id: string
  label: string
  value?: string
  onChange: (value: string) => void
  options?: CheckOption[]
  required?: boolean
  description?: string
  moduleId?: string
  initialData?: any
}

const defaultOptions: CheckOption[] = [
  { value: 'normal', label: '正常', color: 'green' },
  { value: 'abnormal', label: '异常', color: 'red' },
  { value: 'unknown', label: '无法检测', color: 'yellow' },
]

export default function CheckItem({
  id,
  label,
  value,
  onChange,
  options = defaultOptions,
  required = false,
  description,
  moduleId,
  initialData,
}: CheckItemProps) {
  const [note, setNote] = useState<string>('')
  const [internalValue, setInternalValue] = useState<string>(value || initialData?.value || '')
  const [internalNote, setInternalNote] = useState<string>(initialData?.note || '')

  useEffect(() => {
    if (initialData?.value) {
      setInternalValue(initialData.value)
    }
    if (initialData?.note) {
      setInternalNote(initialData.note)
    }
  }, [initialData])

  useEffect(() => {
    if (value !== undefined) {
      setInternalValue(value)
    }
  }, [value])

  const handleValueChange = (newValue: string) => {
    setInternalValue(newValue)
    onChange(newValue)
  }

  const handleNoteChange = (newNote: string) => {
    setInternalNote(newNote)
    // Note不触发onChange，只在内部状态中保存
  }
  const getIcon = (option: CheckOption) => {
    switch (option.color) {
      case 'green':
        return <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-600" />
      case 'red':
        return <XCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-600" />
      case 'yellow':
        return <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-600" />
      default:
        return null
    }
  }

  const getButtonClass = (option: CheckOption) => {
    const isSelected = internalValue === option.value
    const baseClass = 'flex-1 py-2.5 sm:py-3 px-2 sm:px-4 rounded-lg border-2 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 transition-all text-xs sm:text-sm font-medium'

    if (isSelected) {
      switch (option.color) {
        case 'green':
          return `${baseClass} bg-green-50 border-green-500 text-green-700`
        case 'red':
          return `${baseClass} bg-red-50 border-red-500 text-red-700`
        case 'yellow':
          return `${baseClass} bg-yellow-50 border-yellow-500 text-yellow-700`
        default:
          return `${baseClass} bg-gray-100 border-gray-400 text-gray-700`
      }
    } else {
      switch (option.color) {
        case 'green':
          return `${baseClass} bg-white border-gray-200 text-gray-600 hover:bg-green-50 hover:border-green-300`
        case 'red':
          return `${baseClass} bg-white border-gray-200 text-gray-600 hover:bg-red-50 hover:border-red-300`
        case 'yellow':
          return `${baseClass} bg-white border-gray-200 text-gray-600 hover:bg-yellow-50 hover:border-yellow-300`
        default:
          return `${baseClass} bg-white border-gray-200 text-gray-600 hover:bg-gray-50`
      }
    }
  }

  return (
    <Card className="p-3 sm:p-4">
      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <div>
            <Label className="text-xs sm:text-sm font-medium">
              {label}
              {required && <span className="text-red-500 ml-1">*</span>}
            </Label>
            {description && (
              <p className="text-[10px] sm:text-xs text-gray-500 mt-1">{description}</p>
            )}
          </div>
        </div>

        <div className="flex gap-2">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleValueChange(option.value)}
              className={getButtonClass(option)}
            >
              {getIcon(option)}
              <span className="whitespace-nowrap">{option.label}</span>
            </button>
          ))}
        </div>

        {internalValue && internalValue === 'abnormal' && (
          <div>
            <Label htmlFor={`${id}-note`} className="text-xs text-red-600">
              异常说明 *
            </Label>
            <textarea
              id={`${id}-note`}
              className="mt-1 w-full min-h-[50px] sm:min-h-[60px] rounded-md border border-red-300 bg-red-50 px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="请详细描述异常情况..."
              rows={2}
              value={internalNote}
              onChange={(e) => handleNoteChange(e.target.value)}
            />
          </div>
        )}
      </div>
    </Card>
  )
}
