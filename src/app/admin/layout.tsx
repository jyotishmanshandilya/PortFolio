import { logout } from '@/app/actions/auth'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 bg-[#09090b] overflow-auto flex flex-col">
      <header className="shrink-0 border-b border-[#27272a] px-6 h-14 flex items-center justify-between">
        <span className="font-mono text-sm text-[#71717a]">~/admin</span>
        <form action={logout}>
          <button
            type="submit"
            className="text-xs text-[#71717a] hover:text-white border border-[#27272a] hover:border-[#52525b] rounded-md px-3 py-1.5 transition-colors"
          >
            Logout
          </button>
        </form>
      </header>
      <main className="flex-1 flex flex-col">{children}</main>
    </div>
  )
}
