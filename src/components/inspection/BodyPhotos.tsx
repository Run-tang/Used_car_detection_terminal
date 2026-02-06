'use client'

import { useState } from 'react'
import ImageUpload from './ImageUpload'

interface BodyPhotosProps {
  onComplete: () => void
}

const photoPositions = [
  { id: 'left-front-45', label: '左前45度', description: '拍摄车辆左前方45度全景' },
  { id: 'left-front-door', label: '左前门板', description: '拍摄左前门板特写' },
  { id: 'front-seats', label: '前排座椅', description: '拍摄前排座椅全景' },
  { id: 'keys', label: '车钥匙', description: '拍摄所有车钥匙' },
  { id: 'dashboard', label: '仪表盘', description: '拍摄仪表盘特写，显示里程数' },
  { id: 'rear-seats', label: '后排全景', description: '拍摄后排座椅全景' },
  { id: 'center-console', label: '完整中控台全景', description: '拍摄完整中控台' },
  { id: 'trunk', label: '后备箱', description: '拍摄后备箱内部' },
  { id: 'right-rear-45', label: '右后45度', description: '拍摄车辆右后方45度全景' },
  { id: 'chassis', label: '车辆底盘', description: '拍摄车辆底盘' },
  { id: 'nameplate', label: '铭牌', description: '拍摄车辆铭牌特写' },
  { id: 'vin-code', label: '车架号', description: '拍摄车架号清晰特写' },
  { id: 'engine-compartment', label: '发动机舱', description: '拍摄发动机舱全景' },
  { id: 'front-chassis', label: '车辆前底盘', description: '拍摄车辆前底盘' },
]

export default function BodyPhotos({ onComplete }: BodyPhotosProps) {
  const [photos, setPhotos] = useState<Record<string, string>>({})

  const handlePhotoChange = (id: string, url: string) => {
    setPhotos(prev => ({ ...prev, [id]: url }))
    // 检查是否所有必填项都已填写
    const isComplete = checkCompleteness()
    if (isComplete) {
      onComplete()
    }
  }

  const checkCompleteness = () => {
    // 前10张为必填项
    const requiredIds = photoPositions.slice(0, 10).map(p => p.id)
    return requiredIds.every(id => photos[id])
  }

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
        <h4 className="font-semibold text-blue-900 mb-2">拍摄要求</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• 请确保照片清晰、光线充足</li>
          <li>• 前10张图片为必填项，后4张可根据实际情况补充</li>
          <li>• 拍摄时请按照指引角度拍摄</li>
          <li>• 建议使用横屏拍摄，画面更加完整</li>
        </ul>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {photoPositions.map((position, index) => (
          <ImageUpload
            key={position.id}
            label={position.label}
            value={photos[position.id]}
            onChange={(url) => handlePhotoChange(position.id, url)}
            required={index < 10}
            description={position.description}
          />
        ))}
      </div>
    </div>
  )
}
