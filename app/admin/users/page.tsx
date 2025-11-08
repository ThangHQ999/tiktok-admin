'use client';

import { useState, useEffect } from 'react';
// Đảm bảo đường dẫn apiClient là chính xác
import { apiClient } from '@/lib/api-client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { Search, ChevronLeft, ChevronRight, Ban } from 'lucide-react';

// --- Interfaces ---

interface User {
  id: number;
  username: string;
  email: string;
  name: string;
  avatar: string;
  status: 'active' | 'inactive' | 'banned'; // Đã giới hạn rõ ràng các giá trị status
  createdAt: string;
  postCount: number;
  followerCount: number;
}

interface PaginationData {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export default function UsersPage() {
  const { toast } = useToast();
  const [users, setUsers] = useState<User[]>([]);
  const [pagination, setPagination] = useState<PaginationData>({
    total: 0,
    page: 1,
    limit: 20,
    totalPages: 1,
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  // banning chỉ chứa ID của user đang được xử lý (để disable nút)
  const [banning, setBanning] = useState<number | null>(null);
  // selectedUser là user đang được hiển thị trong AlertDialog
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // --- Data Fetching ---

  const fetchUsers = async (page = 1) => {
    // Tránh fetch khi đang load hoặc khi đang nhập (nếu không phải pagination click)
    if (loading && page === pagination.page) return;

    setLoading(true);
    try {
      // Giả định apiClient.getUsers trả về { data: User[], pagination: PaginationData }
      const response = await apiClient.getUsers(page, 20);
      if (response.data) {
        setUsers(response.data as User[]);
        setPagination(response.pagination as PaginationData);
      }
    } catch (err: any) {
      toast({
        title: 'Error',
        description:
          'Failed to fetch users: ' + (err.message || 'Network error'),
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(1);
  }, []); // Chỉ chạy một lần khi component mount

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    // Lưu ý: Nếu muốn tìm kiếm API theo thời gian thực, bạn cần debounce
    // và gọi lại fetchUsers(1) với tham số tìm kiếm. Ở đây, ta chỉ lọc front-end.
  };

  // --- Ban/Unban Logic (Cải tiến) ---

  const handleToggleBanUser = async (user: User) => {
    setBanning(user.id);
    const isCurrentlyBanned = user.status === 'banned';
    const action = isCurrentlyBanned ? 'unban' : 'ban';
    const successStatus: User['status'] = isCurrentlyBanned
      ? 'active'
      : 'banned';

    console.log(`Attempting to ${action} user ID: ${user.id}`); // Log 1

    try {
      const response = isCurrentlyBanned
        ? await apiClient.unbanUser(user.id)
        : await apiClient.banUser(user.id);

      // Log 2: In ra phản hồi thô từ API
      console.log('API Response:', response);

      // Kiểm tra API Response
      if (response.data || response.message) {
        // Log 3: Chỉ chạy nếu điều kiện thành công thoả mãn
        console.log(`Success! Updating status to: ${successStatus}`);

        // CẬP NHẬT TRẠNG THÁI TRỰC TIẾP
        setUsers((prev) =>
          prev.map((u) =>
            u.id === user.id ? { ...u, status: successStatus } : u
          )
        );

        setSelectedUser(null);

        toast({
          title: 'Success',
          description: `${user.name} has been ${action}ned successfully.`,
        });
      } else {
        // Log 4: Chạy nếu API trả về phản hồi nhưng không có data/message
        console.error(
          `API operation failed (No data/message): ${
            response.error || 'Unknown server error'
          }`
        );
        throw new Error(response.error || `Server failed to ${action} user`);
      }
    } catch (err: any) {
      // Log 5: Chạy nếu có lỗi mạng hoặc lỗi throw bên trong try
      console.error(`Error during ${action} operation:`, err);
      toast({
        title: 'Error',
        description:
          err.message ||
          `An unexpected error occurred during ${action} operation.`,
        variant: 'destructive',
      });
    } finally {
      setBanning(null);
    }
  };

  // Lọc users cho hiển thị (dành cho tìm kiếm front-end)
  const filteredUsers = users.filter(
    (user) =>
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) // Thêm lọc theo tên
  );

  // --- Render Component ---

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Users Management</h1>
        <p className="text-muted-foreground">
          Manage and moderate platform users
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Search Users</CardTitle>
          <CardDescription>
            Find users by username, email or name
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by username, email or name..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Users List</CardTitle>
          <CardDescription>
            Showing {filteredUsers.length} of {pagination.total} users
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead className="text-center">Posts</TableHead>
                  <TableHead className="text-center">Followers</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {/* Hiển thị Loading/No users nếu không có dữ liệu */}
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <TableRow key={user.id} className="hover:bg-muted/50">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage
                              src={user.avatar || '/placeholder.svg'}
                            />
                            <AvatarFallback>
                              {user.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-sm">{user.name}</p>
                            <p className="text-xs text-muted-foreground">
                              @{user.username}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">
                        {user.email || 'N/A'}
                      </TableCell>
                      <TableCell className="text-center text-sm">
                        {user.postCount}
                      </TableCell>
                      <TableCell className="text-center text-sm">
                        {user.followerCount}
                      </TableCell>
                      <TableCell>
                        {/* Hiển thị Trạng thái */}
                        <span
                          className={`px-2 py-1 text-xs rounded-full font-medium ${
                            user.status === 'banned'
                              ? 'bg-red-500/10 text-red-700 dark:text-red-400'
                              : user.status === 'inactive'
                              ? 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400'
                              : 'bg-green-500/10 text-green-700 dark:text-green-400'
                          }`}
                        >
                          {user.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          // Mở AlertDialog
                          onClick={() => setSelectedUser(user)}
                          className={`${
                            user.status === 'banned'
                              ? 'text-green-600 hover:text-green-700'
                              : 'text-destructive hover:text-destructive'
                          }`}
                        >
                          <Ban className="w-4 h-4 mr-1" />
                          {user.status === 'banned' ? 'Unban' : 'Ban'}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      className="text-center py-8 text-muted-foreground"
                    >
                      {loading ? 'Loading users...' : 'No users found'}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          {/* --- Pagination Controls --- */}
          <div className="flex items-center justify-between mt-6">
            <p className="text-sm text-muted-foreground">
              Page {pagination.page} of {pagination.totalPages}
            </p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => fetchUsers(pagination.page - 1)}
                disabled={pagination.page === 1 || loading}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              {/* Logic hiển thị các nút số trang */}
              {Array.from(
                { length: Math.min(5, pagination.totalPages) },
                (_, i) => {
                  const startPage = Math.max(1, pagination.page - 2);
                  const pageNum = startPage + i;
                  return pageNum <= pagination.totalPages ? (
                    <Button
                      key={pageNum}
                      variant={
                        pageNum === pagination.page ? 'default' : 'outline'
                      }
                      size="sm"
                      onClick={() => fetchUsers(pageNum)}
                      disabled={loading}
                    >
                      {pageNum}
                    </Button>
                  ) : null;
                }
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={() => fetchUsers(pagination.page + 1)}
                disabled={pagination.page === pagination.totalPages || loading}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* --- AlertDialog (Xác nhận Ban/Unban) --- */}
      <AlertDialog
        open={!!selectedUser}
        onOpenChange={(open) => {
          // Chỉ đóng nếu không phải đang xử lý banning
          if (!open && banning !== selectedUser?.id) {
            setSelectedUser(null);
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {selectedUser?.status === 'banned' ? 'Unban User' : 'Ban User'}
            </AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to{' '}
              {selectedUser?.status === 'banned' ? 'unban' : 'ban'} **
              {selectedUser?.name}**?{' '}
              {selectedUser?.status !== 'banned' &&
                'This user will not be able to access the platform.'}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogCancel disabled={banning === selectedUser?.id}>
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={() => selectedUser && handleToggleBanUser(selectedUser)}
            disabled={banning === selectedUser?.id}
            className={`${
              selectedUser?.status === 'banned'
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'bg-destructive text-destructive-foreground hover:bg-destructive/90'
            }`}
          >
            {banning === selectedUser?.id
              ? selectedUser?.status === 'banned'
                ? 'Unbanning...'
                : 'Banning...'
              : selectedUser?.status === 'banned'
              ? 'Unban User'
              : 'Ban User'}
          </AlertDialogAction>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
