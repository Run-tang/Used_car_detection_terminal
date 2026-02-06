'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { FileText, Calendar, Car, User, AlertTriangle, CheckCircle, Search } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { reportStorage } from '@/lib/storage'
import type { InspectionReport } from '@/types/inspection'
import PageHeader from '@/components/PageHeader'
import BottomNav from '@/components/BottomNav'

export default function ReportsListPage() {
    const router = useRouter()
    const [reports, setReports] = useState<InspectionReport[]>([])
    const [searchQuery, setSearchQuery] = useState('')
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        loadReports()
    }, [])

    const loadReports = () => {
        setIsLoading(true)
        const allReports = reportStorage.getAll()
        // Sort by date descending
        allReports.sort((a, b) => {
            const dateA = new Date(a.createdAt || '').getTime()
            const dateB = new Date(b.createdAt || '').getTime()
            return dateB - dateA
        })
        setReports(allReports)
        setIsLoading(false)
    }

    const filteredReports = reports.filter(report => {
        const query = searchQuery.toLowerCase()
        const plateNumber = (report.plateNumber || report.workOrder?.plateNumber || '').toLowerCase()
        const modelSeries = (report.modelSeries || report.workOrder?.modelSeries || '').toLowerCase()
        return plateNumber.includes(query) || modelSeries.includes(query)
    })

    const getStatusBadge = (status?: string) => {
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
                return <Badge className="bg-gray-100 text-gray-700">未知</Badge>
        }
    }

    const formatDate = (dateString?: string) => {
        if (!dateString) return '---'
        const date = new Date(dateString)
        return date.toLocaleDateString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
        })
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-20 sm:pb-24">
            <PageHeader title="检测报告" />

            <div className="max-w-4xl mx-auto px-4 py-4 sm:px-6 sm:py-6">
                {/* Search */}
                <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                        type="text"
                        placeholder="搜索车牌号或车型..."
                        className="pl-10 bg-white"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                    <Card className="p-3 bg-blue-50 border-blue-100">
                        <p className="text-xs text-blue-600 mb-1">总报告数</p>
                        <p className="text-2xl font-bold text-blue-700">{reports.length}</p>
                    </Card>
                    <Card className="p-3 bg-green-50 border-green-100">
                        <p className="text-xs text-green-600 mb-1">正常报告</p>
                        <p className="text-2xl font-bold text-green-700">
                            {reports.filter(r => r.abnormalItems.length === 0).length}
                        </p>
                    </Card>
                </div>

                {/* Report List */}
                {isLoading ? (
                    <div className="text-center py-8 text-gray-500">加载中...</div>
                ) : filteredReports.length === 0 ? (
                    <div className="text-center py-8">
                        <FileText className="w-12 h-12 mx-auto text-gray-300 mb-3" />
                        <p className="text-gray-500">暂无检测报告</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {filteredReports.map((report) => (
                            <Card
                                key={report.id}
                                className="p-4 cursor-pointer hover:shadow-md transition-shadow active:bg-gray-50"
                                onClick={() => router.push(`/reports/${report.workOrderId || report.id}`)}
                            >
                                <div className="flex items-start justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <Car className="w-5 h-5 text-blue-600" />
                                        <span className="font-semibold text-gray-900">
                                            {report.plateNumber || report.workOrder?.plateNumber}
                                        </span>
                                    </div>
                                    {getStatusBadge(report.overallStatus)}
                                </div>

                                <p className="text-sm text-gray-600 mb-2 truncate">
                                    {report.modelSeries || report.workOrder?.modelSeries}
                                </p>

                                <div className="flex items-center justify-between text-xs text-gray-500">
                                    <div className="flex items-center gap-1">
                                        <User className="w-3 h-3" />
                                        <span>{report.inspector || '未知'}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Calendar className="w-3 h-3" />
                                        <span>{formatDate(report.createdAt)}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        {report.abnormalItems.length > 0 ? (
                                            <>
                                                <AlertTriangle className="w-3 h-3 text-red-500" />
                                                <span className="text-red-500">{report.abnormalItems.length}项异常</span>
                                            </>
                                        ) : (
                                            <>
                                                <CheckCircle className="w-3 h-3 text-green-500" />
                                                <span className="text-green-500">无异常</span>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}
            </div>

            <BottomNav />
        </div>
    )
}
