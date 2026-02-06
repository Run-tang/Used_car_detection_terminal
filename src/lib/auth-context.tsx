'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'

// 定义用户类型
export interface User {
    id: string
    name: string
    phone: string
    role: 'inspector' | 'admin'
    avatar?: string
}

interface AuthContextType {
    user: User | null
    isAuthenticated: boolean
    isLoading: boolean
    login: (phone: string, token: string, type?: 'sms' | 'password') => Promise<boolean>
    logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// 模拟用户数据
const MOCK_USER: User = {
    id: 'inspector-001',
    name: '王金牌',
    phone: '13800138000',
    role: 'inspector',
    avatar: 'https://github.com/shadcn.png',
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const router = useRouter()
    const pathname = usePathname()

    // 初始化：从 localStorage 恢复会话
    useEffect(() => {
        const initAuth = () => {
            try {
                const storedUser = localStorage.getItem('auth_user')
                if (storedUser) {
                    setUser(JSON.parse(storedUser))
                }
            } catch (error) {
                console.error('Auth initialization failed', error)
            } finally {
                setIsLoading(false)
            }
        }

        initAuth()
    }, [])

    // 路由保护逻辑
    useEffect(() => {
        if (isLoading) return

        const publicPaths = ['/login']
        const isPublicPath = publicPaths.includes(pathname)

        if (!user && !isPublicPath) {
            router.push('/login')
        } else if (user && isPublicPath) {
            router.push('/work-orders')
        }
    }, [user, isLoading, pathname, router])

    const login = async (phone: string, token: string, type: 'sms' | 'password' = 'sms'): Promise<boolean> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                let success = false

                if (type === 'sms') {
                    // 模拟验证：手机号不为空且验证码不为空
                    if (phone && token) success = true
                } else {
                    // 模拟密码验证：密码为 123456
                    if (phone && token === '123456') success = true
                }

                if (success) {
                    const userWithPhone = { ...MOCK_USER, phone }
                    setUser(userWithPhone)
                    localStorage.setItem('auth_user', JSON.stringify(userWithPhone))
                    resolve(true)
                } else {
                    resolve(false)
                }
            }, 1000) // 模拟网络延迟
        })
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem('auth_user')
        router.push('/login')
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: !!user,
                isLoading,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}
