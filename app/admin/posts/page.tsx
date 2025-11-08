"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useToast } from "@/hooks/use-toast"
import { Search, Trash2, Eye, Calendar } from "lucide-react"

interface Post {
  id: number
  username: string
  content: string
  likes: number
  comments: number
  views: number
  createdAt: string
  status: "active" | "flagged" | "removed"
}

export default function PostsPage() {
  const { toast } = useToast()
  const [posts] = useState<Post[]>([
    {
      id: 1,
      username: "user1",
      content: "Amazing sunset today!",
      likes: 1250,
      comments: 45,
      views: 5200,
      createdAt: "2024-11-08",
      status: "active",
    },
    {
      id: 2,
      username: "user2",
      content: "Check out my new dance",
      likes: 3450,
      comments: 120,
      views: 12500,
      createdAt: "2024-11-07",
      status: "active",
    },
  ])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedPost, setSelectedPost] = useState<Post | null>(null)

  const handleDeletePost = async (postId: number) => {
    try {
      // Call delete post API when available
      toast({
        title: "Success",
        description: "Post has been removed",
      })
      setSelectedPost(null)
    } catch (err: any) {
      toast({
        title: "Error",
        description: "Failed to delete post",
        variant: "destructive",
      })
    }
  }

  const filteredPosts = posts.filter(
    (post) =>
      post.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Posts Management</h1>
        <p className="text-muted-foreground">Monitor and moderate user posts</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Search Posts</CardTitle>
          <CardDescription>Find posts by username or content</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by username or content..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Posts List</CardTitle>
          <CardDescription>Showing {filteredPosts.length} posts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Content</TableHead>
                  <TableHead className="text-center">Views</TableHead>
                  <TableHead className="text-center">Likes</TableHead>
                  <TableHead className="text-center">Comments</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPosts.length > 0 ? (
                  filteredPosts.map((post) => (
                    <TableRow key={post.id} className="hover:bg-muted/50">
                      <TableCell className="font-medium">@{post.username}</TableCell>
                      <TableCell className="max-w-xs truncate text-sm">{post.content}</TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-1 text-sm">
                          <Eye className="w-4 h-4" />
                          {post.views.toLocaleString()}
                        </div>
                      </TableCell>
                      <TableCell className="text-center text-sm">{post.likes.toLocaleString()}</TableCell>
                      <TableCell className="text-center text-sm">{post.comments}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          {post.createdAt}
                        </div>
                      </TableCell>
                      <TableCell>
                        <span
                          className={`px-2 py-1 text-xs rounded-full font-medium ${
                            post.status === "active"
                              ? "bg-green-500/10 text-green-700 dark:text-green-400"
                              : post.status === "flagged"
                                ? "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400"
                                : "bg-red-500/10 text-red-700 dark:text-red-400"
                          }`}
                        >
                          {post.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedPost(post)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4 mr-1" />
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                      No posts found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <AlertDialog open={!!selectedPost} onOpenChange={() => setSelectedPost(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Post</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this post? "{selectedPost?.content}". This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => selectedPost && handleDeletePost(selectedPost.id)}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            Delete Post
          </AlertDialogAction>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
