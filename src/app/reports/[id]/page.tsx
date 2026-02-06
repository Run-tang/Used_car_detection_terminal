'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Download, Share2, FileText, AlertTriangle, CheckCircle, Car, Calendar, User, Image as ImageIcon } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { reportStorage, historyStorage } from '@/lib/storage'
import { summarizeAbnormalItems, generateReportId } from '@/lib/report-generator'
import type { InspectionReport } from '@/types/inspection'
import PageHeader from '@/components/PageHeader'
import BottomNav from '@/components/BottomNav'

export default function ReportDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [report, setReport] = useState<InspectionReport | null>(null)
  const [shareUrl, setShareUrl] = useState<string>('')

  useEffect(() => {
    loadReport()
  }, [params.id])

  const loadReport = () => {
    const reportData = reportStorage.getById(params.id as string)
    if (reportData) {
      setReport(reportData)
      // 生成分享链接
      setShareUrl(`${window.location.origin}/reports/${params.id}`)
    }
  }

  const handleExport = () => {
    if (!report) return

    // 导出为JSON
    const dataStr = JSON.stringify(report, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    const plateNumber = report.workOrder?.plateNumber || report.plateNumber
    link.download = `检测报告_${plateNumber}_${generateReportId()}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `检测报告 - ${report?.workOrder?.plateNumber || report?.plateNumber}`,
          text: `查看 ${report?.modelSeries || report?.workOrder?.modelSeries} 的检测报告`,
          url: shareUrl,
        })
      } catch (error) {
        console.error('分享失败:', error)
      }
    } else {
      // 复制到剪贴板
      navigator.clipboard.writeText(shareUrl)
      alert('分享链接已复制到剪贴板')
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'excellent':
        return <Badge className="bg-green-100 text-green-700">优秀</Badge>
      case 'good':
        return <Badge className="bg-blue-100 text-blue-700">良好</Badge>
      case 'fair':
        return <Badge className="bg-yellow-100 text-yellow-700">一般</Badge>
      case 'poor':
        return <Badge className="bg-red-100 text-red-700">较差</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  if (!report) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">报告不存在</p>
      </div>
    )
  }

  const headerRightContent = (
    <div className="flex gap-2">
      <Button variant="ghost" size="icon" onClick={handleExport}>
        <Download className="w-5 h-5" />
      </Button>
      <Button variant="ghost" size="icon" onClick={handleShare}>
        <Share2 className="w-5 h-5" />
      </Button>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 pb-20 sm:pb-24">
      <PageHeader title="检测报告" showBack={true} rightContent={headerRightContent} />

      <div className="max-w-4xl mx-auto px-4 py-4 sm:px-6 sm:py-6">
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">概览</TabsTrigger>
            <TabsTrigger value="details">详情</TabsTrigger>
            <TabsTrigger value="images">图片</TabsTrigger>
            <TabsTrigger value="videos">视频</TabsTrigger>
          </TabsList>

          {/* 概览 */}
          <TabsContent value="overview" className="space-y-4">
            <Card className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">{report.plateNumber}</h2>
                {getStatusBadge(report.overallStatus || 'good')}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Car className="w-4 h-4" />
                  <span>{report.modelSeries}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <User className="w-4 h-4" />
                  <span>{report.inspector || report.workOrder?.assignedTo || '未分配'}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>{report.inspectedAt ? formatDate(report.inspectedAt) : formatDate(report.updatedAt || report.createdAt || '')}</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    检测结论
                  </h3>
                  <p className="text-sm text-gray-800">{report.summary || report.conclusion?.summary || '无'}</p>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">异常项目</h3>
                  {report.abnormalItems.length === 0 ? (
                    <div className="flex items-center gap-2 text-green-600">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-sm">无异常项目</span>
                    </div>
                  ) : (
                    <div className="bg-red-50 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-3 text-red-700">
                        <AlertTriangle className="w-4 h-4" />
                        <span className="font-medium">发现 {report.abnormalItems.length} 处异常</span>
                      </div>
                      <div className="space-y-2">
                        {report.abnormalItems.map((item, index) => (
                          <div key={index} className="text-sm text-red-700 flex items-start gap-2">
                            <span>•</span>
                            <div>
                              <span>{item.label}</span>
                              {item.note && <p className="text-xs text-red-600 mt-1">{item.note}</p>}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="font-semibold mb-2">检测建议</h3>
                  <div className="space-y-2">
                    {(report.recommendations || report.conclusion?.recommendations || []).map((rec, index) => (
                      <div key={index} className="text-sm text-gray-700 flex items-start gap-2">
                        <span>•</span>
                        <span>{rec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* 详情 */}
          <TabsContent value="details" className="space-y-4">
            <Card className="p-4 sm:p-6">
              <h3 className="font-semibold mb-4">车辆基本信息</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">VIN码</span>
                  <span className="font-medium">{report.documents.vin}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">发动机号</span>
                  <span className="font-medium">{report.documents.engineNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">注册日期</span>
                  <span className="font-medium">{report.documents.registrationDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">座位数</span>
                  <span className="font-medium">{report.documents.seatCount}座</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">排量</span>
                  <span className="font-medium">{report.vehicleInfo.displacement}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">外观颜色</span>
                  <span className="font-medium">{report.vehicleInfo.exteriorColor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">所有人类型</span>
                  <span className="font-medium">{report.documents.ownerType === 'private' ? '私户' : '公户'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">使用性质</span>
                  <span className="font-medium">{report.documents.useType}</span>
                </div>
              </div>
            </Card>

            <Card className="p-4 sm:p-6">
              <h3 className="font-semibold mb-4">保险信息</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">交强险</span>
                  <span className="font-medium">{report.documents.compulsoryInsurance === 'yes' ? '有' : '无'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">商业险</span>
                  <span className="font-medium">{report.documents.commercialInsurance === 'yes' ? '有' : '无'}</span>
                </div>
              </div>
            </Card>

            <Card className="p-4 sm:p-6">
              <h3 className="font-semibold mb-4">火烧涉水检查</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">火烧检查</span>
                  {report.fireWaterCheck.fireCheck === 'no' ? (
                    <Badge className="bg-green-100 text-green-700">无痕迹</Badge>
                  ) : (
                    <Badge variant="destructive">{report.fireWaterCheck.fireCheck === 'yes' ? '有痕迹' : '疑似'}</Badge>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">涉水检查</span>
                  {report.fireWaterCheck.waterCheck === 'no' ? (
                    <Badge className="bg-green-100 text-green-700">无痕迹</Badge>
                  ) : (
                    <Badge variant="destructive">{report.fireWaterCheck.waterCheck === 'yes' ? '有痕迹' : '疑似'}</Badge>
                  )}
                </div>
                {report.fireWaterCheck.fireDescription && (
                  <div className="mt-2">
                    <span className="text-gray-600 block mb-1">火烧说明：</span>
                    <p className="text-sm text-gray-800">{report.fireWaterCheck.fireDescription}</p>
                  </div>
                )}
                {report.fireWaterCheck.waterDescription && (
                  <div className="mt-2">
                    <span className="text-gray-600 block mb-1">涉水说明：</span>
                    <p className="text-sm text-gray-800">{report.fireWaterCheck.waterDescription}</p>
                  </div>
                )}
              </div>
            </Card>
          </TabsContent>

          {/* 图片 */}
          <TabsContent value="images" className="space-y-4">
            <Card className="p-4 sm:p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <ImageIcon className="w-4 h-4" />
                车身主图
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(report.bodyPhotos).map(([key, url], index) => (
                  <img
                    key={index}
                    src={url}
                    alt={key}
                    className="w-full h-32 object-cover rounded-lg cursor-pointer hover:opacity-80"
                    onClick={() => window.open(url, '_blank')}
                  />
                ))}
              </div>
            </Card>

            <Card className="p-4 sm:p-6">
              <h3 className="font-semibold mb-4">证件图片</h3>
              <div className="grid grid-cols-2 gap-3">
                {report.documents.drivingLicenseFront && (
                  <div>
                    <p className="text-xs text-gray-600 mb-1">行驶证正面</p>
                    <img
                      src={report.documents.drivingLicenseFront}
                      alt="行驶证正面"
                      className="w-full h-32 object-cover rounded-lg cursor-pointer hover:opacity-80"
                      onClick={() => window.open(report.documents.drivingLicenseFront, '_blank')}
                    />
                  </div>
                )}
                {report.documents.drivingLicenseBack && (
                  <div>
                    <p className="text-xs text-gray-600 mb-1">行驶证背面</p>
                    <img
                      src={report.documents.drivingLicenseBack}
                      alt="行驶证背面"
                      className="w-full h-32 object-cover rounded-lg cursor-pointer hover:opacity-80"
                      onClick={() => window.open(report.documents.drivingLicenseBack, '_blank')}
                    />
                  </div>
                )}
              </div>
            </Card>
          </TabsContent>

          {/* 视频 */}
          <TabsContent value="videos" className="space-y-4">
            <Card className="p-4 sm:p-6">
              <h3 className="font-semibold mb-4">工况视频</h3>
              <div className="space-y-4">
                {report.videos.exteriorVideo && (
                  <div>
                    <p className="text-sm text-gray-600 mb-2">整车外观视频</p>
                    <video src={report.videos.exteriorVideo} controls className="w-full rounded-lg" />
                  </div>
                )}
                {report.videos.exhaustVideo && (
                  <div>
                    <p className="text-sm text-gray-600 mb-2">尾气工况视频</p>
                    <video src={report.videos.exhaustVideo} controls className="w-full rounded-lg" />
                  </div>
                )}
                {report.videos.engineVideo && (
                  <div>
                    <p className="text-sm text-gray-600 mb-2">发动机工况视频</p>
                    <video src={report.videos.engineVideo} controls className="w-full rounded-lg" />
                  </div>
                )}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNav />
    </div>
  )
}
