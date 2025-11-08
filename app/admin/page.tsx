"use client"

import { useAuthStore } from "@/lib/store"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, MessageSquare, FileText, BarChart3 } from "lucide-react"

export default function AdminDashboard() {
  const { admin } = useAuthStore()

  const stats = [
    {
      title: "Total Users",
      value: "1,311",
      description: "Active users",
      icon: Users,
      color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    },
    {
      title: "Messages",
      value: "5,234",
      description: "Last 30 days",
      icon: MessageSquare,
      color: "bg-green-500/10 text-green-600 dark:text-green-400",
    },
    {
      title: "Posts",
      value: "23,451",
      description: "Total posts",
      icon: FileText,
      color: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
    },
    {
      title: "Engagement",
      value: "87.2%",
      description: "Average engagement rate",
      icon: BarChart3,
      color: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
    },
  ]

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to TikTok Admin Panel. Manage users, content, and platform settings.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-end justify-between">
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className={`p-2 rounded-lg ${stat.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common admin tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 border border-border rounded-lg hover:bg-secondary/50 cursor-pointer transition-colors">
              <Users className="w-6 h-6 mb-2 text-blue-600 dark:text-blue-400" />
              <p className="font-medium text-sm">Manage Users</p>
              <p className="text-xs text-muted-foreground">Ban, search users</p>
            </div>
            <div className="p-4 border border-border rounded-lg hover:bg-secondary/50 cursor-pointer transition-colors">
              <FileText className="w-6 h-6 mb-2 text-green-600 dark:text-green-400" />
              <p className="font-medium text-sm">Manage Posts</p>
              <p className="text-xs text-muted-foreground">Remove content</p>
            </div>
            <div className="p-4 border border-border rounded-lg hover:bg-secondary/50 cursor-pointer transition-colors">
              <MessageSquare className="w-6 h-6 mb-2 text-purple-600 dark:text-purple-400" />
              <p className="font-medium text-sm">Messages</p>
              <p className="text-xs text-muted-foreground">Delete messages</p>
            </div>
            <div className="p-4 border border-border rounded-lg hover:bg-secondary/50 cursor-pointer transition-colors">
              <BarChart3 className="w-6 h-6 mb-2 text-orange-600 dark:text-orange-400" />
              <p className="font-medium text-sm">View Stats</p>
              <p className="text-xs text-muted-foreground">Platform analytics</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
