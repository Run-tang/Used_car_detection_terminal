'use client'

import { useState } from 'react'
import CheckItem, { CheckOption } from './CheckItem'

interface LeftFrontInteriorProps {
  onComplete: () => void
}

const checkOptions: CheckOption[] = [
  { value: 'normal', label: '正常', color: 'green' },
  { value: 'abnormal', label: '异常', color: 'red' },
  { value: 'worn', label: '磨损', color: 'yellow' },
]

const items = [
  { id: 'driver-seatbelt', label: '主驾驶安全带' },
  { id: 'driver-seat', label: '主驾驶座椅区域' },
  { id: 'lf-seat-rail', label: '左前座椅滑轨' },
  { id: 'lf-carpet', label: '左前地毯（含周边饰条、饰板）' },
  { id: 'steering-column', label: '转向柱' },
  { id: 'pedals', label: '踏板' },
  { id: 'front-lighter-socket', label: '前排点烟器座' },
  { id: 'interior-fuse-box', label: '驾驶室内保险盒' },
  { id: 'steering-wheel', label: '方向盘' },
  { id: 'instrument-cluster', label: '仪表盘' },
  { id: 'driver-dashboard', label: '主驾驶仪表台' },
  { id: 'center-console', label: '中控区域' },
  { id: 'center-armrest', label: '中央扶手区域' },
  { id: 'lf-a-pillar-trim', label: '左A柱饰板' },
  { id: 'lf-headliner', label: '左前顶棚（含遮阳板）' },
  { id: 'sunroof-trim', label: '天窗饰板' },
]

export default function LeftFrontInterior({ onComplete }: LeftFrontInteriorProps) {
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
