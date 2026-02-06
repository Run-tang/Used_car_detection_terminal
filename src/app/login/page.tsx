'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Car, Loader2, ArrowRight, Phone, ShieldCheck, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { useAuth } from '@/hooks/use-auth'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'

export default function LoginPage() {
    const [loginType, setLoginType] = useState<'sms' | 'password'>('sms')
    const [phone, setPhone] = useState('13800138000') // 默认填入
    const [code, setCode] = useState('')
    const [password, setPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const { login } = useAuth()
    const router = useRouter()

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        const token = loginType === 'sms' ? code : password

        try {
            const success = await login(phone, token, loginType)
            if (success) {
                router.push('/work-orders')
            } else {
                const msg = loginType === 'sms'
                    ? '登录失败: 请检查手机号或验证码 (默认验证码: 1234)'
                    : '登录失败: 请检查账号或密码 (默认密码: 123456)'
                alert(msg)
            }
        } catch (error) {
            console.error(error)
            alert('系统错误')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center p-4">
            <div className="w-full max-w-md space-y-8">
                {/* Logo & Header */}
                <div className="text-center space-y-2">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-600 text-white shadow-xl mb-4">
                        <Car className="w-8 h-8" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                        车易检·检测端
                    </h1>
                    <p className="text-sm text-gray-500">
                        专业的二手车检测与评估系统
                    </p>
                </div>

                {/* Login Form */}
                <Card className="p-6 sm:p-8 shadow-lg border-blue-100">
                    <Tabs value={loginType} onValueChange={(v) => setLoginType(v as 'sms' | 'password')} className="w-full">
                        <TabsList className="grid w-full grid-cols-2 mb-6">
                            <TabsTrigger value="sms">验证码登录</TabsTrigger>
                            <TabsTrigger value="password">密码登录</TabsTrigger>
                        </TabsList>

                        <form onSubmit={handleLogin} className="space-y-6">
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 block">
                                        手机号码
                                    </label>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                        <Input
                                            type="tel"
                                            placeholder="请输入手机号"
                                            className="pl-10 h-11 bg-gray-50 border-gray-200 focus:bg-white transition-colors"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            onFocus={(e) => e.target.select()}
                                            required
                                        />
                                    </div>
                                </div>

                                {loginType === 'sms' ? (
                                    <div className="space-y-2 animate-in fade-in zoom-in-95 duration-200">
                                        <label className="text-sm font-medium text-gray-700 block">
                                            验证码
                                        </label>
                                        <div className="flex gap-3">
                                            <div className="relative flex-1">
                                                <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                                <Input
                                                    type="text"
                                                    placeholder="验证码"
                                                    className="pl-10 h-11 bg-gray-50 border-gray-200 focus:bg-white transition-colors"
                                                    value={code}
                                                    onChange={(e) => setCode(e.target.value)}
                                                    required
                                                />
                                            </div>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                className="h-11 px-4 min-w-[100px]"
                                                onClick={() => alert('验证码已发送: 1234')}
                                            >
                                                获取验证码
                                            </Button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-2 animate-in fade-in zoom-in-95 duration-200">
                                        <label className="text-sm font-medium text-gray-700 block">
                                            登录密码
                                        </label>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                            <Input
                                                type="password"
                                                placeholder="请输入密码"
                                                className="pl-10 h-11 bg-gray-50 border-gray-200 focus:bg-white transition-colors"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>

                            <Button
                                type="submit"
                                className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white shadow-md transition-all hover:shadow-lg"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        登录中...
                                    </>
                                ) : (
                                    <>
                                        安全登录
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </>
                                )}
                            </Button>
                        </form>
                    </Tabs>

                    <div className="mt-6 text-center">
                        <p className="text-xs text-gray-400">
                            仅限内部授权检测师登录使用
                        </p>
                    </div>
                </Card>
            </div>
        </div>
    )
}
