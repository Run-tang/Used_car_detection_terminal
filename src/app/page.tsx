'use client'

import Link from 'next/link'
import { ClipboardList, FileText, History, Search, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { initializeMockData, clearMockData } from '@/lib/mock-data'
import BottomNav from '@/components/BottomNav'

export default function Home() {
  const handleInitData = () => {
    initializeMockData()
    alert('模拟数据已初始化！')
  }

  const handleClearData = () => {
    if (confirm('确定要清除所有数据吗？')) {
      clearMockData()
      alert('所有数据已清除！')
      window.location.reload()
    }
  }
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 pb-safe">
      <main className="max-w-4xl mx-auto px-4 py-6 sm:px-6 sm:py-8">
        {/* 头部 */}
        <div className="text-center mb-8 sm:mb-10">
          <h1 className="text-2xl sm:text-3xl font-bold mb-3">二手车检测系统</h1>
          <p className="text-gray-600 max-w-md mx-auto text-sm sm:text-base">
            专业的二手车检测工具，支持全面的车辆检测和评估
          </p>
        </div>

        {/* 功能入口网格 */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-8">
          {/* 开始检测 */}
          <Link
            href="/inspection"
            className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-4 sm:p-6 rounded-xl shadow-md hover:shadow-lg transition-all active:scale-95"
          >
            <div className="flex flex-col items-center text-center">
              <Search className="w-8 h-8 sm:w-10 sm:h-10 mb-2 sm:mb-3" />
              <h3 className="font-semibold text-sm sm:text-base mb-1">开始检测</h3>
              <p className="text-xs sm:text-sm opacity-90">新建检测任务</p>
            </div>
          </Link>

          {/* 工单管理 */}
          <Link
            href="/work-orders"
            className="bg-white border-2 border-gray-200 p-4 sm:p-6 rounded-xl shadow-sm hover:shadow-md hover:border-blue-300 transition-all active:scale-95"
          >
            <div className="flex flex-col items-center text-center">
              <ClipboardList className="w-8 h-8 sm:w-10 sm:h-10 mb-2 sm:mb-3 text-blue-600" />
              <h3 className="font-semibold text-sm sm:text-base mb-1 text-gray-900">工单管理</h3>
              <p className="text-xs sm:text-sm text-gray-600">查看和分配工单</p>
            </div>
          </Link>

          {/* 检测报告 */}
          <Link
            href="/work-orders"
            className="bg-white border-2 border-gray-200 p-4 sm:p-6 rounded-xl shadow-sm hover:shadow-md hover:border-green-300 transition-all active:scale-95"
          >
            <div className="flex flex-col items-center text-center">
              <FileText className="w-8 h-8 sm:w-10 sm:h-10 mb-2 sm:mb-3 text-green-600" />
              <h3 className="font-semibold text-sm sm:text-base mb-1 text-gray-900">检测报告</h3>
              <p className="text-xs sm:text-sm text-gray-600">查看已完成的报告</p>
            </div>
          </Link>

          {/* 检测历史 */}
          <Link
            href="/history"
            className="bg-white border-2 border-gray-200 p-4 sm:p-6 rounded-xl shadow-sm hover:shadow-md hover:border-purple-300 transition-all active:scale-95"
          >
            <div className="flex flex-col items-center text-center">
              <History className="w-8 h-8 sm:w-10 sm:h-10 mb-2 sm:mb-3 text-purple-600" />
              <h3 className="font-semibold text-sm sm:text-base mb-1 text-gray-900">检测历史</h3>
              <p className="text-xs sm:text-sm text-gray-600">历史检测记录</p>
            </div>
          </Link>
        </div>

        {/* 检测项目列表 */}
        <div className="bg-white rounded-xl shadow-sm border p-4 sm:p-6">
          <h3 className="font-semibold text-gray-900 mb-4 text-sm sm:text-base">检测项目包括</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-blue-500" />
              <span>证件手续检查</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-blue-500" />
              <span>车型信息录入</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-blue-500" />
              <span>车身主图拍摄</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-blue-500" />
              <span>机电全面检测</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-blue-500" />
              <span>火烧涉水检查</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-blue-500" />
              <span>工况视频拍摄</span>
            </div>
          </div>
        </div>

        {/* 数据管理 */}
        <div className="bg-white rounded-xl shadow-sm border p-4 sm:p-6">
          <h3 className="font-semibold text-gray-900 mb-4 text-sm sm:text-base flex items-center gap-2">
            <RefreshCw className="w-4 h-4" />
            数据管理
          </h3>
          <div className="flex gap-3">
            <Button
              onClick={handleInitData}
              variant="outline"
              className="flex-1 sm:flex-none text-xs sm:text-sm"
              size="sm"
            >
              初始化模拟数据
            </Button>
            <Button
              onClick={handleClearData}
              variant="outline"
              className="flex-1 sm:flex-none text-xs sm:text-sm border-red-300 text-red-600 hover:bg-red-50 hover:border-red-400"
              size="sm"
            >
              清除所有数据
            </Button>
          </div>
          <p className="mt-3 text-[10px] sm:text-xs text-gray-500">
            首次使用请点击"初始化模拟数据"来体验完整功能
          </p>
        </div>

        {/* 底部信息 */}
        <div className="mt-6 sm:mt-8 text-center text-xs text-gray-500">
          <p>专业、快速、准确的二手车检测服务</p>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
