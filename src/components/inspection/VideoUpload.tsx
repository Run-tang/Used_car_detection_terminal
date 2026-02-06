'use client'

import { useRef, useState } from 'react'
import { Upload, X, Video, Camera as CameraIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

interface VideoUploadProps {
  label: string
  value?: string
  onChange: (url: string) => void
  required?: boolean
  description?: string
  maxSize?: number // MB
  maxDuration?: number // seconds
}

export default function VideoUpload({
  label,
  value,
  onChange,
  required = false,
  description,
  maxSize = 50,
  maxDuration = 60,
}: VideoUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // 验证文件大小
    if (file.size > maxSize * 1024 * 1024) {
      alert(`视频大小不能超过 ${maxSize}MB`)
      return
    }

    // 验证文件类型
    if (!file.type.startsWith('video/')) {
      alert('请上传视频文件')
      return
    }

    setUploading(true)

    try {
      // 将文件转换为 Base64
      const reader = new FileReader()
      reader.onloadend = () => {
        const base64String = reader.result as string
        onChange(base64String)
        setUploading(false)
      }
      reader.readAsDataURL(file)
    } catch (error) {
      console.error('上传失败:', error)
      alert('上传失败，请重试')
      setUploading(false)
    }
  }

  const handleCameraCapture = async () => {
    // 创建一个隐藏的 input 来调用摄像头录像
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'video/*'
    input.capture = 'environment'
    input.onchange = (e) => {
      const target = e.target as HTMLInputElement
      if (target.files?.[0]) {
        const file = target.files[0]
        const reader = new FileReader()
        reader.onloadend = () => {
          const base64String = reader.result as string
          onChange(base64String)
        }
        reader.readAsDataURL(file)
      }
    }
    input.click()
  }

  const handleRemove = () => {
    onChange('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <Card className="p-3 sm:p-4">
      <div className="space-y-3">
        <div>
          <span className="text-xs sm:text-sm font-medium text-gray-900">
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </span>
          {description && (
            <p className="text-[10px] sm:text-xs text-gray-500 mt-1">{description}</p>
          )}
        </div>

        {/* 已上传预览 */}
        {value ? (
          <div className="relative">
            <video
              src={value}
              className="w-full h-40 sm:h-48 object-cover rounded-lg"
              controls
            />
            <Button
              type="button"
              variant="destructive"
              size="icon"
              onClick={handleRemove}
              className="absolute top-2 right-2 h-7 w-7 sm:h-8 sm:w-8 z-10"
            >
              <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Button>
          </div>
        ) : (
          /* 上传按钮 */
          <div className="grid grid-cols-2 gap-3">
            {/* 文件上传按钮 */}
            <Button
              type="button"
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="h-24 sm:h-32 flex flex-col items-center justify-center gap-1.5 sm:gap-2 border-dashed"
            >
              <Video className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400" />
              <span className="text-[10px] sm:text-sm text-gray-600">
                {uploading ? '上传中...' : '选择视频'}
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                onChange={handleFileSelect}
                className="hidden"
              />
            </Button>

            {/* 录像按钮 */}
            <Button
              type="button"
              variant="outline"
              onClick={handleCameraCapture}
              disabled={uploading}
              className="h-24 sm:h-32 flex flex-col items-center justify-center gap-1.5 sm:gap-2 border-dashed"
            >
              <CameraIcon className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400" />
              <span className="text-[10px] sm:text-sm text-gray-600">开始录像</span>
            </Button>
          </div>
        )}

        {!value && required && (
          <p className="text-[10px] sm:text-xs text-red-500 mt-1">请上传视频</p>
        )}
      </div>
    </Card>
  )
}
