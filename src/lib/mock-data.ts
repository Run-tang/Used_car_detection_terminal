import { workOrderStorage, reportStorage, historyStorage, templateStorage } from '@/lib/storage'
import { generateReport } from '@/lib/report-generator'
import type { WorkOrder, InspectionTemplate } from '@/types/inspection'

// 默认检测模板
export const DEFAULT_TEMPLATE: InspectionTemplate = {
  id: 'default-template',
  name: '标准检测模板',
  description: '包含18个标准检测项的通用模板',
  isDefault: true,
  modules: [
    { id: 'documents', title: '证件手续', required: true },
    { id: 'vehicle-info', title: '车型信息', required: true },
    { id: 'body-photos', title: '车身主图', required: true },
    { id: 'mechanical', title: '机电检查' },
    { id: 'front', title: '车头' },
    { id: 'engine', title: '发动机舱' },
    { id: 'right-front-body', title: '右前车身' },
    { id: 'right-front-interior', title: '右前内饰' },
    { id: 'right-rear-body', title: '右后车身' },
    { id: 'right-rear-interior', title: '右后内饰' },
    { id: 'rear', title: '车尾' },
    { id: 'trunk', title: '后备箱内部' },
    { id: 'left-rear-body', title: '左后车身' },
    { id: 'left-rear-interior', title: '左后内饰' },
    { id: 'left-front-body', title: '左前车身' },
    { id: 'left-front-interior', title: '左前内饰' },
    { id: 'fire-water', title: '火烧涉水检查' },
    { id: 'video', title: '工况视频拍摄' },
  ]
}

// 生成随机车牌号
export function generatePlateNumber(): string {
  const provinces = ['京', '沪', '粤', '浙', '苏', '川', '渝', '湘', '鄂', '闽']
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ'
  const province = provinces[Math.floor(Math.random() * provinces.length)]
  const letter = letters[Math.floor(Math.random() * letters.length)]
  const number = Math.floor(Math.random() * 89999 + 10000).toString()
  return `${province}${letter}${number}`
}

// 生成随机VIN码
export function generateVIN(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789'
  let vin = ''
  for (let i = 0; i < 17; i++) {
    vin += chars[Math.floor(Math.random() * chars.length)]
  }
  return vin
}

// 模拟工单数据
export function createMockWorkOrders(count: number = 10): WorkOrder[] {
  const statuses: Array<'pending' | 'inspecting' | 'completed' | 'reviewing'> =
    ['pending', 'pending', 'inspecting', 'completed', 'completed', 'completed', 'completed', 'reviewing']

  const owners = [
    { name: '张三', phone: '138****1234' },
    { name: '李四', phone: '139****5678' },
    { name: '王五', phone: '150****9012' },
    { name: '赵六', phone: '186****3456' },
    { name: '钱七', phone: '177****7890' },
    { name: '孙八', phone: '135****2468' },
    { name: '周九', phone: '156****1357' },
    { name: '吴十', phone: '188****8642' },
  ]

  const models = [
    '2023款 宝马 525Li 豪华版',
    '2022款 奔驰 E300L 运动版',
    '2021款 奥迪 A6L 45TFSI',
    '2023款 特斯拉 Model 3 长续航',
    '2020款 丰田 凯美瑞 2.5G',
    '2022款 本田 雅阁 260TURBO',
    '2021款 大众 迈腾 380TSI',
    '2023款 理想 L8 Pro',
    '2022款 蔚来 ES6 75kWh',
    '2021款 小鹏 P7 超长续航',
    '2022款 沃尔沃 S60 T5',
    '2023款 领克 03+ 性能版',
    '2020款 雷克萨斯 ES300h',
    '2021款 凯迪拉克 CT5 28T',
    '2022款 保时捷 Macan',
  ]

  const inspectors = ['王师傅', '李师傅', '张师傅', '陈师傅', '刘师傅']

  return Array.from({ length: count }, (_, index) => {
    const plateNumber = generatePlateNumber()
    const modelSeries = models[Math.floor(Math.random() * models.length)]
    const owner = owners[Math.floor(Math.random() * owners.length)]
    const status = statuses[Math.floor(Math.random() * statuses.length)]
    const inspector = status !== 'pending' ? inspectors[Math.floor(Math.random() * inspectors.length)] : undefined

    // Spread dates over 30 days
    const daysAgo = Math.floor(Math.random() * 30)
    const baseTimestamp = Date.now() - daysAgo * 24 * 60 * 60 * 1000 - (count - index) * 1000
    const createdAt = new Date(baseTimestamp).toISOString()
    const updatedAt = new Date(baseTimestamp + Math.random() * 2 * 24 * 60 * 60 * 1000).toISOString()

    const workOrder: WorkOrder = {
      id: `workorder-${baseTimestamp}-${index}`,
      plateNumber,
      vin: generateVIN(),
      modelSeries,
      ownerName: owner.name,
      ownerPhone: owner.phone,
      assignedTo: inspector,
      inspector,
      status,
      createdAt,
      updatedAt,
      completedAt: status === 'completed' ? updatedAt : undefined,
    }

    if (status === 'completed') {
      const report = generateMockReport(workOrder)
      reportStorage.save(report)

      historyStorage.add({
        reportId: report.id,
        workOrderId: workOrder.id,
        plateNumber: workOrder.plateNumber,
        modelSeries: workOrder.modelSeries,
        inspector: report.inspector || '',
        overallStatus: report.overallStatus || 'good',
        abnormalCount: report.abnormalItems.length,
        inspectedAt: report.createdAt || '',
      })
    }

    return workOrder
  })
}

// 生成模拟检测数据
function generateMockInspectionData() {
  const statuses = ['normal', 'normal', 'normal', 'normal', 'normal', 'abnormal', 'normal', 'unknown']
  const getStatus = () => statuses[Math.floor(Math.random() * statuses.length)]

  return {
    documents: {
      vin: generateVIN(),
      plateNumber: generatePlateNumber(),
      ownerType: '个人',
      useType: '非营运',
      engineNumber: 'E12345678',
      registrationDate: '2020-05-15',
      seatCount: '5',
      bodyColor: '黑色',
      fuelType: '汽油',
      manufactureDate: '2020-03-01',
      isFirstOwner: '是',
      hasOriginalInvoice: '是',
      compulsoryInsurance: '已购买',
    },
    vehicleInfo: {
      modelSeries: '2022款 宝马 525Li',
      displacement: '2.0T',
      exteriorColor: '黑色',
      interiorColor: '黑色',
      keyCount: '2',
      emissionStandard: '国VI',
    },
    bodyPhotos: {},
    mechanicalCheck: {
      module: 'mechanical',
      moduleName: '机电检查',
      items: [
        { id: 'engine-start', label: '发动机启动', value: getStatus(), note: '' },
        { id: 'engine-idle', label: '发动机怠速', value: getStatus(), note: '' },
        { id: 'engine-acceleration', label: '发动机加速', value: getStatus(), note: '' },
        { id: 'transmission-shift', label: '变速箱换挡', value: getStatus(), note: '' },
        { id: 'transmission-noise', label: '变速箱异响', value: getStatus(), note: '' },
        { id: 'brake-performance', label: '制动性能', value: getStatus(), note: '' },
        { id: 'brake-noise', label: '制动异响', value: getStatus(), note: '' },
        { id: 'suspension-noise', label: '悬挂异响', value: getStatus(), note: '' },
        { id: 'tire-wear', label: '轮胎磨损', value: getStatus(), note: '' },
        { id: 'battery-condition', label: '电瓶状况', value: getStatus(), note: '' },
      ],
    },
    frontSection: {
      module: 'front',
      moduleName: '车头',
      items: [
        { id: 'bumper-front', label: '前保险杠', value: getStatus(), note: '' },
        { id: 'headlight-left', label: '左前大灯', value: getStatus(), note: '' },
        { id: 'headlight-right', label: '右前大灯', value: getStatus(), note: '' },
        { id: 'grille', label: '前格栅', value: getStatus(), note: '' },
        { id: 'hood', label: '引擎盖', value: getStatus(), note: '' },
      ],
    },
    engineCompartment: {
      module: 'engine',
      moduleName: '发动机舱',
      items: [
        { id: 'engine-mount', label: '发动机机脚', value: getStatus(), note: '' },
        { id: 'radiator', label: '散热器', value: getStatus(), note: '' },
        { id: 'fan', label: '风扇', value: getStatus(), note: '' },
        { id: 'battery', label: '电瓶', value: getStatus(), note: '' },
        { id: 'oil-leak', label: '油液渗漏', value: getStatus(), note: '' },
        { id: 'corrosion', label: '腐蚀情况', value: getStatus(), note: '' },
      ],
    },
    rightFrontBody: {
      module: 'right-front-body',
      moduleName: '右前车身',
      items: [
        { id: 'fender-right-front', label: '右前翼子板', value: getStatus(), note: '' },
        { id: 'door-right-front', label: '右前车门', value: getStatus(), note: '' },
        { id: 'mirror-right-front', label: '右后视镜', value: getStatus(), note: '' },
      ],
    },
    rightFrontInterior: {
      module: 'right-front-interior',
      moduleName: '右前内饰',
      items: [
        { id: 'seat-right-front', label: '右前座椅', value: getStatus(), note: '' },
        { id: 'seatbelt-right-front', label: '右前安全带', value: getStatus(), note: '' },
        { id: 'window-right-front', label: '右前车窗', value: getStatus(), note: '' },
      ],
    },
    rightRearBody: {
      module: 'right-rear-body',
      moduleName: '右后车身',
      items: [
        { id: 'door-right-rear', label: '右后车门', value: getStatus(), note: '' },
        { id: 'fender-right-rear', label: '右后翼子板', value: getStatus(), note: '' },
        { id: 'wheel-right-rear', label: '右后轮毂', value: getStatus(), note: '' },
      ],
    },
    rightRearInterior: {
      module: 'right-rear-interior',
      moduleName: '右后内饰',
      items: [
        { id: 'seat-right-rear', label: '右后座椅', value: getStatus(), note: '' },
        { id: 'seatbelt-right-rear', label: '右后安全带', value: getStatus(), note: '' },
      ],
    },
    rearSection: {
      module: 'rear',
      moduleName: '车尾',
      items: [
        { id: 'bumper-rear', label: '后保险杠', value: getStatus(), note: '' },
        { id: 'taillight-left', label: '左后尾灯', value: getStatus(), note: '' },
        { id: 'taillight-right', label: '右后尾灯', value: getStatus(), note: '' },
        { id: 'trunk', label: '后备箱盖', value: getStatus(), note: '' },
      ],
    },
    trunkInterior: {
      module: 'trunk',
      moduleName: '后备箱内部',
      items: [
        { id: 'trunk-lining', label: '后备箱衬板', value: getStatus(), note: '' },
        { id: 'spare-tire', label: '备胎', value: getStatus(), note: '' },
        { id: 'trunk-carpet', label: '后备箱地毯', value: getStatus(), note: '' },
      ],
    },
    leftRearBody: {
      module: 'left-rear-body',
      moduleName: '左后车身',
      items: [
        { id: 'door-left-rear', label: '左后车门', value: getStatus(), note: '' },
        { id: 'fender-left-rear', label: '左后翼子板', value: getStatus(), note: '' },
        { id: 'wheel-left-rear', label: '左后轮毂', value: getStatus(), note: '' },
      ],
    },
    leftRearInterior: {
      module: 'left-rear-interior',
      moduleName: '左后内饰',
      items: [
        { id: 'seat-left-rear', label: '左后座椅', value: getStatus(), note: '' },
        { id: 'seatbelt-left-rear', label: '左后安全带', value: getStatus(), note: '' },
      ],
    },
    leftFrontBody: {
      module: 'left-front-body',
      moduleName: '左前车身',
      items: [
        { id: 'fender-left-front', label: '左前翼子板', value: getStatus(), note: '' },
        { id: 'door-left-front', label: '左前车门', value: getStatus(), note: '' },
        { id: 'mirror-left-front', label: '左后视镜', value: getStatus(), note: '' },
      ],
    },
    leftFrontInterior: {
      module: 'left-front-interior',
      moduleName: '左前内饰',
      items: [
        { id: 'seat-left-front', label: '左前座椅', value: getStatus(), note: '' },
        { id: 'seatbelt-left-front', label: '左前安全带', value: getStatus(), note: '' },
        { id: 'window-left-front', label: '左前车窗', value: getStatus(), note: '' },
      ],
    },
    fireWaterCheck: {
      fireCheck: Math.random() > 0.9 ? 'suspected' : 'no',
      fireDescription: '',
      waterCheck: Math.random() > 0.95 ? 'suspected' : 'no',
      waterDescription: '',
    },
    videos: {},
  }
}

// 生成模拟报告
function generateMockReport(workOrder: WorkOrder) {
  const inspectionData = generateMockInspectionData()

  const report = generateReport(
    workOrder.plateNumber,
    workOrder.modelSeries,
    inspectionData,
    workOrder.inspector || '检测师'
  )

  return {
    ...report,
    workOrderId: workOrder.id,
    workOrder,
  }
}

// 初始化模拟数据
export function initializeMockData() {
  // Check and save Mock Templates
  const existingTemplates = templateStorage.getAll()
  if (existingTemplates.length === 0) {
    console.log('初始化默认模板...')
    templateStorage.save(DEFAULT_TEMPLATE)
  }

  // 检查是否已经有数据
  const existingWorkOrders = workOrderStorage.getAll()

  if (existingWorkOrders.length === 0) {
    console.log('初始化模拟数据...')

    // 生成10个模拟工单
    const mockWorkOrders = createMockWorkOrders(10)

    // 保存工单
    const savedWorkOrders: WorkOrder[] = []
    mockWorkOrders.forEach(workOrder => {
      savedWorkOrders.push(workOrder)
    })
    workOrderStorage.saveAll(savedWorkOrders)

    console.log(`已生成 ${mockWorkOrders.length} 个模拟工单`)

    // 统计数据
    const reports = reportStorage.getAll()
    const history = historyStorage.getAll()

    console.log(`已生成 ${reports.length} 个检测报告`)
    console.log(`已生成 ${history.length} 条历史记录`)
  }
}

// 清除所有模拟数据
export function clearMockData() {
  localStorage.removeItem('car_inspection_work_orders')
  localStorage.removeItem('car_inspection_reports')
  localStorage.removeItem('car_inspection_history')
  localStorage.removeItem('car_inspection_templates')
  console.log('已清除所有数据')
}
