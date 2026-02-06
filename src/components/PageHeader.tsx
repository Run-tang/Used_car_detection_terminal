'use client'

import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'

interface PageHeaderProps {
  title: string
  showBack?: boolean
  backTo?: string
  rightContent?: React.ReactNode
}

export default function PageHeader({
  title,
  showBack = true,
  backTo,
  rightContent,
}: PageHeaderProps) {
  const router = useRouter()

  const handleBack = () => {
    if (backTo) {
      router.push(backTo)
    } else {
      router.back()
    }
  }

  return (
    <div className="sticky top-0 z-40 bg-white border-b">
      <div className="flex items-center justify-between px-4 py-4 sm:px-6 sm:py-5">
        <div className="flex items-center gap-3">
          {showBack && (
            <Button
              variant="ghost"
              size="icon"
              onClick={handleBack}
              className="h-8 w-8 sm:h-9 sm:w-9"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
          )}
          <h1 className="text-base sm:text-lg font-bold text-gray-900">{title}</h1>
        </div>
        {rightContent && (
          <div className="flex items-center">{rightContent}</div>
        )}
      </div>
    </div>
  )
}
