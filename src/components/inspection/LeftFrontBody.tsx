'use client'

import { useState } from 'react'
import CheckItem, { CheckOption } from './CheckItem'

interface LeftFrontBodyProps {
  onComplete: () => void
}

const checkOptions: CheckOption[] = [
  { value: 'normal', label: '正常', color: 'green' },
  { value: 'abnormal', label: '异常', color: 'red' },
  { value: 'repaired', label: '维修更换', color: 'yellow' },
]

const items = [
  { id: 'lf-fender-outside', label: '左前翼子板外侧' },
  { id: 'lf-fender-inside', label: '左前翼子板内侧' },
  { id: 'lf-wheel-inner', label: '左前轮内罩' },
  { id: 'lf-tire', label: '左前轮胎' },
  { id: 'lf-wheel-rim', label: '左前轮毂' },
  { id: 'lf-strut', label: '左前减震器' },
  { id: 'lf-mirror', label: '左后视镜' },
  { id: 'lf-door-glass', label: '左前门玻璃' },
  { id: 'lf-door-outside', label: '左前门外侧' },
  { id: 'lf-door-inside', label: '左前门内侧' },
  { id: 'lf-door-trim', label: '左前门内饰（含胶条）' },
  { id: 'lf-skirt-trim', label: '左前车门裙边饰板' },
  { id: 'lf-skirt-outside', label: '左前车门裙边外侧' },
  { id: 'lf-skirt-inside', label: '左前车门裙边内侧' },
  { id: 'lf-a-pillar-outside', label: '左A柱外侧' },
  { id: 'lf-a-pillar-inside', label: '左A柱内侧' },
  { id: 'lf-roof', label: '左前车顶' },
  { id: 'roof-frame', label: '车顶骨架' },
  { id: 'lf-b-pillar-inside-front', label: '左B柱内侧（前部）' },
]

export default function LeftFrontBody({ onComplete }: LeftFrontBodyProps) {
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
