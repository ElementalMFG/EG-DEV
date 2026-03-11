import { EGNavigation } from '@/components/ui/eg-navigation'
import { Footer } from '@/components/ui/footer'

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-black flex flex-col">
      <EGNavigation />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}
