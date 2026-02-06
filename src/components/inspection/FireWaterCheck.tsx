'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

interface FireWaterCheckProps {
  onComplete: () => void
}

// 按钮选择组组件
function ButtonGroup({
  label,
  value,
  onChange,
  options,
  required = false,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
  required?: boolean
}) {
  return (
    <div>
      <Label className="text-xs sm:text-sm">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      <div className="grid grid-cols-3 gap-2 mt-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`py-2.5 sm:py-3 px-2 sm:px-4 rounded-lg border-2 text-[10px] sm:text-sm font-medium transition-all ${
              value === option.value
                ? 'bg-blue-600 border-blue-600 text-white'
                : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function FireWaterCheck({ onComplete }: FireWaterCheckProps) {
  const [formData, setFormData] = useState({
    fireCheck: '',
    fireDescription: '',
    waterCheck: '',
    waterDescription: '',
  })

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    const isComplete = checkCompleteness()
    if (isComplete) {
      onComplete()
    }
  }

  const checkCompleteness = () => {
    return formData.fireCheck && formData.waterCheck
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <Card className="p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 flex items-center gap-2">
          <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-orange-600 text-white flex items-center justify-center text-[10px] sm:text-sm">
            🔥
          </span>
          火烧检查
        </h3>
        <div className="space-y-3 sm:space-y-4">
          <ButtonGroup
            label="是否发生过火烧"
            value={formData.fireCheck}
            onChange={(value) => handleChange('fireCheck', value)}
            options={[
              { value: 'no', label: '无火烧痕迹' },
              { value: 'yes', label: '有火烧痕迹' },
              { value: 'suspected', label: '疑似火烧' },
            ]}
            required
          />

          {formData.fireCheck !== 'no' && (
            <div>
              <Label htmlFor="fireDescription">详细说明 *</Label>
              <Textarea
                id="fireDescription"
                value={formData.fireDescription}
                onChange={(e) => handleChange('fireDescription', e.target.value)}
                placeholder="请详细描述火烧情况、位置、程度等"
                rows={4}
                className="mt-1"
              />
            </div>
          )}
        </div>
      </Card>

      <Card className="p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 flex items-center gap-2">
          <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] sm:text-sm">
            💧
          </span>
          涉水检查
        </h3>
        <div className="space-y-3 sm:space-y-4">
          <ButtonGroup
            label="是否发生过涉水"
            value={formData.waterCheck}
            onChange={(value) => handleChange('waterCheck', value)}
            options={[
              { value: 'no', label: '无涉水痕迹' },
              { value: 'yes', label: '有涉水痕迹' },
              { value: 'suspected', label: '疑似涉水' },
            ]}
            required
          />

          {formData.waterCheck !== 'no' && (
            <div>
              <Label htmlFor="waterDescription">详细说明 *</Label>
              <Textarea
                id="waterDescription"
                value={formData.waterDescription}
                onChange={(e) => handleChange('waterDescription', e.target.value)}
                placeholder="请详细描述涉水情况、水位高度、时间等"
                rows={4}
                className="mt-1"
              />
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}
