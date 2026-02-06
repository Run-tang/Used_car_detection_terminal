'use client'

import { useState } from 'react'
import { User, Phone, Building, Settings, LogOut, ChevronRight, Lock } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/hooks/use-auth'
import PageHeader from '@/components/PageHeader'
import BottomNav from '@/components/BottomNav'
import { useToast } from '@/components/ui/use-toast'

export default function ProfilePage() {
    const { user, logout } = useAuth()
    const [showPasswordDialog, setShowPasswordDialog] = useState(false)
    const { toast } = useToast()

    if (!user) return null

    const handlePasswordChange = () => {
        // 模拟修改密码
        setShowPasswordDialog(false)
        toast({
            title: "密码修改成功",
            description: "请使用新密码重新登录",
        })
        // 延迟退出
        setTimeout(() => {
            logout()
        }, 1500)
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-20 sm:pb-24">
            <PageHeader title="个人中心" />

            <div className="max-w-4xl mx-auto px-4 py-4 sm:px-6 sm:py-6 space-y-4">
                {/* 用户信息卡片 */}
                <Card className="p-6">
                    <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16 border-2 border-white shadow-sm">
                            <AvatarImage src={user.avatar} />
                            <AvatarFallback className="bg-blue-100 text-blue-600 text-xl">
                                {user.name.charAt(0)}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                                <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
                                <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full font-medium">
                                    {user.role === 'inspector' ? '高级检测师' : '管理员'}
                                </span>
                            </div>
                            <div className="text-sm text-gray-500 flex items-center gap-2">
                                <Phone className="w-3.5 h-3.5" />
                                {user.phone}
                            </div>
                            <div className="text-sm text-gray-500 flex items-center gap-2 mt-0.5">
                                <Building className="w-3.5 h-3.5" />
                                上海分公司 · 徐汇检测中心
                            </div>
                        </div>
                    </div>
                </Card>

                {/* 功能列表 */}
                <Card className="divide-y divide-gray-100 overflow-hidden">
                    {/* 修改密码 Dialog */}
                    <Dialog open={showPasswordDialog} onOpenChange={setShowPasswordDialog}>
                        <DialogTrigger asChild>
                            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors text-left">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                                        <Lock className="w-4 h-4" />
                                    </div>
                                    <span className="font-medium text-gray-700">修改密码</span>
                                </div>
                                <ChevronRight className="w-5 h-5 text-gray-400" />
                            </button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>修改登录密码</DialogTitle>
                                <DialogDescription>
                                    请输入原密码和新密码以进行修改。
                                </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-2">
                                <div className="space-y-2">
                                    <Label>原密码</Label>
                                    <Input type="password" />
                                </div>
                                <div className="space-y-2">
                                    <Label>新密码</Label>
                                    <Input type="password" />
                                </div>
                                <div className="space-y-2">
                                    <Label>确认新密码</Label>
                                    <Input type="password" />
                                </div>
                            </div>
                            <DialogFooter>
                                <Button variant="outline" onClick={() => setShowPasswordDialog(false)}>取消</Button>
                                <Button onClick={handlePasswordChange}>确认修改</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>

                    <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors text-left">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                                <Settings className="w-4 h-4" />
                            </div>
                            <span className="font-medium text-gray-700">系统设置</span>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                    </button>
                </Card>

                {/* 退出登录 */}
                <Button
                    variant="ghost"
                    className="w-full bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 h-12"
                    onClick={logout}
                >
                    <LogOut className="w-4 h-4 mr-2" />
                    退出登录
                </Button>

            </div>
            <BottomNav />
        </div>
    )
}
