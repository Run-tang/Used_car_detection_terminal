'use client'

import { useState } from 'react'
import CheckItem, { CheckOption } from './CheckItem'

interface RightFrontInteriorProps {
  onComplete: () => void
}

const checkOptions: CheckOption[] = [
  { value: 'normal', label: '正常', color: 'green' },
  { value: 'abnormal', label: '异常', color: 'red' },
  { value: 'worn', label: '磨损', color: 'yellow' },
]

const items = [
  { id: 'passenger-seatbelt', label: '副驾驶座安全带' },
  { id: 'passenger-seat', label: '副驾驶座椅区域' },
  { id: 'rf-seat-rail', label: '右前座椅滑轨' },
  { id: 'rf-carpet', label: '右前地毯（含周边饰条、饰板）' },
  { id: 'passenger-dashboard', label: '副驾驶仪表台' },
  { id: 'rf-a-pillar-trim', label: '右A柱内饰板' },
  { id: 'rf-headliner', label: '右前顶棚（含遮阳板）' },
  { id: 'rearview-mirror', label: '内后视镜' },
]

export default function RightFrontInterior({ onComplete }: RightFrontInteriorProps) {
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
