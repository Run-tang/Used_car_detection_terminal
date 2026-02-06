'use client'

import { useState, useEffect } from 'react'
import { Search, Filter, Calendar, User, CheckCircle, Clock, AlertCircle } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { workOrderStorage, reportStorage } from '@/lib/storage'
import { initializeMockData } from '@/lib/mock-data'
import type { WorkOrder, WorkOrderStatus } from '@/types/inspection'
import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import BottomNav from '@/components/BottomNav'

export default function WorkOrdersPage() {
  const [orders, setOrders] = useState<WorkOrder[]>([])
  const [filteredOrders, setFilteredOrders] = useState<WorkOrder[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  useEffect(() => {
    loadOrders()
    initializeMockData() // 初始化模拟数据
  }, [])

  useEffect(() => {
    filterOrders()
  }, [orders, searchQuery, statusFilter])

  const loadOrders = () => {
    const data = workOrderStorage.getAll()
    // 按更新时间倒序排列
    const sorted = data.sort((a, b) =>
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )
    setOrders(sorted)
  }

  const filterOrders = () => {
    let filtered = orders

    // 状态筛选
    if (statusFilter !== 'all') {
      filtered = filtered.filter(order => order.status === statusFilter)
    }

    // 搜索筛选
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(order =>
        order.plateNumber.toLowerCase().includes(query) ||
        order.vin.toLowerCase().includes(query) ||
        order.modelSeries.toLowerCase().includes(query)
      )
    }

    setFilteredOrders(filtered)
  }

  const getStatusBadge = (status: WorkOrderStatus) => {
    switch (status) {
      case 'pending':
        return (
          <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
            <Clock className="w-3 h-3 mr-1" />
            待检测
          </Badge>
        )
      case 'inspecting':
        return (
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
            <AlertCircle className="w-3 h-3 mr-1" />
            检测中
          </Badge>
        )
      case 'completed':
        return (
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <CheckCircle className="w-3 h-3 mr-1" />
            已完成
          </Badge>
        )
      case 'reviewing':
        return (
          <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
            <User className="w-3 h-3 mr-1" />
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

  return (
    <div className="min-h-screen bg-gray-50 pb-20 sm:pb-24">
      <PageHeader title="工单管理" />

      <div className="max-w-4xl mx-auto px-4 py-4 sm:px-6 sm:py-6">
        {/* 搜索和筛选 */}
        <Card className="p-4 mb-4">
          <div className="space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="搜索车牌号、VIN码、车型..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="flex gap-3">
              <div className="flex-1">
                <Label className="text-xs sm:text-sm mb-2 block">工单状态</Label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="全部状态" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部状态</SelectItem>
                    <SelectItem value="pending">待检测</SelectItem>
                    <SelectItem value="inspecting">检测中</SelectItem>
                    <SelectItem value="completed">已完成</SelectItem>
                    <SelectItem value="reviewing">审核中</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </Card>

        {/* 工单列表 */}
        <div className="space-y-3">
          {filteredOrders.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-gray-500 text-sm">暂无工单</p>
            </Card>
          ) : (
            filteredOrders.map((order) => (
              <Link key={order.id} href={`/work-orders/${order.id}`}>
                <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-gray-900">{order.plateNumber}</h3>
                        {getStatusBadge(order.status)}
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{order.modelSeries}</p>
                      <p className="text-xs text-gray-500">VIN: {order.vin}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-500 border-t pt-3">
                    <div className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5" />
                      <span>{order.assignedTo || '未分配'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{formatDate(order.updatedAt)}</span>
                    </div>
                  </div>
                </Card>
              </Link>
            ))
          )}
        </div>

        {/* 创建工单按钮（示例） */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            共 {filteredOrders.length} 个工单
          </p>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
