'use client'

import { useState } from 'react'
import CheckItem, { CheckOption } from './CheckItem'

interface RightRearInteriorProps {
  onComplete: () => void
}

const checkOptions: CheckOption[] = [
  { value: 'normal', label: '正常', color: 'green' },
  { value: 'abnormal', label: '异常', color: 'red' },
  { value: 'worn', label: '磨损', color: 'yellow' },
]

const items = [
  { id: 'rr-seatbelt', label: '右后安全带' },
  { id: 'rr-seat', label: '右后座椅区域' },
  { id: 'rear-armrest', label: '后排扶手区域' },
  { id: 'rr-seat-rail', label: '右后座椅滑轨' },
  { id: 'rear-lighter-socket', label: '后排点烟器座' },
  { id: 'rr-carpet', label: '右后地毯（含周边饰条、饰板）' },
  { id: 'third-row-seatbelt', label: '第三排座椅安全带' },
  { id: 'third-row-seat', label: '第三排座椅' },
  { id: 'third-row-seat-rail', label: '第三排座椅滑轨' },
  { id: 'rr-b-pillar-trim', label: '右B柱内饰板' },
  { id: 'rr-headliner', label: '右后顶棚' },
  { id: 'rr-c-pillar-trim', label: '右C柱内饰板' },
]

export default function RightRearInterior({ onComplete }: RightRearInteriorProps) {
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
