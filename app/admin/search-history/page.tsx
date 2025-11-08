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
import { Trash2, SearchIcon } from "lucide-react"

interface SearchHistory {
  id: number
  username: string
  query: string
  timestamp: string
  resultCount: number
}

export default function SearchHistoryPage() {
  const { toast } = useToast()
  const [searches] = useState<SearchHistory[]>([
    {
      id: 1,
      username: "user1",
      query: "dance tutorial",
      timestamp: "2024-11-08 14:30",
      resultCount: 1250,
    },
    {
      id: 2,
      username: "user2",
      query: "fitness tips",
      timestamp: "2024-11-08 13:45",
      resultCount: 856,
    },
    {
      id: 3,
      username: "user3",
      query: "cooking hacks",
      timestamp: "2024-11-08 12:20",
      resultCount: 2341,
    },
  ])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedSearch, setSelectedSearch] = useState<SearchHistory | null>(null)

  const handleDeleteSearch = async (searchId: number) => {
    try {
      toast({
        title: "Success",
        description: "Search history deleted",
      })
      setSelectedSearch(null)
    } catch (err: any) {
      toast({
        title: "Error",
        description: "Failed to delete search history",
        variant: "destructive",
      })
    }
  }

  const filteredSearches = searches.filter(
    (search) =>
      search.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      search.query.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Search History</h1>
        <p className="text-muted-foreground">View and manage user search history</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Search Queries</CardTitle>
          <CardDescription>Filter by username or search term</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <SearchIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by username or query..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>History List</CardTitle>
          <CardDescription>Showing {filteredSearches.length} searches</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Search Query</TableHead>
                  <TableHead className="text-center">Results</TableHead>
                  <TableHead>Timestamp</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSearches.length > 0 ? (
                  filteredSearches.map((search) => (
                    <TableRow key={search.id} className="hover:bg-muted/50">
                      <TableCell className="font-medium">@{search.username}</TableCell>
                      <TableCell className="text-sm">"{search.query}"</TableCell>
                      <TableCell className="text-center text-sm">{search.resultCount.toLocaleString()}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{search.timestamp}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedSearch(search)}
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
                    <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                      No search history found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <AlertDialog open={!!selectedSearch} onOpenChange={() => setSelectedSearch(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Search History</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this search history entry: "{selectedSearch?.query}"?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => selectedSearch && handleDeleteSearch(selectedSearch.id)}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            Delete
          </AlertDialogAction>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
