import { NextRequest, NextResponse } from 'next/server'
import { S3Storage } from 'coze-coding-dev-sdk'

// 初始化对象存储
const storage = new S3Storage({
  endpointUrl: process.env.COZE_BUCKET_ENDPOINT_URL,
  accessKey: '',
  secretKey: '',
  bucketName: process.env.COZE_BUCKET_NAME,
  region: 'cn-beijing',
})

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    const fileType = formData.get('fileType') as string || 'image'

    if (!file) {
      return NextResponse.json(
        { error: '未找到文件' },
        { status: 400 }
      )
    }

    // 验证文件类型
    if (fileType === 'image' && !file.type.startsWith('image/')) {
      return NextResponse.json(
        { error: '请上传图片文件' },
        { status: 400 }
      )
    }

    if (fileType === 'video' && !file.type.startsWith('video/')) {
      return NextResponse.json(
        { error: '请上传视频文件' },
        { status: 400 }
      )
    }

    // 将文件转换为 Buffer
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // 生成文件名
    const timestamp = Date.now()
    const fileExtension = file.name.split('.').pop()
    const fileName = `${fileType}/${timestamp}.${fileExtension}`

    // 上传到对象存储
    const key = await storage.uploadFile({
      fileContent: buffer,
      fileName: fileName,
      contentType: file.type,
    })

    // 生成访问 URL
    const url = await storage.generatePresignedUrl({
      key: key,
      expireTime: 86400, // 24小时
    })

    return NextResponse.json({
      success: true,
      key: key,
      url: url,
      fileName: file.name,
      fileSize: file.size,
    })
  } catch (error) {
    console.error('上传失败:', error)
    return NextResponse.json(
      { error: '上传失败，请重试' },
      { status: 500 }
    )
  }
}
