'use client'

import { useState } from 'react'
import CheckItem, { CheckOption } from './CheckItem'

interface RightFrontBodyProps {
  onComplete: () => void
}

const checkOptions: CheckOption[] = [
  { value: 'normal', label: '正常', color: 'green' },
  { value: 'abnormal', label: '异常', color: 'red' },
  { value: 'repaired', label: '维修更换', color: 'yellow' },
]

const items = [
  { id: 'rf-fender-outside', label: '右前翼子板外侧' },
  { id: 'rf-fender-inside', label: '右前翼子板内侧' },
  { id: 'rf-wheel-inner', label: '右前轮内罩' },
  { id: 'rf-tire', label: '右前轮胎' },
  { id: 'rf-wheel-rim', label: '右前轮毂' },
  { id: 'rf-strut', label: '右前减震器' },
  { id: 'rf-mirror', label: '右后视镜' },
  { id: 'rf-door-glass', label: '右前门玻璃' },
  { id: 'rf-door-outside', label: '右前门外侧' },
  { id: 'rf-door-inside', label: '右前门内侧' },
  { id: 'rf-door-trim', label: '右前门内饰（含胶条）' },
  { id: 'rf-skirt-trim', label: '右前车门裙边饰板' },
  { id: 'rf-skirt-outside', label: '右前车门裙边外侧' },
  { id: 'rf-skirt-inside', label: '右前车门裙边内侧' },
  { id: 'rf-a-pillar-outside', label: '右A柱外侧' },
  { id: 'rf-a-pillar-inside', label: '右A柱内侧' },
  { id: 'rf-roof', label: '右前车顶' },
  { id: 'sunroof-glass', label: '天窗玻璃' },
  { id: 'rf-b-pillar-inside-front', label: '右B柱内侧（前部）' },
]

export default function RightFrontBody({ onComplete }: RightFrontBodyProps) {
  const [checkResults, setCheckResults] = useState<Record<string, string>>({})

  const handleCheckChange = (id: string, value: string) => {
    setCheckResults(prev => ({ ...prev, [id]: value }))
    const isComplete = checkCompleteness()
    if (isComplete) {
      onComplete()
    }
  }

  const checkCompleteness = () => {
    return items.every(item => checkResults[item.id])
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <CheckItem
          key={item.id}
          id={item.id}
          label={item.label}
          value={checkResults[item.id]}
          onChange={(value) => handleCheckChange(item.id, value)}
          options={checkOptions}
          required
        />
      ))}
    </div>
  )
}
