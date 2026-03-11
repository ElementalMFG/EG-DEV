import { EGNavigation } from '@/components/ui/eg-navigation'
import { Footer } from '@/components/ui/footer'

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <EGNavigation />
      <main className="min-h-screen">
        {children}
      </main>
      <Footer />
    </>
  )
}
