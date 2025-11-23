import type React from "react"
import { Badge, Button, Card, CardContent, ScrollArea, Separator, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@dpfront/ui"
import { Calendar, Clock, Edit, MoreHorizontal, Trash2, Twitter } from "lucide-react"
import SidebarWidget from "./SidebarWidget"
import { useRouter } from "next/navigation"

// Типы данных для запланированных постов
interface ScheduledPost {
  id: string
  content: string
  scheduledTime: Date
  status: "scheduled" | "sending" | "failed"
  platform: "twitter" | "linkedin" | "facebook"
  hasMedia: boolean
  mediaCount?: number
}

// Примерные данные
const scheduledPosts: ScheduledPost[] = [
  {
    id: "1",
    content:
      "Excited to share our new product launch! 🚀 This has been months in the making and we can't wait for you to try it.",
    scheduledTime: new Date(Date.now() + 2 * 60 * 60 * 1000), // через 2 часа
    status: "scheduled",
    platform: "twitter",
    hasMedia: true,
    mediaCount: 2,
  },
  {
    id: "2",
    content: "Weekly team update: Great progress on the Q4 roadmap. Thanks to everyone for their hard work! 💪",
    scheduledTime: new Date(Date.now() + 24 * 60 * 60 * 1000), // завтра
    status: "scheduled",
    platform: "twitter",
    hasMedia: false,
  },
  {
    id: "3",
    content: "Don't forget to join our webinar tomorrow at 3 PM EST. We'll be discussing the future of AI in business.",
    scheduledTime: new Date(Date.now() + 6 * 60 * 60 * 1000), // через 6 часов
    status: "sending",
    platform: "twitter",
    hasMedia: false,
  },
  {
    id: "4",
    content: "Behind the scenes look at our development process. Here's how we build features that users love.",
    scheduledTime: new Date(Date.now() + 48 * 60 * 60 * 1000), // через 2 дня
    status: "scheduled",
    platform: "twitter",
    hasMedia: true,
    mediaCount: 1,
  },
  {
    id: "5",
    content:
      "Customer spotlight: Amazing feedback from @user about how our tool helped them increase productivity by 40%!",
    scheduledTime: new Date(Date.now() + 72 * 60 * 60 * 1000), // через 3 дня
    status: "failed",
    platform: "twitter",
    hasMedia: false,
  },
]

function formatScheduledTime(date: Date): string {
  const now = new Date()
  const diffInHours = Math.floor((date.getTime() - now.getTime()) / (1000 * 60 * 60))

  if (diffInHours < 1) {
    const diffInMinutes = Math.floor((date.getTime() - now.getTime()) / (1000 * 60))
    return `${diffInMinutes}m`
  } else if (diffInHours < 24) {
    return `${diffInHours}h`
  } else {
    const diffInDays = Math.floor(diffInHours / 24)
    return `${diffInDays}d`
  }
}

function getStatusBadge(status: ScheduledPost["status"]) {
  switch (status) {
    case "scheduled":
      return (
        <Badge variant="outline" className="text-blue-400 border-blue-500/30">
          Scheduled
        </Badge>
      )
    case "sending":
      return (
        <Badge variant="outline" className="text-yellow-400 border-yellow-500/30">
          Sending
        </Badge>
      )
    case "failed":
      return (
        <Badge variant="outline" className="text-red-400 border-red-500/30">
          Failed
        </Badge>
      )
  }
}

function PostItem({ post }: { post: ScheduledPost }) {
  return (
    <div className="space-y-2 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <Twitter className="w-4 h-4 text-blue-400" />
          {getStatusBadge(post.status)}
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
              <MoreHorizontal className="w-3 h-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <p className="text-sm text-foreground line-clamp-2 leading-relaxed">{post.content}</p>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          <span>{formatScheduledTime(post.scheduledTime)}</span>
        </div>
        {post.hasMedia && (
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <span>{post.mediaCount} media</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default function ScheduledPostsWidget() {
  const router = useRouter()
  const totalPosts = scheduledPosts.length
  const activePosts = scheduledPosts.filter((post) => post.status === "scheduled").length

  const handleViewAll = () => {
    router.push("/dashboard/scheduled-posts")
  }

  return (
    <SidebarWidget title="Scheduled Posts" icon={<Calendar className="w-5 h-5 text-primary" />}>
      <div className="space-y-4">
        {/* Статистика */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Queue Status</span>
          <div className="flex gap-2">
            <Badge variant="outline" className="text-green-400 border-green-500/30">
              {activePosts} Active
            </Badge>
            <Badge variant="outline" className="text-blue-400 border-blue-500/30">
              {totalPosts} Total
            </Badge>
          </div>
        </div>

        <Separator />

        {/* Список постов */}
        <ScrollArea className="h-[400px] pr-2">
          <div className="space-y-3">
            {scheduledPosts.map((post) => (
              <PostItem key={post.id} post={post} />
            ))}
          </div>
        </ScrollArea>

        {/* Действия */}
        <div className="flex gap-2 pt-2">
          <Button size="sm" className="flex-1">
            <Calendar className="w-4 h-4 mr-2" />
            Schedule New
          </Button>
          <Button variant="outline" size="sm" onClick={handleViewAll}>
            View All
          </Button>
        </div>
      </div>
    </SidebarWidget>
  )
}
