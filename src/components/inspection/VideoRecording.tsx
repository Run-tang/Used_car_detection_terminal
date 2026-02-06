'use client'

import VideoUpload from './VideoUpload'

interface VideoRecordingProps {
  onComplete: () => void
}

export default function VideoRecording({ onComplete }: VideoRecordingProps) {
  const handleVideoChange = () => {
    // 这里可以添加完成检查逻辑
    // 目前简化处理，用户上传任何视频都视为完成
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-4 mb-4">
        <h4 className="font-semibold text-blue-900 mb-2 text-sm sm:text-base">视频拍摄要求</h4>
        <ul className="text-xs sm:text-sm text-blue-800 space-y-1">
          <li>• 请确保视频清晰、光线充足</li>
          <li>• 视频时长建议10-30秒</li>
          <li>• 拍摄时请保持设备稳定</li>
          <li>• 外观视频请展示车辆整体和细节</li>
          <li>• 尾气和发动机视频请在启动状态下拍摄</li>
        </ul>
      </div>

      <VideoUpload
        label="整车外观视频"
        onChange={handleVideoChange}
        required
        description="请围绕车辆拍摄一圈，展示整体外观和各个角度"
        maxSize={100}
        maxDuration={60}
      />

      <VideoUpload
        label="尾气工况视频"
        onChange={handleVideoChange}
        required
        description="请在发动机启动状态下拍摄排气管尾气"
        maxSize={100}
        maxDuration={60}
      />

      <VideoUpload
        label="发动机工况视频"
        onChange={handleVideoChange}
        required
        description="请拍摄发动机舱，展示发动机运转状态和声音"
        maxSize={100}
        maxDuration={60}
      />
    </div>
  )
}
