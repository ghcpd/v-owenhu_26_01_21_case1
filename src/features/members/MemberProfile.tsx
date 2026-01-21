import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ArrowLeft,
  Mail,
  Calendar,
  TrendingUp,
  Target,
  BookOpen,
  Bookmark,
  Users,
  Briefcase,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { IssueCard } from '@/features/issues/IssueCard'
import { mockUsers, mockIssues } from '@/data/mockData'
import { getInitials, formatRelativeTime } from '@/lib/utils'

const roleLabels = {
  'lead-developer': 'Lead Developer',
  'product-manager': 'Product Manager',
  'qa-engineer': 'QA Engineer',
  'scrum-master': 'Scrum Master',
  'developer': 'Developer',
}

type ProfileTab = 'assigned' | 'reported' | 'docs' | 'bookmarks' | 'following'

export function MemberProfile() {
  const { username } = useParams<{ username: string }>()
  const [activeTab, setActiveTab] = useState<ProfileTab>('assigned')

  const user = mockUsers.find((u) => u.username === username)

  if (!user) {
    return (
      <div className="py-12 text-center">
        <h2 className="text-xl font-semibold">User not found</h2>
        <p className="text-muted-foreground mt-2">
          The user you're looking for doesn't exist.
        </p>
        <Link to="/">
          <Button variant="link" className="mt-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>
      </div>
    )
  }

  // Get issues by user
  const assignedIssues = mockIssues.filter((i) => i.assigneeId === user.id)
  const reportedIssues = mockIssues.filter((i) => i.reporterId === user.id)
  
  // Mock documentation articles
  const documentationArticles = [
    { id: 'doc-1', title: 'API Authentication Guide', updatedAt: new Date() },
    { id: 'doc-2', title: 'Database Schema Overview', updatedAt: new Date() },
    { id: 'doc-3', title: 'CI/CD Pipeline Configuration', updatedAt: new Date() },
  ]
  
  // Mock bookmarked tickets
  const bookmarkedTickets = mockIssues.slice(0, 3)
  
  // Mock team members this user follows
  const followingTeam = mockUsers.filter((u) => u.id !== user.id).slice(0, 3)

  return (
    <div className="py-6">
      {/* Back Button */}
      <Link to="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="w-4 h-4 mr-1" />
        Back to Dashboard
      </Link>

      {/* Profile Header with Cover */}
      <Card className="overflow-hidden">
        {/* Cover Image */}
        <div
          className="h-32 md:h-48 bg-gradient-to-r from-primary/20 to-primary/5"
          style={{
            backgroundImage: `url(${user.coverUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />

        {/* Profile Info */}
        <CardContent className="relative pb-6">
          {/* Avatar - positioned to overlap cover */}
          <div className="absolute -top-12 left-6">
            <Avatar className="w-24 h-24 border-4 border-background">
              <AvatarImage src={user.avatarUrl} alt={user.displayName} />
              <AvatarFallback className="text-2xl">
                {getInitials(user.displayName)}
              </AvatarFallback>
            </Avatar>
          </div>

          {/* User Details */}
          <div className="pt-14 md:pt-0 md:pl-32">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold">{user.displayName}</h1>
                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  <Badge variant="secondary">{roleLabels[user.role]}</Badge>
                  <span className="text-sm text-muted-foreground">
                    @{user.username}
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="gap-2">
                  <Mail className="w-4 h-4" />
                  Message
                </Button>
                <Button size="sm" className="gap-2">
                  <Users className="w-4 h-4" />
                  Follow
                </Button>
              </div>
            </div>

            {/* Bio */}
            <p className="mt-4 text-muted-foreground">{user.bio}</p>

            {/* Meta Info */}
            <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground flex-wrap">
              <div className="flex items-center gap-1">
                <Mail className="w-4 h-4" />
                {user.email}
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                Joined {formatRelativeTime(user.createdAt)}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col lg:flex-row gap-6 mt-6">
        {/* Main Content - Tabs */}
        <div className="flex-1 lg:w-[70%]">
          <Card>
            <CardContent className="pt-6">
              <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as ProfileTab)}>
                <TabsList className="w-full justify-start overflow-x-auto">
                  <TabsTrigger value="assigned" className="gap-2">
                    <Briefcase className="w-4 h-4" />
                    <span className="hidden sm:inline">Assigned</span>
                    <Badge variant="secondary" className="ml-1">
                      {assignedIssues.length}
                    </Badge>
                  </TabsTrigger>
                  <TabsTrigger value="reported" className="gap-2">
                    <Target className="w-4 h-4" />
                    <span className="hidden sm:inline">Reported</span>
                    <Badge variant="secondary" className="ml-1">
                      {reportedIssues.length}
                    </Badge>
                  </TabsTrigger>
                  <TabsTrigger value="docs" className="gap-2">
                    <BookOpen className="w-4 h-4" />
                    <span className="hidden sm:inline">Docs</span>
                  </TabsTrigger>
                  <TabsTrigger value="bookmarks" className="gap-2">
                    <Bookmark className="w-4 h-4" />
                    <span className="hidden sm:inline">Bookmarks</span>
                  </TabsTrigger>
                  <TabsTrigger value="following" className="gap-2">
                    <Users className="w-4 h-4" />
                    <span className="hidden sm:inline">Following</span>
                  </TabsTrigger>
                </TabsList>

                {/* Assigned Tasks */}
                <TabsContent value="assigned" className="mt-6 space-y-4">
                  {assignedIssues.length > 0 ? (
                    assignedIssues.map((issue) => (
                      <IssueCard key={issue.id} issue={issue} />
                    ))
                  ) : (
                    <p className="text-center text-muted-foreground py-8">
                      No assigned tasks
                    </p>
                  )}
                </TabsContent>

                {/* Reported Issues */}
                <TabsContent value="reported" className="mt-6 space-y-4">
                  {reportedIssues.length > 0 ? (
                    reportedIssues.map((issue) => (
                      <IssueCard key={issue.id} issue={issue} />
                    ))
                  ) : (
                    <p className="text-center text-muted-foreground py-8">
                      No reported issues
                    </p>
                  )}
                </TabsContent>

                {/* Documentation */}
                <TabsContent value="docs" className="mt-6">
                  <div className="space-y-3">
                    {documentationArticles.map((doc) => (
                      <div
                        key={doc.id}
                        className="flex items-center gap-3 p-3 border rounded-lg hover:bg-muted transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-5 h-5 text-muted-foreground" />
                        <div className="flex-1">
                          <p className="font-medium">{doc.title}</p>
                          <p className="text-xs text-muted-foreground">
                            Updated {formatRelativeTime(doc.updatedAt)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                {/* Bookmarks */}
                <TabsContent value="bookmarks" className="mt-6 space-y-4">
                  {bookmarkedTickets.map((issue) => (
                    <IssueCard key={issue.id} issue={issue} />
                  ))}
                </TabsContent>

                {/* Following */}
                <TabsContent value="following" className="mt-6">
                  <div className="space-y-3">
                    {followingTeam.map((member) => (
                      <Link
                        key={member.id}
                        to={`/member/${member.username}`}
                        className="flex items-center gap-3 p-3 border rounded-lg hover:bg-muted transition-colors"
                      >
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={member.avatarUrl} />
                          <AvatarFallback>
                            {getInitials(member.displayName)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="font-medium">{member.displayName}</p>
                          <p className="text-xs text-muted-foreground">
                            {roleLabels[member.role]}
                          </p>
                        </div>
                        <Badge variant="outline">{member.stats.velocity} pts/sprint</Badge>
                      </Link>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar - Stats */}
        <div className="lg:w-[30%] space-y-6">
          {/* Performance Stats */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Performance Stats
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-muted rounded-lg">
                  <p className="text-2xl font-bold text-primary">
                    {user.stats.storyPointsCompleted}
                  </p>
                  <p className="text-xs text-muted-foreground">Story Points</p>
                </div>
                <div className="text-center p-3 bg-muted rounded-lg">
                  <p className="text-2xl font-bold text-primary">
                    {user.stats.velocity}
                  </p>
                  <p className="text-xs text-muted-foreground">Velocity</p>
                </div>
                <div className="text-center p-3 bg-muted rounded-lg">
                  <p className="text-2xl font-bold text-primary">
                    {user.stats.currentWorkload}
                  </p>
                  <p className="text-xs text-muted-foreground">Current Load</p>
                </div>
                <div className="text-center p-3 bg-muted rounded-lg">
                  <p className="text-2xl font-bold text-primary">
                    {user.stats.issuesResolved}
                  </p>
                  <p className="text-xs text-muted-foreground">Resolved</p>
                </div>
              </div>
              
              <Separator className="my-4" />
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Documents Written</span>
                <span className="font-medium">{user.stats.documentsWritten}</span>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start gap-2">
                <Target className="w-4 h-4" />
                Assign Issue to {user.displayName.split(' ')[0]}
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2">
                <Mail className="w-4 h-4" />
                Send Message
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2">
                <Calendar className="w-4 h-4" />
                View Availability
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
