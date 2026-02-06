import type { InspectionReport, CheckItemResult } from '@/types/inspection'

// 生成报告ID
export function generateReportId(): string {
  return `report-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
}

// 生成完整的检测报告
export function generateReport(
  plateNumber: string,
  modelSeries: string,
  inspectionData: any,
  inspector: string = '检测师'
): InspectionReport {
  const reportId = generateReportId()

  // 创建基础报告对象
  const partialReport: Partial<InspectionReport> = {
    id: reportId,
    plateNumber,
    modelSeries,
    inspector,
    ...inspectionData,
  }

  // 生成检测结论
  const conclusion = generateConclusion(partialReport)

  // 汇总异常项
  const abnormalItems = summarizeAbnormalItems(partialReport)

  return {
    ...partialReport,
    id: reportId,
    plateNumber,
    modelSeries,
    inspector,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    overallStatus: conclusion.overallStatus,
    abnormalCount: abnormalItems.length,
    abnormalItems,
    summary: conclusion.summary,
    recommendations: conclusion.recommendations,
    documents: partialReport.documents || {
      vin: '',
      plateNumber: '',
      ownerType: '',
      useType: '',
      engineNumber: '',
      registrationDate: '',
      seatCount: '',
    },
    vehicleInfo: partialReport.vehicleInfo || {
      modelSeries,
      displacement: '',
      exteriorColor: '',
    },
    bodyPhotos: partialReport.bodyPhotos || {},
    mechanicalCheck: partialReport.mechanicalCheck || { module: '', moduleName: '', items: [] },
    frontSection: partialReport.frontSection || { module: '', moduleName: '', items: [] },
    engineCompartment: partialReport.engineCompartment || { module: '', moduleName: '', items: [] },
    rightFrontBody: partialReport.rightFrontBody || { module: '', moduleName: '', items: [] },
    rightFrontInterior: partialReport.rightFrontInterior || { module: '', moduleName: '', items: [] },
    rightRearBody: partialReport.rightRearBody || { module: '', moduleName: '', items: [] },
    rightRearInterior: partialReport.rightRearInterior || { module: '', moduleName: '', items: [] },
    rearSection: partialReport.rearSection || { module: '', moduleName: '', items: [] },
    trunkInterior: partialReport.trunkInterior || { module: '', moduleName: '', items: [] },
    leftRearBody: partialReport.leftRearBody || { module: '', moduleName: '', items: [] },
    leftRearInterior: partialReport.leftRearInterior || { module: '', moduleName: '', items: [] },
    leftFrontBody: partialReport.leftFrontBody || { module: '', moduleName: '', items: [] },
    leftFrontInterior: partialReport.leftFrontInterior || { module: '', moduleName: '', items: [] },
    fireWaterCheck: partialReport.fireWaterCheck || { fireCheck: '', waterCheck: '' },
    videos: partialReport.videos || {},
  }
}

// 汇总所有异常项目
export function summarizeAbnormalItems(report: Partial<InspectionReport>): CheckItemResult[] {
  const abnormalItems: CheckItemResult[] = []

  // 收集各个检测模块的异常项
  const modules = [
    report.mechanicalCheck,
    report.frontSection,
    report.engineCompartment,
    report.rightFrontBody,
    report.rightFrontInterior,
    report.rightRearBody,
    report.rightRearInterior,
    report.rearSection,
    report.trunkInterior,
    report.leftRearBody,
    report.leftRearInterior,
    report.leftFrontBody,
    report.leftFrontInterior,
  ]

  modules.forEach(module => {
    if (module && module.items) {
      module.items.forEach(item => {
        if (item.value === 'abnormal' || item.value === 'unknown') {
          abnormalItems.push(item)
        }
      })
    }
  })

  // 检查火烧和涉水
  if (report.fireWaterCheck) {
    if (report.fireWaterCheck.fireCheck === 'yes' || report.fireWaterCheck.fireCheck === 'suspected') {
      abnormalItems.push({
        id: 'fire',
        label: '火烧检查',
        value: report.fireWaterCheck.fireCheck,
        note: report.fireWaterCheck.fireDescription,
      })
    }
    if (report.fireWaterCheck.waterCheck === 'yes' || report.fireWaterCheck.waterCheck === 'suspected') {
      abnormalItems.push({
        id: 'water',
        label: '涉水检查',
        value: report.fireWaterCheck.waterCheck,
        note: report.fireWaterCheck.waterDescription,
      })
    }
  }

  return abnormalItems
}

// 生成检测结论
export function generateConclusion(report: Partial<InspectionReport>) {
  const abnormalItems = summarizeAbnormalItems(report)
  const totalItems = countTotalItems(report)
  const abnormalCount = abnormalItems.length
  const abnormalRate = totalItems > 0 ? abnormalCount / totalItems : 0

  // 判断总体状态
  let overallStatus: 'excellent' | 'good' | 'fair' | 'poor'
  if (abnormalCount === 0) {
    overallStatus = 'excellent'
  } else if (abnormalRate < 0.1) {
    overallStatus = 'good'
  } else if (abnormalRate < 0.25) {
    overallStatus = 'fair'
  } else {
    overallStatus = 'poor'
  }

  // 生成总结
  const summary = generateSummary(overallStatus, abnormalCount, totalItems)

  // 生成建议
  const recommendations = generateRecommendations(abnormalItems, report)

  return {
    overallStatus,
    summary,
    recommendations,
  }
}

// 统计总检测项数量
function countTotalItems(report: Partial<InspectionReport>): number {
  let total = 0

  const modules = [
    report.mechanicalCheck,
    report.frontSection,
    report.engineCompartment,
    report.rightFrontBody,
    report.rightFrontInterior,
    report.rightRearBody,
    report.rightRearInterior,
    report.rearSection,
    report.trunkInterior,
    report.leftRearBody,
    report.leftRearInterior,
    report.leftFrontBody,
    report.leftFrontInterior,
  ]

  modules.forEach(module => {
    if (module && module.items) {
      total += module.items.length
    }
  })

  // 火烧和涉水也算作检测项
  if (report.fireWaterCheck) {
    total += 2
  }

  return total
}

// 生成总结文本
function generateSummary(
  status: 'excellent' | 'good' | 'fair' | 'poor',
  abnormalCount: number,
  totalItems: number
): string {
  switch (status) {
    case 'excellent':
      return '车辆整体状况优秀，所有检测项目均正常，无明显异常。车辆保养良好，符合二手车交易标准。'
    case 'good':
      return `车辆整体状况良好，共发现${abnormalCount}处轻微异常（占总检测项的${((abnormalCount / totalItems) * 100).toFixed(1)}%）。主要问题不影响车辆正常使用，建议购买前确认维修情况。`
    case 'fair':
      return `车辆整体状况一般，共发现${abnormalCount}处异常（占总检测项的${((abnormalCount / totalItems) * 100).toFixed(1)}%）。存在部分需要关注的问题，建议详细评估后再做决定。`
    case 'poor':
      return `车辆整体状况较差，共发现${abnormalCount}处异常（占总检测项的${((abnormalCount / totalItems) * 100).toFixed(1)}%）。存在较多问题，建议慎重考虑或要求大幅降价。`
    default:
      return '检测结果异常，请联系专业人员进行二次检测。'
  }
}

// 生成建议
function generateRecommendations(abnormalItems: CheckItemResult[], report: Partial<InspectionReport>): string[] {
  const recommendations: string[] = []

  // 基于异常项生成建议
  if (abnormalItems.length === 0) {
    recommendations.push('车辆状况良好，建议正常购买')
  } else {
    recommendations.push(`发现${abnormalItems.length}处异常，建议重点关注以下问题：`)

    // 分类建议
    const structureIssues = abnormalItems.filter(item =>
      item.label.includes('梁') ||
      item.label.includes('柱') ||
      item.label.includes('纵梁') ||
      item.label.includes('防火墙') ||
      item.label.includes('后围板')
    )

    const mechanicalIssues = abnormalItems.filter(item =>
      item.label.includes('发动机') ||
      item.label.includes('变速箱') ||
      item.label.includes('减震器') ||
      item.label.includes('刹车') ||
      item.label.includes('轮胎')
    )

    const bodyIssues = abnormalItems.filter(item =>
      item.label.includes('翼子板') ||
      item.label.includes('车门') ||
      item.label.includes('保险杠') ||
      item.label.includes('玻璃')
    )

    if (structureIssues.length > 0) {
      recommendations.push(`结构问题：发现${structureIssues.length}处结构性异常，建议仔细检查是否为事故车`)
    }

    if (mechanicalIssues.length > 0) {
      recommendations.push(`机械问题：发现${mechanicalIssues.length}处机械异常，建议进行专业检修`)
    }

    if (bodyIssues.length > 0) {
      recommendations.push(`外观问题：发现${bodyIssues.length}处外观异常，注意维修痕迹`)
    }

    // 火烧涉水建议
    const fireItem = abnormalItems.find(item => item.id === 'fire')
    if (fireItem) {
      recommendations.push('⚠️ 警告：发现火烧痕迹，存在安全隐患，强烈建议放弃购买')
    }

    const waterItem = abnormalItems.find(item => item.id === 'water')
    if (waterItem) {
      recommendations.push('⚠️ 警告：发现涉水痕迹，电器系统可能存在隐患，建议慎重考虑')
    }
  }

  // 通用建议
  recommendations.push('建议购买前进行路试，检查车辆实际行驶状态')
  recommendations.push('建议到正规维修店进行二次检测')
  recommendations.push('注意车辆保养记录和维修历史')

  return recommendations
}

