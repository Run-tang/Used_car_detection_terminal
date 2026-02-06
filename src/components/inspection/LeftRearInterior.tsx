'use client'

import { useState } from 'react'
import CheckItem, { CheckOption } from './CheckItem'

interface LeftRearInteriorProps {
  onComplete: () => void
}

const checkOptions: CheckOption[] = [
  { value: 'normal', label: '正常', color: 'green' },
  { value: 'abnormal', label: '异常', color: 'red' },
  { value: 'worn', label: '磨损', color: 'yellow' },
]

const items = [
  { id: 'lr-seatbelt', label: '左后安全带' },
  { id: 'lr-seat', label: '左后座椅区域' },
  { id: 'lr-seat-rail', label: '左后座椅滑轨' },
  { id: 'lr-carpet', label: '左后地毯（含周边饰条、饰板）' },
  { id: 'rear-control-panel', label: '后排中控' },
  { id: 'lr-b-pillar-trim', label: '左B柱内饰板' },
  { id: 'lr-headliner', label: '左后顶棚' },
  { id: 'lr-c-pillar-trim', label: '左C柱内饰板' },
  { id: 'rear-shelf-panel', label: '后置物板' },
]

export default function LeftRearInterior({ onComplete }: LeftRearInteriorProps) {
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
