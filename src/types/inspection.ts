// 工单状态
export type WorkOrderStatus = 'pending' | 'inspecting' | 'completed' | 'reviewing'

// 工单信息
export interface WorkOrder {
  id: string
  plateNumber: string
  vin: string
  modelSeries: string
  ownerName?: string
  ownerPhone?: string
  assignedTo?: string // 检测师
  inspector?: string // 检测师
  status: WorkOrderStatus
  createdAt: string
  updatedAt: string
  completedAt?: string
  inspectionData?: any // 检测数据
}

// 检测数据（所有检测模块的集合）
export interface InspectionData {
  documents?: any
  vehicleInfo?: any
  bodyPhotos?: any
  mechanicalCheck?: any
  frontSection?: any
  engineCompartment?: any
  rightFrontBody?: any
  rightFrontInterior?: any
  rightRearBody?: any
  rightRearInterior?: any
  rearSection?: any
  trunkInterior?: any
  leftRearBody?: any
  leftRearInterior?: any
  leftFrontBody?: any
  leftFrontInterior?: any
  fireWaterCheck?: any
  videos?: any
}

// 检测项结果
export interface CheckItemResult {
  id: string
  label: string
  value: string // 'normal' | 'abnormal' | 'repaired' | 'unknown' | ...
  note?: string
}

// 检测模块结果
export interface InspectionModuleResult {
  module: string
  moduleName: string
  items: CheckItemResult[]
  images?: { [key: string]: string }
  videos?: { [key: string]: string }
}

// 检测报告
export interface InspectionReport {
  id: string
  workOrderId?: string
  workOrder?: WorkOrder
  plateNumber: string
  modelSeries: string
  documents: {
    // 证件手续
    drivingLicenseFront?: string
    drivingLicenseBack?: string
    vin: string
    plateNumber: string
    ownerType: string
    useType: string
    engineNumber: string
    registrationDate: string
    seatCount: string
    inspectionDate?: string
    vehicleLocation?: string
    registrationCert1?: string
    registrationCert2?: string
    registrationCert3?: string
    registrationCert4?: string
    bodyColor?: string
    fuelType?: string
    manufactureDate?: string
    isFirstOwner?: string
    hasOriginalInvoice?: string
    compulsoryInsurance?: string
    compulsoryInsuranceFile?: string
    compulsoryInsuranceExpiry?: string
    sameAsOwner?: string
    insuranceType?: string
    commercialInsurance?: string
    commercialInsuranceFile?: string
    vehicleVesselTax?: string
    vehicleVesselTaxFile?: string
    otherDocuments?: string
  }
  vehicleInfo: {
    modelSeries: string
    displacement: string
    exteriorColor: string
    interiorColor?: string
    keyCount?: string
    emissionStandard?: string
  }
  bodyPhotos: {
    [key: string]: string // 14张主图
  }
  mechanicalCheck: InspectionModuleResult
  frontSection: InspectionModuleResult
  engineCompartment: InspectionModuleResult
  rightFrontBody: InspectionModuleResult
  rightFrontInterior: InspectionModuleResult
  rightRearBody: InspectionModuleResult
  rightRearInterior: InspectionModuleResult
  rearSection: InspectionModuleResult
  trunkInterior: InspectionModuleResult
  leftRearBody: InspectionModuleResult
  leftRearInterior: InspectionModuleResult
  leftFrontBody: InspectionModuleResult
  leftFrontInterior: InspectionModuleResult
  fireWaterCheck: {
    fireCheck: string
    fireDescription?: string
    waterCheck: string
    waterDescription?: string
  }
  videos: {
    exteriorVideo?: string
    exhaustVideo?: string
    engineVideo?: string
  }
  abnormalItems: CheckItemResult[]
  conclusion?: {
    overallStatus: 'excellent' | 'good' | 'fair' | 'poor'
    summary: string
    recommendations: string[]
  }
  overallStatus?: 'excellent' | 'good' | 'fair' | 'poor'
  abnormalCount?: number
  summary?: string
  recommendations?: string[]
  inspector?: string
  inspectedAt?: string
  createdAt?: string
  updatedAt?: string
}

// 检测历史记录
export interface InspectionHistory {
  reportId: string
  workOrderId: string
  plateNumber: string
  modelSeries: string
  overallStatus: string
  abnormalCount: number
  inspectedAt: string
  inspector?: string
}

// 检测模块配置
export interface InspectionModuleConfig {
  id: string
  title: string
  description?: string
  required?: boolean
}

// 检测模板
export interface InspectionTemplate {
  id: string
  name: string
  description: string
  modules: InspectionModuleConfig[]
  isDefault?: boolean
}
