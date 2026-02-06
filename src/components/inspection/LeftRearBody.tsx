'use client'

import { useState } from 'react'
import CheckItem, { CheckOption } from './CheckItem'

interface LeftRearBodyProps {
  onComplete: () => void
}

const checkOptions: CheckOption[] = [
  { value: 'normal', label: '正常', color: 'green' },
  { value: 'abnormal', label: '异常', color: 'red' },
  { value: 'repaired', label: '维修更换', color: 'yellow' },
]

const items = [
  { id: 'lr-fender-outside', label: '左后翼子板外侧' },
  { id: 'lr-wheel-liner', label: '左后轮内衬罩' },
  { id: 'lr-tire', label: '左后轮胎' },
  { id: 'lr-wheel-rim', label: '左后轮毂' },
  { id: 'lr-shock', label: '左后减震器' },
  { id: 'lr-door-glass', label: '左后门玻璃' },
  { id: 'lr-door-outside', label: '左后门外侧' },
  { id: 'lr-door-inside', label: '左后门内侧' },
  { id: 'lr-door-trim', label: '左后门内饰板（含胶体）' },
  { id: 'lr-skirt-trim', label: '左后车门裙边饰板' },
  { id: 'lr-skirt-outside', label: '左后车门裙边外侧' },
  { id: 'lr-skirt-inside', label: '左后车门裙边内侧' },
  { id: 'lr-floor', label: '左侧车厢底板及纵梁' },
  { id: 'lr-sill', label: '左侧底边' },
  { id: 'lr-c-pillar-outside', label: '左C柱外侧' },
  { id: 'lr-c-pillar-inside', label: '左C柱内侧' },
  { id: 'lr-roof', label: '左后车顶' },
  { id: 'lr-b-pillar-outside', label: '左后B柱外侧' },
  { id: 'lr-b-pillar-inside-rear', label: '左B柱内侧（后部）' },
]

export default function LeftRearBody({ onComplete }: LeftRearBodyProps) {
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
