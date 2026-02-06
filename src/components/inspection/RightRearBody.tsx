'use client'

import { useState } from 'react'
import CheckItem, { CheckOption } from './CheckItem'

interface RightRearBodyProps {
  onComplete: () => void
}

const checkOptions: CheckOption[] = [
  { value: 'normal', label: '正常', color: 'green' },
  { value: 'abnormal', label: '异常', color: 'red' },
  { value: 'repaired', label: '维修更换', color: 'yellow' },
]

const items = [
  { id: 'rr-door-glass', label: '右后门玻璃' },
  { id: 'rr-door-outside', label: '右后门外侧' },
  { id: 'rr-door-inside', label: '右后门内侧' },
  { id: 'rr-door-trim', label: '右后门内饰（含胶条）' },
  { id: 'rr-b-pillar-outside', label: '右B柱外侧' },
  { id: 'rr-b-pillar-inside-rear', label: '右B柱内侧（后部）' },
  { id: 'rr-roof', label: '右后车顶' },
  { id: 'rr-c-pillar-outside', label: '右C柱外侧' },
  { id: 'rr-c-pillar-inside', label: '右C柱内侧' },
  { id: 'rr-skirt-trim', label: '右后车门裙边饰板' },
  { id: 'rr-skirt-outside', label: '右后车门裙边外侧' },
  { id: 'rr-skirt-inside', label: '右后车门裙边内侧' },
  { id: 'rr-floor', label: '右侧车厢底板及纵梁' },
  { id: 'rr-sill', label: '右侧底边' },
  { id: 'rr-fender-outside', label: '右后翼子板外侧' },
  { id: 'rr-wheel-liner', label: '右后轮内衬罩' },
  { id: 'rr-tire', label: '右后轮胎' },
  { id: 'rr-wheel-rim', label: '右后轮毂' },
  { id: 'rr-shock', label: '右后减震器' },
]

export default function RightRearBody({ onComplete }: RightRearBodyProps) {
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
