import { ReactNode, useEffect, useCallback } from 'react'
import { TopNavbar } from './TopNavbar'
import { BottomNavbar } from './BottomNavbar'
import { IssueCreatorModal } from '@/features/issues/IssueCreatorModal'
import { BackToTopButton } from './BackToTopButton'
import { useUIStore } from '@/stores'
import { TooltipProvider } from '@/components/ui/tooltip'

interface MainLayoutProps {
  children: ReactNode
}

export function MainLayout({ children }: MainLayoutProps) {
  const setShowBackToTop = useUIStore((state) => state.setShowBackToTop)

  const handleScroll = useCallback(() => {
    setShowBackToTop(window.scrollY > 400)
  }, [setShowBackToTop])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background">
        {/* Top Navigation - Hidden on mobile */}
        <TopNavbar />

        {/* Main Content Area */}
        <main className="pt-16 pb-20 md:pb-8">
          <div className="max-w-[1200px] mx-auto px-4">
            {children}
          </div>
        </main>

        {/* Bottom Navigation - Mobile only */}
        <BottomNavbar />

        {/* Global Issue Creator Modal */}
        <IssueCreatorModal />

        {/* Back to Top Button - Desktop only */}
        <BackToTopButton />
      </div>
    </TooltipProvider>
  )
}
