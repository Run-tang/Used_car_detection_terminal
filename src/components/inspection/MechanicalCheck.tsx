'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import CheckItem, { CheckOption } from './CheckItem'

interface MechanicalCheckProps {
  onComplete: () => void
}

const checkOptions: CheckOption[] = [
  { value: 'normal', label: '正常', color: 'green' },
  { value: 'abnormal', label: '异常', color: 'red' },
  { value: 'unknown', label: '无法检测', color: 'yellow' },
]

const mechanicalSections = [
  {
    id: 'left-front',
    title: '左前区域',
    items: [
      { id: 'lf-strut', label: '左前减震器' },
      { id: 'lf-spring', label: '左前弹簧' },
      { id: 'lf-brake-disc', label: '左前刹车盘' },
      { id: 'lf-brake-pad', label: '左前刹车片' },
      { id: 'lf-ball-joint', label: '左前球头' },
    ],
  },
  {
    id: 'left-rear',
    title: '左后区域',
    items: [
      { id: 'lr-shock', label: '左后减震器' },
      { id: 'lr-spring', label: '左后弹簧' },
      { id: 'lr-brake-drum', label: '左后刹车鼓/盘' },
      { id: 'lr-brake-shoe', label: '左后刹车片/蹄' },
    ],
  },
  {
    id: 'rear',
    title: '车尾区域',
    items: [
      { id: 'r-shock', label: '后减震器' },
      { id: 'r-spring', label: '后弹簧' },
      { id: 'r-brake-system', label: '后刹车系统' },
      { id: 'r-exhaust', label: '排气管' },
    ],
  },
  {
    id: 'right-rear',
    title: '右后区域',
    items: [
      { id: 'rr-shock', label: '右后减震器' },
      { id: 'rr-spring', label: '右后弹簧' },
      { id: 'rr-brake-drum', label: '右后刹车鼓/盘' },
      { id: 'rr-brake-shoe', label: '右后刹车片/蹄' },
    ],
  },
  {
    id: 'right-front',
    title: '右前区域',
    items: [
      { id: 'rf-strut', label: '右前减震器' },
      { id: 'rf-spring', label: '右前弹簧' },
      { id: 'rf-brake-disc', label: '右前刹车盘' },
      { id: 'rf-brake-pad', label: '右前刹车片' },
      { id: 'rf-ball-joint', label: '右前球头' },
    ],
  },
]

export default function MechanicalCheck({ onComplete }: MechanicalCheckProps) {
  const [checkResults, setCheckResults] = useState<Record<string, string>>({})

  const handleCheckChange = (id: string, value: string) => {
    setCheckResults(prev => ({ ...prev, [id]: value }))
    // 检查是否所有必填项都已填写
    const isComplete = checkCompleteness()
    if (isComplete) {
      onComplete()
    }
  }

  const checkCompleteness = () => {
    const allItemIds = mechanicalSections.flatMap(section =>
      section.items.map(item => `${section.id}-${item.id}`)
    )
    return allItemIds.every(id => checkResults[id])
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {mechanicalSections.map((section) => (
        <Card key={section.id} className="p-4 sm:p-6">
          <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 flex items-center gap-2">
            <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] sm:text-sm">
              {mechanicalSections.indexOf(section) + 1}
            </span>
            {section.title}
          </h3>
          <div className="space-y-3 sm:space-y-4">
            {section.items.map((item) => (
              <CheckItem
                key={`${section.id}-${item.id}`}
                id={`${section.id}-${item.id}`}
                label={item.label}
                value={checkResults[`${section.id}-${item.id}`]}
                onChange={(value) => handleCheckChange(`${section.id}-${item.id}`, value)}
                options={checkOptions}
                required
              />
            ))}
          </div>
        </Card>
      ))}
    </div>
  )
}
