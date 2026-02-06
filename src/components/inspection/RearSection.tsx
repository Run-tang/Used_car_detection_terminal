'use client'

import { useState } from 'react'
import CheckItem, { CheckOption } from './CheckItem'

interface RearSectionProps {
  onComplete: () => void
}

const checkOptions: CheckOption[] = [
  { value: 'normal', label: '正常', color: 'green' },
  { value: 'abnormal', label: '异常', color: 'red' },
  { value: 'repaired', label: '维修更换', color: 'yellow' },
]

const items = [
  { id: 'rear-windshield', label: '后风挡' },
  { id: 'trunk-lid-outside', label: '后备箱盖外侧' },
  { id: 'trunk-lid-inside', label: '后备箱盖内侧' },
  { id: 'trunk-inner-trim', label: '后备箱内饰板（含胶条）' },
  { id: 'rr-taillight', label: '右后尾灯' },
  { id: 'lr-taillight', label: '左后尾灯' },
  { id: 'rear-bumper', label: '后保险杠' },
  { id: 'rear-crash-beam', label: '后防撞梁' },
  { id: 'rr-side-rail', label: '右后纵梁' },
  { id: 'lr-side-rail', label: '左后纵梁' },
  { id: 'rear-chassis', label: '后底盘' },
]

export default function RearSection({ onComplete }: RearSectionProps) {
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
