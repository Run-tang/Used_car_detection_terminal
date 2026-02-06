'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import CheckItem, { CheckOption } from './CheckItem'

interface EngineCompartmentProps {
  onComplete: () => void
}

const checkOptions: CheckOption[] = [
  { value: 'normal', label: '正常', color: 'green' },
  { value: 'abnormal', label: '异常', color: 'red' },
  { value: 'repaired', label: '维修更换', color: 'yellow' },
]

const engineItems = [
  { id: 'radiator-frame', label: '水箱框架' },
  { id: 'front-crash-beam', label: '前防撞梁' },
  { id: 'rf-side-rail', label: '右前纵梁' },
  { id: 'rf-fender-frame', label: '右前翼子板骨架' },
  { id: 'rf-strut-mount', label: '右前减震器支座' },
  { id: 'lf-side-rail', label: '左前纵梁' },
  { id: 'lf-fender-frame', label: '左前翼子板骨架' },
  { id: 'lf-strut-mount', label: '左前减震器支座' },
  { id: 'firewall-insulation', label: '防火墙隔热棉' },
  { id: 'firewall', label: '防火墙' },
  { id: 'engine-transmission', label: '发动机变速箱及附件' },
  { id: 'engine-harness', label: '发动机主线束' },
  { id: 'compartment-fuse-box', label: '机舱内保险盒' },
  { id: 'vin-code', label: '车架号' },
  { id: 'battery', label: '电池检查' },
  { id: 'belt', label: '皮带检查' },
  { id: 'oil-level', label: '机油液检查' },
  { id: 'coolant', label: '防冻液检查' },
  { id: 'brake-fluid', label: '刹车油检查' },
  { id: 'power-steering-fluid', label: '助力油检查' },
]

export default function EngineCompartment({ onComplete }: EngineCompartmentProps) {
  const [checkResults, setCheckResults] = useState<Record<string, string>>({})

  const handleCheckChange = (id: string, value: string) => {
    setCheckResults(prev => ({ ...prev, [id]: value }))
    const isComplete = checkCompleteness()
    if (isComplete) {
      onComplete()
    }
  }

  const checkCompleteness = () => {
    return engineItems.every(item => checkResults[item.id])
  }

  return (
    <div className="space-y-4">
      {engineItems.map((item) => (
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
