import { Button } from "@/components/ui/button"
import Link from "next/link"

export function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">404</h1>
        <p className="text-lg text-muted-foreground">Page not found</p>
        <Button asChild>
          <Link href="/admin">Go to Dashboard</Link>
        </Button>
      </div>
    </div>
  )
}
