"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { LayoutDashboard, Library, Network, Send, Settings, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth/auth-context"

export default function Sidebar() {
  const { user, logout } = useAuth()
  const router = useRouter()

  const activeLinkClasses = "bg-muted text-primary"
  const inactiveLinkClasses = "text-muted-foreground hover:text-primary"
  const linkBaseClasses = "flex items-center gap-3 rounded-lg px-3 py-2 transition-all"

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <aside className="hidden border-r bg-background md:block w-64">
      <div className="flex h-full max-h-screen flex-col gap-2">
        {/* Header: Logo and App Name */}
        <div className="flex h-14 items-center border-b px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold text-foreground">
            <Send className="h-6 w-6 text-primary" />
            <span>PromptForge</span>
          </Link>
        </div>

        {/* User Info */}
        {user && (
          <div className="px-4 py-2 border-b">
            <p className="text-sm font-medium text-foreground">{user.email}</p>
          </div>
        )}

        {/* Main Navigation */}
        <div className="flex-1 overflow-auto py-2">
          <nav className="grid items-start px-4 text-sm font-medium">
            <Link href="/dashboard" className={`${linkBaseClasses} ${activeLinkClasses}`}>
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </Link>
            <Link href="/builder" className={`${linkBaseClasses} ${inactiveLinkClasses}`}>
              <Library className="h-4 w-4" />
              Prompt Builder
            </Link>
            <Link href="/workflows" className={`${linkBaseClasses} ${inactiveLinkClasses}`}>
              <Network className="h-4 w-4" />
              Workflow Designer
            </Link>
          </nav>
        </div>

        {/* Footer Navigation */}
        <div className="mt-auto p-4 space-y-2">
          <Link href="/settings" className={`${linkBaseClasses} ${inactiveLinkClasses}`}>
            <Settings className="h-4 w-4" />
            Settings
          </Link>
          <Button
            variant="ghost"
            className="w-full justify-start text-muted-foreground hover:text-primary"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4 mr-3" />
            Logout
          </Button>
        </div>
      </div>
    </aside>
  )
}
