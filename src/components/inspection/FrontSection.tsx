'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import CheckItem, { CheckOption } from './CheckItem'

interface FrontSectionProps {
  onComplete: () => void
}

const checkOptions: CheckOption[] = [
  { value: 'normal', label: '正常', color: 'green' },
  { value: 'abnormal', label: '异常', color: 'red' },
  { value: 'repaired', label: '维修更换', color: 'yellow' },
]

const frontItems = [
  { id: 'windshield', label: '前风挡', description: '检查玻璃是否有裂纹、划痕' },
  { id: 'hood-outside', label: '发动机舱盖外侧', description: '检查漆面、钣金情况' },
  { id: 'hood-inside', label: '发动机舱盖内侧', description: '检查内部结构、隔热棉' },
  { id: 'rf-headlight', label: '右前大灯', description: '检查灯罩、灯泡、调光功能' },
  { id: 'rf-fog-light', label: '右前雾灯', description: '检查灯罩、功能' },
  { id: 'front-bumper', label: '前保险杠', description: '检查漆面、缝隙、固定情况' },
  { id: 'grille', label: '中网', description: '检查完整性、固定情况' },
  { id: 'lf-headlight', label: '左前大灯', description: '检查灯罩、灯泡、调光功能' },
  { id: 'lf-fog-light', label: '左前雾灯', description: '检查灯罩、功能' },
  { id: 'front-chassis', label: '前底盘', description: '检查底盘结构、防撞梁' },
]

export default function FrontSection({ onComplete }: FrontSectionProps) {
  const [checkResults, setCheckResults] = useState<Record<string, string>>({})

  const handleCheckChange = (id: string, value: string) => {
    setCheckResults(prev => ({ ...prev, [id]: value }))
    const isComplete = checkCompleteness()
    if (isComplete) {
      onComplete()
    }
  }

  const checkCompleteness = () => {
    return frontItems.every(item => checkResults[item.id])
  }

  return (
    <div className="space-y-4">
      {frontItems.map((item) => (
        <CheckItem
          key={item.id}
          id={item.id}
          label={item.label}
          value={checkResults[item.id]}
          onChange={(value) => handleCheckChange(item.id, value)}
          options={checkOptions}
          required
          description={item.description}
        />
      ))}
    </div>
  )
}
