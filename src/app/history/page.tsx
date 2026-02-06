'use client'

import { useState, useEffect } from 'react'
import { Search, FileText, Calendar, Car, ArrowRight } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { historyStorage } from '@/lib/storage'
import { initializeMockData } from '@/lib/mock-data'
import type { InspectionHistory } from '@/types/inspection'
import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import BottomNav from '@/components/BottomNav'

export default function HistoryPage() {
  const [history, setHistory] = useState<InspectionHistory[]>([])
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    loadHistory()
    initializeMockData() // 初始化模拟数据
  }, [])

  useEffect(() => {
    filterHistory()
  }, [searchQuery])

  const loadHistory = () => {
    const data = historyStorage.getAll()
    setHistory(data)
  }

  const filterHistory = () => {
    if (!searchQuery) {
      loadHistory()
      return
    }

    const query = searchQuery.toLowerCase()
    const filtered = historyStorage.getAll().filter(item =>
      item.plateNumber.toLowerCase().includes(query) ||
      item.modelSeries.toLowerCase().includes(query)
    )
    setHistory(filtered)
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

  return (
    <div className="min-h-screen bg-gray-50 pb-20 sm:pb-24">
      <PageHeader title="检测历史" />

      <div className="max-w-4xl mx-auto px-4 py-4 sm:px-6 sm:py-6">
        {/* 搜索框 */}
        <Card className="p-4 mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="搜索车牌号或车型..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </Card>

        {/* 历史记录列表 */}
        <div className="space-y-3">
          {history.length === 0 ? (
            <Card className="p-8 text-center">
              <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 text-sm">暂无检测历史</p>
            </Card>
          ) : (
            history.map((item, index) => (
              <Link key={item.reportId || index} href={`/reports/${item.workOrderId}`}>
                <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-gray-900">{item.plateNumber}</h3>
                        {getStatusBadge(item.overallStatus)}
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{item.modelSeries}</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400" />
                  </div>

                  <div className="flex items-center gap-4 text-xs text-gray-500 border-t pt-3">
                    <div className="flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5" />
                      <span>异常 {item.abnormalCount} 项</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{formatDate(item.inspectedAt)}</span>
                    </div>
                    {item.inspector && (
                      <div className="flex items-center gap-1">
                        <Car className="w-3.5 h-3.5" />
                        <span>{item.inspector}</span>
                      </div>
                    )}
                  </div>
                </Card>
              </Link>
            ))
          )}
        </div>

        {/* 统计信息 */}
        {history.length > 0 && (
          <Card className="p-4 mt-6">
            <h3 className="font-semibold mb-3 text-sm">统计信息</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-blue-600">{history.length}</div>
                <div className="text-xs text-gray-600">检测总数</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">
                  {history.filter(h => h.overallStatus === 'excellent' || h.overallStatus === 'good').length}
                </div>
                <div className="text-xs text-gray-600">优良</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-yellow-600">
                  {history.filter(h => h.overallStatus === 'fair').length}
                </div>
                <div className="text-xs text-gray-600">一般</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-red-600">
                  {history.filter(h => h.overallStatus === 'poor').length}
                </div>
                <div className="text-xs text-gray-600">较差</div>
              </div>
            </div>
          </Card>
        )}
      </div>

      <BottomNav />
    </div>
  )
}
