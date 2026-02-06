import type { WorkOrder, InspectionReport, InspectionHistory, InspectionTemplate } from '@/types/inspection'

const STORAGE_KEYS = {
  WORK_ORDERS: 'car_inspection_work_orders',
  INSPECTION_REPORTS: 'car_inspection_reports',
  INSPECTION_HISTORY: 'car_inspection_history',
  CURRENT_INSPECTION: 'car_inspection_current',
  TEMPLATES: 'car_inspection_templates',
}

// 模板管理
export const templateStorage = {
  // 获取所有模板
  getAll(): InspectionTemplate[] {
    if (typeof window === 'undefined') return []
    const data = localStorage.getItem(STORAGE_KEYS.TEMPLATES)
    return data ? JSON.parse(data) : []
  },

  // 保存模板列表
  saveAll(templates: InspectionTemplate[]) {
    if (typeof window === 'undefined') return
    localStorage.setItem(STORAGE_KEYS.TEMPLATES, JSON.stringify(templates))
  },

  // 获取默认模板
  getDefault(): InspectionTemplate | undefined {
    const templates = this.getAll()
    return templates.find(t => t.isDefault) || templates[0]
  },

  // 保存模板
  save(template: InspectionTemplate) {
    const templates = this.getAll()
    const index = templates.findIndex(t => t.id === template.id)
    if (index >= 0) {
      templates[index] = template
    } else {
      templates.push(template)
    }
    this.saveAll(templates)
  },
}

// 工单管理
export const workOrderStorage = {
  // 获取所有工单
  getAll(): WorkOrder[] {
    if (typeof window === 'undefined') return []
    const data = localStorage.getItem(STORAGE_KEYS.WORK_ORDERS)
    return data ? JSON.parse(data) : []
  },

  // 保存工单列表
  saveAll(orders: WorkOrder[]) {
    if (typeof window === 'undefined') return
    localStorage.setItem(STORAGE_KEYS.WORK_ORDERS, JSON.stringify(orders))
  },

  // 获取单个工单
  getById(id: string): WorkOrder | undefined {
    const orders = this.getAll()
    return orders.find(o => o.id === id)
  },

  // 创建工单
  create(order: Omit<WorkOrder, 'id' | 'createdAt' | 'updatedAt'>): WorkOrder {
    const orders = this.getAll()
    const newOrder: WorkOrder = {
      ...order,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    orders.push(newOrder)
    this.saveAll(orders)
    return newOrder
  },

  // 更新工单
  update(id: string, updates: Partial<WorkOrder>): WorkOrder | null {
    const orders = this.getAll()
    const index = orders.findIndex(o => o.id === id)
    if (index === -1) return null

    orders[index] = {
      ...orders[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    }
    this.saveAll(orders)
    return orders[index]
  },

  // 删除工单
  delete(id: string): boolean {
    const orders = this.getAll()
    const filtered = orders.filter(o => o.id !== id)
    if (filtered.length === orders.length) return false
    this.saveAll(filtered)
    return true
  },

  // 更新工单状态
  updateStatus(id: string, status: WorkOrder['status']): WorkOrder | null {
    return this.update(id, { status })
  },

  // 分配工单
  assign(id: string, assignedTo: string): WorkOrder | null {
    return this.update(id, { assignedTo })
  },
}

// 检测报告管理
export const reportStorage = {
  // 获取所有报告
  getAll(): InspectionReport[] {
    if (typeof window === 'undefined') return []
    const data = localStorage.getItem(STORAGE_KEYS.INSPECTION_REPORTS)
    return data ? JSON.parse(data) : []
  },

  // 保存报告列表
  saveAll(reports: InspectionReport[]) {
    if (typeof window === 'undefined') return
    localStorage.setItem(STORAGE_KEYS.INSPECTION_REPORTS, JSON.stringify(reports))
  },

  // 获取单个报告
  getById(id: string): InspectionReport | undefined {
    const reports = this.getAll()
    return reports.find(r => r.id === id || r.workOrderId === id)
  },

  // 保存报告
  save(report: InspectionReport): void {
    const reports = this.getAll()
    const index = reports.findIndex(r => r.workOrderId === report.workOrderId)
    if (index >= 0) {
      reports[index] = report
    } else {
      reports.push(report)
    }
    this.saveAll(reports)
  },

  // 删除报告
  delete(workOrderId: string): boolean {
    const reports = this.getAll()
    const filtered = reports.filter(r => r.workOrderId !== workOrderId)
    if (filtered.length === reports.length) return false
    this.saveAll(filtered)
    return true
  },
}

// 检测历史管理
export const historyStorage = {
  // 获取所有历史记录
  getAll(): InspectionHistory[] {
    if (typeof window === 'undefined') return []
    const data = localStorage.getItem(STORAGE_KEYS.INSPECTION_HISTORY)
    return data ? JSON.parse(data) : []
  },

  // 保存历史记录列表
  saveAll(history: InspectionHistory[]) {
    if (typeof window === 'undefined') return
    localStorage.setItem(STORAGE_KEYS.INSPECTION_HISTORY, JSON.stringify(history))
  },

  // 添加历史记录
  add(record: InspectionHistory): void {
    const history = this.getAll()
    history.unshift(record) // 最新的在前
    // 只保留最近100条
    if (history.length > 100) {
      history.pop()
    }
    this.saveAll(history)
  },

  // 根据工单ID查询
  getByWorkOrderId(workOrderId: string): InspectionHistory | undefined {
    const history = this.getAll()
    return history.find(h => h.workOrderId === workOrderId)
  },

  // 根据车牌号查询
  getByPlateNumber(plateNumber: string): InspectionHistory[] {
    const history = this.getAll()
    return history.filter(h => h.plateNumber === plateNumber)
  },
}

// 当前检测数据（临时保存）
export const currentInspectionStorage = {
  // 保存当前检测数据
  save(data: any): void {
    if (typeof window === 'undefined') return
    localStorage.setItem(STORAGE_KEYS.CURRENT_INSPECTION, JSON.stringify(data))
  },

  // 获取当前检测数据
  get(): any | null {
    if (typeof window === 'undefined') return null
    const data = localStorage.getItem(STORAGE_KEYS.CURRENT_INSPECTION)
    return data ? JSON.parse(data) : null
  },

  // 清除当前检测数据
  clear(): void {
    if (typeof window === 'undefined') return
    localStorage.removeItem(STORAGE_KEYS.CURRENT_INSPECTION)
  },
}
