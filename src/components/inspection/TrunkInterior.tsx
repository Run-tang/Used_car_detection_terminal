'use client'

import { useState } from 'react'
import CheckItem, { CheckOption } from './CheckItem'

interface TrunkInteriorProps {
  onComplete: () => void
}

const checkOptions: CheckOption[] = [
  { value: 'present', label: '齐全', color: 'green' },
  { value: 'missing', label: '缺失', color: 'red' },
  { value: 'damaged', label: '损坏', color: 'yellow' },
]

const items = [
  { id: 'rear-drain-channel', label: '后部导水槽' },
  { id: 'rear-shelf', label: '后窗台板' },
  { id: 'rr-d-pillar-outside', label: '右D柱外侧' },
  { id: 'rr-d-pillar-inside', label: '右D柱内侧' },
  { id: 'rr-d-pillar-trim', label: '右D柱内饰板' },
  { id: 'rr-fender-drain', label: '右后翼子板导水槽' },
  { id: 'trunk-trim', label: '后备箱内饰（含密封胶条、地毯、周边饰条、饰板）' },
  { id: 'rr-fender-inside', label: '右后翼子板内侧' },
  { id: 'rr-fender-frame', label: '右后翼子板骨架' },
  { id: 'rear-panel', label: '后围板' },
  { id: 'spare-tire', label: '备胎（含轮胎、轮毂）' },
  { id: 'jack', label: '千斤顶' },
  { id: 'tire-wrench', label: '轮胎扳手' },
  { id: 'warning-triangle', label: '三角警示牌' },
  { id: 'tow-hook', label: '拖车钩' },
  { id: 'anti-theft-screws', label: '防盗螺丝' },
  { id: 'first-aid-kit', label: '急救包' },
  { id: 'trunk-damper', label: '后备箱止震板' },
  { id: 'trunk-floor', label: '后备箱底板' },
  { id: 'lr-fender-drain', label: '左后翼子板导水槽' },
  { id: 'lr-fender-inside', label: '左后翼子板内侧' },
  { id: 'lr-fender-frame', label: '左后翼子板骨架' },
  { id: 'lr-d-pillar-outside', label: '左D柱外侧' },
  { id: 'lr-d-pillar-inside', label: '左D柱内侧' },
  { id: 'lr-d-pillar-trim', label: '左D柱内饰板' },
]

export default function TrunkInterior({ onComplete }: TrunkInteriorProps) {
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
