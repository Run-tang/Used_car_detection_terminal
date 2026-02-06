'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface VehicleInfoProps {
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
      <div className="grid grid-cols-2 gap-2 mt-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg border-2 text-xs sm:text-sm font-medium transition-all ${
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

export default function VehicleInfo({ onComplete }: VehicleInfoProps) {
  const [formData, setFormData] = useState({
    modelSeries: '',
    displacement: '',
    exteriorColor: '',
    interiorColor: '',
    keyCount: '',
    emissionStandard: '',
  })

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // 检查是否所有必填项都已填写
    const isComplete = checkCompleteness()
    if (isComplete) {
      onComplete()
    }
  }

  const checkCompleteness = () => {
    const requiredFields = ['modelSeries', 'displacement', 'exteriorColor']
    return requiredFields.every(field => formData[field as keyof typeof formData])
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <Card className="p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">车型信息</h3>
        <div className="space-y-3 sm:space-y-4">
          <div>
            <Label htmlFor="modelSeries">车型车系 *</Label>
            <Input
              id="modelSeries"
              value={formData.modelSeries}
              onChange={(e) => handleChange('modelSeries', e.target.value)}
              placeholder="请输入车型车系"
            />
          </div>

          <div>
            <Label htmlFor="displacement">排量 *</Label>
            <Input
              id="displacement"
              value={formData.displacement}
              onChange={(e) => handleChange('displacement', e.target.value)}
              placeholder="请输入排量，如：2.0L"
            />
          </div>

          <div>
            <Label htmlFor="exteriorColor">外观颜色 *</Label>
            <Input
              id="exteriorColor"
              value={formData.exteriorColor}
              onChange={(e) => handleChange('exteriorColor', e.target.value)}
              placeholder="请输入外观颜色"
            />
          </div>

          <div>
            <Label htmlFor="interiorColor">内饰颜色</Label>
            <Input
              id="interiorColor"
              value={formData.interiorColor}
              onChange={(e) => handleChange('interiorColor', e.target.value)}
              placeholder="请输入内饰颜色"
            />
          </div>

          <ButtonGroup
            label="钥匙数量"
            value={formData.keyCount}
            onChange={(value) => handleChange('keyCount', value)}
            options={[
              { value: '1', label: '1把' },
              { value: '2', label: '2把' },
              { value: '3', label: '3把及以上' },
            ]}
          />

          <ButtonGroup
            label="排放标准"
            value={formData.emissionStandard}
            onChange={(value) => handleChange('emissionStandard', value)}
            options={[
              { value: 'china1', label: '国一' },
              { value: 'china2', label: '国二' },
              { value: 'china3', label: '国三' },
              { value: 'china4', label: '国四' },
              { value: 'china5', label: '国五' },
              { value: 'china6', label: '国六' },
            ]}
          />
        </div>
      </Card>
    </div>
  )
}
