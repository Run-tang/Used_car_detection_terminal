'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, User, Calendar, FileText, AlertTriangle, CheckCircle } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { workOrderStorage, reportStorage } from '@/lib/storage'
import type { WorkOrder, WorkOrderStatus, InspectionReport } from '@/types/inspection'
import PageHeader from '@/components/PageHeader'
import BottomNav from '@/components/BottomNav'

export default function WorkOrderDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [order, setOrder] = useState<WorkOrder | null>(null)
  const [report, setReport] = useState<InspectionReport | null>(null)
  const [showAssignDialog, setShowAssignDialog] = useState(false)
  const [selectedInspector, setSelectedInspector] = useState('')

  useEffect(() => {
    loadOrder()
  }, [params.id])

  const loadOrder = () => {
    const orderData = workOrderStorage.getById(params.id as string)
    if (orderData) {
      setOrder(orderData)
      const reportData = reportStorage.getById(orderData.id)
      setReport(reportData || null)
    }
  }

  const handleAssign = () => {
    if (!order || !selectedInspector) return

    workOrderStorage.assign(order.id, selectedInspector)
    setShowAssignDialog(false)
    loadOrder()
  }

  const handleStartInspection = () => {
    if (!order) return

    // 更新工单状态为检测中
    workOrderStorage.updateStatus(order.id, 'inspecting')
    loadOrder()

    // 跳转到检测页面
    router.push(`/inspection?orderId=${order.id}`)
  }

  const handleViewReport = () => {
    if (!report) return
    router.push(`/reports/${report.workOrderId}`)
  }

  const getStatusBadge = (status: WorkOrderStatus) => {
    switch (status) {
      case 'pending':
        return (
          <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
            待检测
          </Badge>
        )
      case 'inspecting':
        return (
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
            检测中
          </Badge>
        )
      case 'completed':
        return (
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            已完成
          </Badge>
        )
      case 'reviewing':
        return (
          <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
            审核中
          </Badge>
        )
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

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">工单不存在</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20 sm:pb-24">
      <PageHeader title="工单详情" showBack={true} />

      <div className="max-w-4xl mx-auto px-4 py-4 sm:px-6 sm:py-6">
        {/* 工单基本信息 */}
        <Card className="p-4 sm:p-6 mb-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">{order.plateNumber}</h2>
            {getStatusBadge(order.status)}
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">车型车系</span>
              <span className="font-medium">{order.modelSeries}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">VIN码</span>
              <span className="font-medium">{order.vin}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">检测师</span>
              <span className="font-medium">{order.assignedTo || '未分配'}</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1 text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>创建时间</span>
              </div>
              <span className="font-medium">{formatDate(order.createdAt)}</span>
            </div>
          </div>
        </Card>

        {/* 操作按钮 */}
        <Card className="p-4 mb-4">
          <div className="flex flex-col sm:flex-row gap-3">
            {order.status === 'pending' && (
              <>
                <Dialog open={showAssignDialog} onOpenChange={setShowAssignDialog}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="flex-1">
                      <User className="w-4 h-4 mr-2" />
                      分配检测师
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>分配检测师</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label>选择检测师</Label>
                        <Select value={selectedInspector} onValueChange={setSelectedInspector}>
                          <SelectTrigger>
                            <SelectValue placeholder="请选择检测师" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="张师傅">张师傅</SelectItem>
                            <SelectItem value="李师傅">李师傅</SelectItem>
                            <SelectItem value="王师傅">王师傅</SelectItem>
                            <SelectItem value="赵师傅">赵师傅</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <Button onClick={handleAssign} className="w-full" disabled={!selectedInspector}>
                        确认分配
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>

                <Button className="flex-1" onClick={handleStartInspection}>
                  开始检测
                </Button>
              </>
            )}

            {order.status === 'inspecting' && (
              <Button className="flex-1" onClick={() => router.push(`/inspection?orderId=${order.id}`)}>
                继续检测
              </Button>
            )}

            {order.status === 'completed' && report && (
              <Button className="flex-1" onClick={handleViewReport}>
                <FileText className="w-4 h-4 mr-2" />
                查看检测报告
              </Button>
            )}
          </div>
        </Card>

        {/* 检测报告摘要 */}
        {report && (
          <Card className="p-4 sm:p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5" />
              检测报告
            </h3>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">检测状态</span>
                <div className="flex items-center gap-2">
                  {report.overallStatus === 'excellent' && (
                    <Badge className="bg-green-100 text-green-700">优秀</Badge>
                  )}
                  {report.overallStatus === 'good' && (
                    <Badge className="bg-blue-100 text-blue-700">良好</Badge>
                  )}
                  {report.overallStatus === 'fair' && (
                    <Badge className="bg-yellow-100 text-yellow-700">一般</Badge>
                  )}
                  {report.overallStatus === 'poor' && (
                    <Badge className="bg-red-100 text-red-700">较差</Badge>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-600">异常项目</span>
                <div className="flex items-center gap-2">
                  {report.abnormalItems.length > 0 ? (
                    <Badge variant="destructive">
                      <AlertTriangle className="w-3 h-3 mr-1" />
                      {report.abnormalItems.length} 处
                    </Badge>
                  ) : (
                    <Badge className="bg-green-100 text-green-700">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      无异常
                    </Badge>
                  )}
                </div>
              </div>

              {report.abnormalItems.length > 0 && (
                <div>
                  <span className="text-gray-600 block mb-2">异常项目列表：</span>
                  <div className="bg-red-50 rounded-lg p-3 space-y-2">
                    {report.abnormalItems.slice(0, 5).map((item, index) => (
                      <div key={index} className="text-sm text-red-700">
                        • {item.label}
                      </div>
                    ))}
                    {report.abnormalItems.length > 5 && (
                      <div className="text-sm text-red-600">
                        ... 还有 {report.abnormalItems.length - 5} 项
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div>
                <span className="text-gray-600 block mb-2">检测结论：</span>
                <p className="text-sm text-gray-800">{report.summary || report.conclusion?.summary || '无'}</p>
              </div>
            </div>
          </Card>
        )}
      </div>

      <BottomNav />
    </div>
  )
}
