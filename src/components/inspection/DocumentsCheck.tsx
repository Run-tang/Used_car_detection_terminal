'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import ImageUpload from './ImageUpload'

interface DocumentsCheckProps {
  onComplete: () => void
}

// 按钮选择组组件
function ButtonGroup({
  label,
  value,
  onChange,
  options,
  required = false,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
  required?: boolean
}) {
  return (
    <div>
      <Label className="text-xs sm:text-sm">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      <div className="grid grid-cols-2 gap-2 mt-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg border-2 text-xs sm:text-sm font-medium transition-all ${
              value === option.value
                ? 'bg-blue-600 border-blue-600 text-white'
                : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function DocumentsCheck({ onComplete }: DocumentsCheckProps) {
  const [formData, setFormData] = useState({
    // 证件手续
    drivingLicenseFront: '',
    drivingLicenseBack: '',
    vin: '',
    plateNumber: '',
    ownerType: '',
    useType: '',
    engineNumber: '',
    registrationDate: '',
    seatCount: '',
    inspectionDate: '',
    vehicleLocation: '',
    registrationCert1: '',
    registrationCert2: '',
    registrationCert3: '',
    registrationCert4: '',
    bodyColor: '',
    fuelType: '',
    manufactureDate: '',
    isFirstOwner: '',
    hasOriginalInvoice: '',
    compulsoryInsurance: '',
    compulsoryInsuranceFile: '',
    compulsoryInsuranceExpiry: '',
    sameAsOwner: '',
    insuranceType: '',
    commercialInsurance: '',
    commercialInsuranceFile: '',
    vehicleVesselTax: '',
    vehicleVesselTaxFile: '',
    otherDocuments: '',
  })

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // 检查是否所有必填项都已填写
    const isComplete = checkCompleteness()
    if (isComplete) {
      onComplete()
    }
  }

  const checkCompleteness = () => {
    const requiredFields = [
      'drivingLicenseFront',
      'drivingLicenseBack',
      'vin',
      'plateNumber',
      'ownerType',
      'useType',
      'engineNumber',
      'registrationDate',
      'seatCount',
    ]
    return requiredFields.every(field => formData[field as keyof typeof formData])
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* 行驶证 */}
      <Card className="p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 flex items-center gap-2">
          <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] sm:text-sm">1</span>
          行驶证
        </h3>
        <div className="space-y-3 sm:space-y-4">
          <ImageUpload
            label="行驶证正面"
            value={formData.drivingLicenseFront}
            onChange={(url) => handleChange('drivingLicenseFront', url)}
            required
            description="请上传清晰的行驶证正面照片"
          />
          <ImageUpload
            label="行驶证背面"
            value={formData.drivingLicenseBack}
            onChange={(url) => handleChange('drivingLicenseBack', url)}
            required
            description="请上传清晰的行驶证背面照片"
          />
        </div>
      </Card>

      {/* 车辆基本信息 */}
      <Card className="p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 flex items-center gap-2">
          <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] sm:text-sm">2</span>
          车辆基本信息
        </h3>
        <div className="space-y-3 sm:space-y-4">
          <div>
            <Label htmlFor="vin">VIN码 *</Label>
            <Input
              id="vin"
              value={formData.vin}
              onChange={(e) => handleChange('vin', e.target.value)}
              placeholder="请输入17位VIN码"
              maxLength={17}
            />
          </div>

          <div>
            <Label htmlFor="plateNumber">车牌号 *</Label>
            <Input
              id="plateNumber"
              value={formData.plateNumber}
              onChange={(e) => handleChange('plateNumber', e.target.value)}
              placeholder="请输入车牌号"
            />
          </div>

          <ButtonGroup
            label="所有人类型"
            value={formData.ownerType}
            onChange={(value) => handleChange('ownerType', value)}
            options={[
              { value: 'private', label: '私户' },
              { value: 'public', label: '公户' },
            ]}
            required
          />

          <ButtonGroup
            label="使用性质"
            value={formData.useType}
            onChange={(value) => handleChange('useType', value)}
            options={[
              { value: 'non-operational', label: '非营运' },
              { value: 'operational', label: '营运' },
              { value: 'operational-to-non', label: '营转非' },
              { value: 'lease-operational', label: '租赁营运' },
              { value: 'lease-non-operational', label: '租赁非营运' },
              { value: 'freight', label: '货运' },
              { value: 'taxi-to-non', label: '出租转非' },
              { value: 'ride-hailing-operational', label: '预约出租客运' },
              { value: 'ride-hailing-to-non', label: '预约出租转非' },
              { value: 'coach', label: '教练车' },
            ]}
            required
          />

          <div>
            <Label htmlFor="engineNumber">发动机号 *</Label>
            <Input
              id="engineNumber"
              value={formData.engineNumber}
              onChange={(e) => handleChange('engineNumber', e.target.value)}
              placeholder="请输入发动机号"
            />
          </div>

          <div>
            <Label htmlFor="registrationDate">注册日期 *</Label>
            <Input
              id="registrationDate"
              type="date"
              value={formData.registrationDate}
              onChange={(e) => handleChange('registrationDate', e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="seatCount">座位数 *</Label>
            <Input
              id="seatCount"
              value={formData.seatCount}
              onChange={(e) => handleChange('seatCount', e.target.value)}
              placeholder="请输入座位数"
              type="number"
            />
          </div>

          <div>
            <Label htmlFor="inspectionDate">年检到期日</Label>
            <Input
              id="inspectionDate"
              type="date"
              value={formData.inspectionDate}
              onChange={(e) => handleChange('inspectionDate', e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="vehicleLocation">车辆库存地</Label>
            <Input
              id="vehicleLocation"
              value={formData.vehicleLocation}
              onChange={(e) => handleChange('vehicleLocation', e.target.value)}
              placeholder="请输入车辆库存地"
            />
          </div>

          <div>
            <Label htmlFor="bodyColor">证件车身颜色</Label>
            <Input
              id="bodyColor"
              value={formData.bodyColor}
              onChange={(e) => handleChange('bodyColor', e.target.value)}
              placeholder="请输入证件车身颜色"
            />
          </div>

          <ButtonGroup
            label="燃油类型"
            value={formData.fuelType}
            onChange={(value) => handleChange('fuelType', value)}
            options={[
              { value: 'gasoline', label: '汽油' },
              { value: 'diesel', label: '柴油' },
              { value: 'hybrid', label: '油电混合' },
              { value: 'electric', label: '纯电动' },
              { value: 'gas-lpg', label: '油气混合' },
              { value: 'gas-convert', label: '油改气' },
            ]}
          />

          <div>
            <Label htmlFor="manufactureDate">出厂日期</Label>
            <Input
              id="manufactureDate"
              type="date"
              value={formData.manufactureDate}
              onChange={(e) => handleChange('manufactureDate', e.target.value)}
            />
          </div>

          <ButtonGroup
            label="是否一手车"
            value={formData.isFirstOwner}
            onChange={(value) => handleChange('isFirstOwner', value)}
            options={[
              { value: 'yes', label: '是' },
              { value: 'no', label: '否' },
            ]}
          />
        </div>
      </Card>

      {/* 登记证 */}
      <Card className="p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 flex items-center gap-2">
          <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] sm:text-sm">3</span>
          登记证
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <ImageUpload
            label="登记证第一页"
            value={formData.registrationCert1}
            onChange={(url) => handleChange('registrationCert1', url)}
          />
          <ImageUpload
            label="登记证第二页"
            value={formData.registrationCert2}
            onChange={(url) => handleChange('registrationCert2', url)}
          />
          <ImageUpload
            label="登记证第三页"
            value={formData.registrationCert3}
            onChange={(url) => handleChange('registrationCert3', url)}
          />
          <ImageUpload
            label="登记证第四页"
            value={formData.registrationCert4}
            onChange={(url) => handleChange('registrationCert4', url)}
          />
        </div>
      </Card>

      {/* 原始发票 */}
      <Card className="p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 flex items-center gap-2">
          <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] sm:text-sm">4</span>
          原始发票
        </h3>
        <ButtonGroup
          label="是否有原始发票"
          value={formData.hasOriginalInvoice}
          onChange={(value) => handleChange('hasOriginalInvoice', value)}
          options={[
            { value: 'yes', label: '有' },
            { value: 'no', label: '无' },
          ]}
        />
      </Card>

      {/* 交强险 */}
      <Card className="p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 flex items-center gap-2">
          <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] sm:text-sm">5</span>
          交强险
        </h3>
        <div className="space-y-3 sm:space-y-4">
          <ButtonGroup
            label="是否有交强险"
            value={formData.compulsoryInsurance}
            onChange={(value) => handleChange('compulsoryInsurance', value)}
            options={[
              { value: 'yes', label: '有' },
              { value: 'no', label: '无' },
            ]}
          />

          {formData.compulsoryInsurance === 'yes' && (
            <>
              <ImageUpload
                label="交强险保单"
                value={formData.compulsoryInsuranceFile}
                onChange={(url) => handleChange('compulsoryInsuranceFile', url)}
              />
              <div>
                <Label htmlFor="compulsoryInsuranceExpiry">交强险到期日</Label>
                <Input
                  id="compulsoryInsuranceExpiry"
                  type="date"
                  value={formData.compulsoryInsuranceExpiry}
                  onChange={(e) => handleChange('compulsoryInsuranceExpiry', e.target.value)}
                />
              </div>
              <ButtonGroup
                label="同所有人一致"
                value={formData.sameAsOwner}
                onChange={(value) => handleChange('sameAsOwner', value)}
                options={[
                  { value: 'yes', label: '是' },
                  { value: 'no', label: '否' },
                ]}
              />
              <ButtonGroup
                label="保单类型"
                value={formData.insuranceType}
                onChange={(value) => handleChange('insuranceType', value)}
                options={[
                  { value: 'paper', label: '纸质' },
                  { value: 'electronic', label: '电子保单' },
                ]}
              />
            </>
          )}
        </div>
      </Card>

      {/* 商业险 */}
      <Card className="p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 flex items-center gap-2">
          <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] sm:text-sm">6</span>
          商业险
        </h3>
        <div className="space-y-3 sm:space-y-4">
          <ButtonGroup
            label="是否有商业险"
            value={formData.commercialInsurance}
            onChange={(value) => handleChange('commercialInsurance', value)}
            options={[
              { value: 'yes', label: '有' },
              { value: 'no', label: '无' },
            ]}
          />

          {formData.commercialInsurance === 'yes' && (
            <ImageUpload
              label="商业险保单"
              value={formData.commercialInsuranceFile}
              onChange={(url) => handleChange('commercialInsuranceFile', url)}
            />
          )}
        </div>
      </Card>

      {/* 车船税 */}
      <Card className="p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 flex items-center gap-2">
          <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] sm:text-sm">7</span>
          车船税
        </h3>
        <div className="space-y-3 sm:space-y-4">
          <ButtonGroup
            label="是否有车船税凭证"
            value={formData.vehicleVesselTax}
            onChange={(value) => handleChange('vehicleVesselTax', value)}
            options={[
              { value: 'yes', label: '有' },
              { value: 'no', label: '无' },
            ]}
          />

          {formData.vehicleVesselTax === 'yes' && (
            <ImageUpload
              label="车船税凭证"
              value={formData.vehicleVesselTaxFile}
              onChange={(url) => handleChange('vehicleVesselTaxFile', url)}
            />
          )}
        </div>
      </Card>

      {/* 其他证件 */}
      <Card className="p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 flex items-center gap-2">
          <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] sm:text-sm">8</span>
          其他证件
        </h3>
        <ImageUpload
          label="其他证件补充"
          value={formData.otherDocuments}
          onChange={(url) => handleChange('otherDocuments', url)}
          description="如有其他证件，请在此上传"
        />
      </Card>
    </div>
  )
}
