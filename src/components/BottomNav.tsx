'use client'

import { Home, ClipboardList, FileText, History, Search, User } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function BottomNav() {
  const pathname = usePathname()

  const navItems = [
    { icon: Home, label: '首页', href: '/' },
    { icon: ClipboardList, label: '工单', href: '/work-orders' },
    { icon: Search, label: '检测', href: '/inspection' },
    { icon: FileText, label: '报告', href: '/reports' }, // Fixed duplicate href
    { icon: History, label: '历史', href: '/history' },
    { icon: User, label: '我的', href: '/profile' }, // Added Profile
  ]

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(href)
  }

  if (pathname === '/login') {
    return null
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 pb-safe">
      <div className="flex justify-around items-center h-16 sm:h-20 max-w-4xl mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = isActive(item.href)

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${active
                ? 'text-blue-600'
                : 'text-gray-500 hover:text-gray-700'
                }`}
            >
              <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${active ? 'fill-blue-100' : ''}`} />
              <span className="text-[10px] sm:text-xs mt-1">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
