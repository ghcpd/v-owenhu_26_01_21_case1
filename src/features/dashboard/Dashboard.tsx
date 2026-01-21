import { useState, useEffect, useCallback, useRef } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { FeedItem } from './FeedItem'
import { SprintStats } from './SprintStats'
import { TeamActivity } from './TeamActivity'
import { useUIStore } from '@/stores'
import { mockFeedItems, mockSprints } from '@/data/mockData'
import type { FeedTab, FeedItem as FeedItemType } from '@/types'

const tabLabels: Record<FeedTab, string> = {
  'team-updates': 'Team Updates',
  'my-tasks': 'My Tasks',
  'mentions': 'Mentions',
}

export function Dashboard() {
  const { activeFeedTab, setActiveFeedTab } = useUIStore()
  const [feedItems, setFeedItems] = useState<FeedItemType[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasMore, setHasMore] = useState(true)
  const [page, setPage] = useState(1)
  const loaderRef = useRef<HTMLDivElement>(null)

  // Filter feed items based on active tab
  const getFilteredFeed = useCallback((tab: FeedTab, pageNum: number): FeedItemType[] => {
    let filtered = [...mockFeedItems]
    
    switch (tab) {
      case 'my-tasks':
        filtered = mockFeedItems.filter(
          (item) => item.type === 'assigned' || item.issue.assigneeId === 'user-1'
        )
        break
      case 'mentions':
        filtered = mockFeedItems.filter((item) => item.type === 'mentioned')
        break
      default:
        break
    }

    // Simulate pagination
    const itemsPerPage = 5
    return filtered.slice(0, pageNum * itemsPerPage)
  }, [])

  // Initial load and tab change
  useEffect(() => {
    setIsLoading(true)
    setPage(1)
    
    // Simulate API call
    const timer = setTimeout(() => {
      setFeedItems(getFilteredFeed(activeFeedTab, 1))
      setIsLoading(false)
      setHasMore(true)
    }, 500)

    return () => clearTimeout(timer)
  }, [activeFeedTab, getFilteredFeed])

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          loadMore()
        }
      },
      { threshold: 0.1 }
    )

    if (loaderRef.current) {
      observer.observe(loaderRef.current)
    }

    return () => observer.disconnect()
  })

  const loadMore = useCallback(() => {
    if (!hasMore || isLoading) return

    setIsLoading(true)
    const nextPage = page + 1

    // Simulate loading more items
    setTimeout(() => {
      const newItems = getFilteredFeed(activeFeedTab, nextPage)
      setFeedItems(newItems)
      setPage(nextPage)
      setIsLoading(false)
      
      // Check if we've loaded all items
      if (newItems.length >= mockFeedItems.length) {
        setHasMore(false)
      }
    }, 500)
  }, [page, hasMore, isLoading, activeFeedTab, getFilteredFeed])

  const handleTabChange = (value: string) => {
    setActiveFeedTab(value as FeedTab)
  }

  const activeSprint = mockSprints.find((s) => s.status === 'active')

  return (
    <div className="py-6">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Main Feed - 70% on desktop */}
        <div className="flex-1 lg:w-[70%]">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-xl">Activity Feed</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs value={activeFeedTab} onValueChange={handleTabChange}>
                <TabsList className="mb-4">
                  {(Object.keys(tabLabels) as FeedTab[]).map((tab) => (
                    <TabsTrigger key={tab} value={tab}>
                      {tabLabels[tab]}
                    </TabsTrigger>
                  ))}
                </TabsList>

                {(Object.keys(tabLabels) as FeedTab[]).map((tab) => (
                  <TabsContent key={tab} value={tab} className="mt-0">
                    <div className="space-y-4">
                      {feedItems.map((item) => (
                        <FeedItem key={item.id} item={item} />
                      ))}

                      {/* Loading skeleton */}
                      {isLoading && (
                        <div className="space-y-4">
                          {[1, 2, 3].map((i) => (
                            <div key={i} className="flex gap-3 p-4 border rounded-lg">
                              <Skeleton className="w-10 h-10 rounded-full" />
                              <div className="flex-1 space-y-2">
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-3 w-1/2" />
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Infinite scroll trigger */}
                      {hasMore && <div ref={loaderRef} className="h-4" />}

                      {/* End of feed message */}
                      {!hasMore && !isLoading && feedItems.length > 0 && (
                        <p className="text-center text-sm text-muted-foreground py-4">
                          You're all caught up! 🎉
                        </p>
                      )}

                      {/* Empty state */}
                      {!isLoading && feedItems.length === 0 && (
                        <div className="text-center py-12">
                          <p className="text-muted-foreground">
                            No activity to show
                          </p>
                        </div>
                      )}
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar - 30% on desktop */}
        <div className="lg:w-[30%] space-y-6 hidden lg:block">
          {activeSprint && <SprintStats sprint={activeSprint} />}
          <TeamActivity />
        </div>
      </div>
    </div>
  )
}
