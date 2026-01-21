import { ChevronUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useUIStore } from '@/stores'
import { cn } from '@/lib/utils'

export function BackToTopButton() {
  const showBackToTop = useUIStore((state) => state.showBackToTop)

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <Button
      variant="secondary"
      size="icon"
      onClick={scrollToTop}
      className={cn(
        'fixed bottom-24 right-6 z-40 rounded-full shadow-lg transition-all duration-300 hidden md:flex',
        showBackToTop
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-4 pointer-events-none'
      )}
    >
      <ChevronUp className="w-5 h-5" />
    </Button>
  )
}
