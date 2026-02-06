'use client'

import { useState, useEffect, useRef, Suspense } from 'react'
import { Check, ChevronRight, ChevronLeft, Menu, Save, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Card } from '@/components/ui/card'
import { useToast } from '@/components/ui/use-toast'
import { useRouter, useSearchParams } from 'next/navigation'

// 导入各个检测模块
// (Components are now imported in src/config/inspection-modules.ts)

import { templateStorage, reportStorage, historyStorage, workOrderStorage } from '@/lib/storage'
import { generateReport } from '@/lib/report-generator'
import type { InspectionData, WorkOrder, InspectionTemplate } from '@/types/inspection'
import PageHeader from '@/components/PageHeader'
import BottomNav from '@/components/BottomNav'
import { COMPONENT_REGISTRY } from '@/config/inspection-modules'

function InspectionContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const workOrderId = searchParams.get('workOrderId')
  const { toast } = useToast()

  const [template, setTemplate] = useState<InspectionTemplate | null>(null)
  const [currentModule, setCurrentModule] = useState(0)
  const [completedModules, setCompletedModules] = useState<Set<number>>(new Set())
  const [showNavigation, setShowNavigation] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showWarning, setShowWarning] = useState(false)

  // 使用 ref 存储各模块的数据
  const dataRefs = useRef<Record<string, any>>({})
  const workOrderRef = useRef<WorkOrder | null>(null)

  // 加载模板和工单信息
  useEffect(() => {
    // 加载默认模板
    const defaultTemplate = templateStorage.getDefault()
    if (defaultTemplate) {
      setTemplate(defaultTemplate)
    }

    if (workOrderId) {
      const order = workOrderStorage.getById(workOrderId)
      if (order) {
        workOrderRef.current = order
      }
    }
  }, [workOrderId])

  if (!template) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">正在加载配置...</div>
  }

  const inspectionModules = template.modules
  const progress = (completedModules.size / inspectionModules.length) * 100

  const handleModuleComplete = (index: number, data?: any) => {
    setCompletedModules(prev => new Set(prev).add(index))
    if (data) {
      const moduleId = inspectionModules[index].id
      dataRefs.current[moduleId] = data
    }
  }

  // ... (keep handleNext, handlePrevious, handleSubmit)

  const handleNext = () => {
    if (currentModule < inspectionModules.length - 1) {
      setCurrentModule(prev => prev + 1)
    }
  }

  const handlePrevious = () => {
    if (currentModule > 0) {
      setCurrentModule(prev => prev - 1)
    }
  }

  const handleSubmit = async () => {
    // 检查是否完成所有模块
    if (completedModules.size < inspectionModules.length) {
      setShowWarning(true)
      toast({
        title: "提示",
        description: `还有 ${inspectionModules.length - completedModules.size} 个检测项未完成`,
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      // 收集所有检测数据
      const inspectionData: InspectionData = {
        ...dataRefs.current,
      }

      // 生成报告
      const report = generateReport(
        workOrderRef.current?.plateNumber || '未知车牌',
        workOrderRef.current?.modelSeries || '未知车型',
        inspectionData,
        workOrderRef.current?.inspector || '检测师'
      )

      // 保存报告
      reportStorage.save(report)

      // 保存历史记录
      const historyItem = {
        reportId: report.id,
        workOrderId: workOrderId || '',
        plateNumber: report.plateNumber,
        modelSeries: report.modelSeries,
        inspector: report.inspector || '检测师',
        overallStatus: report.overallStatus || 'good',
        abnormalCount: report.abnormalItems.length,
        inspectedAt: new Date().toISOString(),
      }
      historyStorage.add(historyItem)

      // 更新工单状态
      if (workOrderId && workOrderRef.current) {
        workOrderStorage.update(workOrderId, {
          status: 'completed',
          inspectionData,
        })
      }

      toast({
        title: "提交成功",
        description: "检测报告已生成",
      })

      // 跳转到报告页面
      router.push(`/reports/${report.id}`)
    } catch (error) {
      console.error('提交失败:', error)
      toast({
        title: "提交失败",
        description: "请稍后重试",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const currentModuleConfig = inspectionModules[currentModule]
  const CurrentComponent = COMPONENT_REGISTRY[currentModuleConfig.id]
  const isCurrentCompleted = completedModules.has(currentModule)

  return (
    <div className="min-h-screen bg-gray-50 pb-20 sm:pb-24">
      {/* 顶部进度条 */}
      <div className="sticky top-0 z-50 bg-white border-b shadow-sm">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-base font-bold text-gray-900">{template.name}</h1>
            <button
              onClick={() => setShowNavigation(!showNavigation)}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
          </div>
          <div className="flex items-center gap-3">
            <Progress value={progress} className="h-2 flex-1" />
            <span className="text-xs text-gray-600 whitespace-nowrap">
              {currentModule + 1}/{inspectionModules.length}
            </span>
          </div>
        </div>

        {/* 步骤导航（抽屉式） */}
        {showNavigation && (
          <div className="border-t bg-white animate-in slide-in-from-top-2">
            <div className="px-4 py-3 overflow-x-auto">
              <div className="flex gap-2 pb-2">
                {inspectionModules.map((module, index) => (
                  <button
                    key={module.id}
                    onClick={() => {
                      setCurrentModule(index)
                      setShowNavigation(false)
                    }}
                    className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${currentModule === index
                      ? 'bg-blue-600 text-white shadow-md'
                      : completedModules.has(index)
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                  >
                    {completedModules.has(index) ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <span className="w-3.5 h-3.5 flex items-center justify-center text-xs">
                        {index + 1}
                      </span>
                    )}
                    <span className="whitespace-nowrap">{module.title}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 主内容区 */}
      <div className="max-w-4xl mx-auto px-4 py-4 sm:px-6 sm:py-6">
        {/* 当前模块内容 */}
        <div className="bg-white rounded-lg sm:rounded-xl shadow-sm border p-4 sm:p-6">
          <div className="mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
              {currentModuleConfig.title}
            </h2>
            <div className="h-1 w-16 sm:w-20 bg-blue-600 rounded" />
          </div>

          {CurrentComponent ? (
            <CurrentComponent
              key={currentModuleConfig.id}
              onComplete={() => handleModuleComplete(currentModule)}
            />
          ) : (
            <div className="text-center py-10 text-gray-500">
              暂不支持该检测项: {currentModuleConfig.title}
            </div>
          )}
        </div>

        {/* 警告提示 */}
        {showWarning && completedModules.size < inspectionModules.length && (
          <Card className="mt-4 p-4 bg-yellow-50 border-yellow-200">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yellow-800 mb-1">未完成所有检测项</h3>
                <p className="text-sm text-yellow-700">
                  还有 {inspectionModules.length - completedModules.size} 个检测项未完成，请检查后再提交。
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* 导航按钮 */}
        <div className="mt-4 sm:mt-6 flex justify-between gap-3">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentModule === 0}
            className="flex-1 sm:flex-none"
            size="sm"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            上一步
          </Button>

          {currentModule < inspectionModules.length - 1 ? (
            <Button
              onClick={handleNext}
              className="flex-1 sm:flex-none"
              size="sm"
            >
              下一步
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex-1 sm:flex-none bg-green-600 hover:bg-green-700"
              size="sm"
            >
              <Save className="w-4 h-4 mr-1" />
              {isSubmitting ? '提交中...' : '提交检测报告'}
            </Button>
          )}
        </div>

        {/* 自动保存提示 */}
        {isCurrentCompleted && (
          <div className="mt-3 text-center text-xs text-gray-500">
            ✓ {currentModuleConfig.title} 已完成
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  )
}

export default function InspectionPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center">加载中...</div>}>
      <InspectionContent />
    </Suspense>
  )
}
