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
import { Trash2, MessageCircle, X } from "lucide-react"

interface Message {
  id: number
  sender: string
  recipient: string
  content: string
  timestamp: string
  readStatus: boolean
}

interface Conversation {
  id: number
  user1: string
  user2: string
  lastMessage: string
  timestamp: string
  messageCount: number
}

export default function MessagesPage() {
  const { toast } = useToast()
  const [tab, setTab] = useState<"conversations" | "messages">("conversations")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null)

  const [conversations] = useState<Conversation[]>([
    {
      id: 1,
      user1: "user1",
      user2: "user2",
      lastMessage: "Hey, how are you?",
      timestamp: "2024-11-08 10:30",
      messageCount: 45,
    },
    {
      id: 2,
      user1: "user3",
      user2: "user4",
      lastMessage: "Let me check that for you",
      timestamp: "2024-11-08 09:15",
      messageCount: 28,
    },
    {
      id: 3,
      user1: "user5",
      user2: "user6",
      lastMessage: "See you later!",
      timestamp: "2024-11-07 18:45",
      messageCount: 12,
    },
  ])

  const [messages] = useState<Message[]>([
    {
      id: 1,
      sender: "user1",
      recipient: "user2",
      content: "Hey, how are you?",
      timestamp: "2024-11-08 10:30",
      readStatus: true,
    },
    {
      id: 2,
      sender: "user2",
      recipient: "user1",
      content: "I'm doing great, thanks for asking!",
      timestamp: "2024-11-08 10:35",
      readStatus: true,
    },
  ])

  const handleDeleteConversation = async (conversationId: number) => {
    try {
      toast({
        title: "Success",
        description: "Conversation deleted",
      })
      setSelectedConversation(null)
    } catch (err: any) {
      toast({
        title: "Error",
        description: "Failed to delete conversation",
        variant: "destructive",
      })
    }
  }

  const filteredConversations = conversations.filter(
    (conv) =>
      conv.user1.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conv.user2.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const filteredMessages = messages.filter(
    (msg) =>
      msg.sender.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.recipient.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Messages Management</h1>
        <p className="text-muted-foreground">Monitor and manage user messages</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Search Messages</CardTitle>
          <CardDescription>Find messages by username or content</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <MessageCircle className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by username..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex gap-2 border-b border-border -mb-6">
            <button
              onClick={() => setTab("conversations")}
              className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                tab === "conversations"
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              Conversations
            </button>
            <button
              onClick={() => setTab("messages")}
              className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                tab === "messages"
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              Messages
            </button>
          </div>
          <CardTitle className="mt-4">{tab === "conversations" ? "Conversations List" : "Messages List"}</CardTitle>
          <CardDescription>
            {tab === "conversations"
              ? `Showing ${filteredConversations.length} conversations`
              : `Showing ${filteredMessages.length} messages`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {tab === "conversations" ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Users</TableHead>
                    <TableHead>Last Message</TableHead>
                    <TableHead className="text-center">Total Messages</TableHead>
                    <TableHead>Timestamp</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredConversations.length > 0 ? (
                    filteredConversations.map((conv) => (
                      <TableRow key={conv.id} className="hover:bg-muted/50">
                        <TableCell className="font-medium">
                          @{conv.user1} ↔ @{conv.user2}
                        </TableCell>
                        <TableCell className="max-w-xs truncate text-sm">{conv.lastMessage}</TableCell>
                        <TableCell className="text-center text-sm">{conv.messageCount}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{conv.timestamp}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedConversation(conv)}
                            className="text-destructive hover:text-destructive"
                          >
                            <X className="w-4 h-4 mr-1" />
                            Clear
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                        No conversations found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>From</TableHead>
                    <TableHead>To</TableHead>
                    <TableHead>Content</TableHead>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredMessages.length > 0 ? (
                    filteredMessages.map((msg) => (
                      <TableRow key={msg.id} className="hover:bg-muted/50">
                        <TableCell className="font-medium">@{msg.sender}</TableCell>
                        <TableCell className="font-medium">@{msg.recipient}</TableCell>
                        <TableCell className="max-w-xs truncate text-sm">{msg.content}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{msg.timestamp}</TableCell>
                        <TableCell>
                          <span
                            className={`px-2 py-1 text-xs rounded-full font-medium ${
                              msg.readStatus
                                ? "bg-green-500/10 text-green-700 dark:text-green-400"
                                : "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400"
                            }`}
                          >
                            {msg.readStatus ? "Read" : "Unread"}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                            <Trash2 className="w-4 h-4 mr-1" />
                            Delete
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                        No messages found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={!!selectedConversation} onOpenChange={() => setSelectedConversation(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Clear Conversation</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete all messages in this conversation between @{selectedConversation?.user1}{" "}
              and @{selectedConversation?.user2}? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => selectedConversation && handleDeleteConversation(selectedConversation.id)}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            Clear Conversation
          </AlertDialogAction>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
