import { useState } from 'react'
import { UserAvatar } from '@/components/shared/UserAvatar'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { formatRelativeTime } from '@/lib/utils'
import type { Comment } from '@/types'
import { Reply, Send } from 'lucide-react'

interface IssueCommentsProps {
  comments: Comment[]
  issueId: string
}

export function IssueComments({ comments }: IssueCommentsProps) {
  const [newComment, setNewComment] = useState('')
  const [replyingTo, setReplyingTo] = useState<string | null>(null)

  const handleSubmitComment = () => {
    if (!newComment.trim()) return
    // In production, this would call an API
    console.log('Submitting comment:', newComment)
    setNewComment('')
  }

  const renderComment = (comment: Comment, isReply = false) => (
    <div
      key={comment.id}
      className={`flex gap-3 ${isReply ? 'ml-8 mt-3' : ''}`}
    >
      <UserAvatar user={comment.author} size="sm" />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">{comment.author.displayName}</span>
          <span className="text-xs text-muted-foreground">
            {formatRelativeTime(comment.createdAt)}
          </span>
        </div>
        <p className="text-sm mt-1 whitespace-pre-wrap">{comment.content}</p>
        
        {!isReply && (
          <Button
            variant="ghost"
            size="sm"
            className="mt-1 h-7 px-2 text-xs"
            onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
          >
            <Reply className="w-3 h-3 mr-1" />
            Reply
          </Button>
        )}

        {/* Reply input */}
        {replyingTo === comment.id && (
          <div className="mt-3 flex gap-2">
            <Textarea
              placeholder="Write a reply..."
              className="min-h-[60px] text-sm"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
            <Button size="sm" onClick={handleSubmitComment}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
        )}

        {/* Nested replies (two-level) */}
        {comment.replies && comment.replies.length > 0 && (
          <div className="mt-2 border-l-2 border-muted pl-3">
            {comment.replies.map((reply) => renderComment(reply, true))}
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Comment input */}
      <div className="flex gap-3">
        <div className="flex-1">
          <Textarea
            placeholder="Add a comment... (Markdown supported)"
            className="min-h-[80px]"
            value={replyingTo ? '' : newComment}
            onChange={(e) => !replyingTo && setNewComment(e.target.value)}
          />
          <div className="flex justify-end mt-2">
            <Button onClick={handleSubmitComment} disabled={!newComment.trim()}>
              <Send className="w-4 h-4 mr-2" />
              Comment
            </Button>
          </div>
        </div>
      </div>

      {/* Comments list */}
      <div className="space-y-6">
        {comments.map((comment) => renderComment(comment))}
      </div>

      {comments.length === 0 && (
        <p className="text-center text-sm text-muted-foreground py-4">
          No comments yet. Be the first to comment!
        </p>
      )}
    </div>
  )
}
