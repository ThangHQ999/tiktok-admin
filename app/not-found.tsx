"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AlertCircle, Home, ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-background via-background to-secondary/20 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8 text-center">
        {/* Animated Icon */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-2xl"></div>
            <div className="relative bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full p-8 border border-border">
              <AlertCircle className="w-24 h-24 text-destructive mx-auto animate-pulse" />
            </div>
          </div>
        </div>

        {/* 404 Text */}
        <div className="space-y-3">
          <div className="text-7xl md:text-8xl font-black bg-gradient-to-r from-destructive to-orange-500 bg-clip-text text-transparent">
            404
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">Page Not Found</h1>
          <p className="text-lg text-muted-foreground max-w-sm mx-auto leading-relaxed">
            Oops! The page you're looking for has gone viral and disappeared. Let's get you back on track.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
          <Button
            asChild
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-12 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <Link href="/admin" className="flex items-center gap-2">
              <Home className="w-5 h-5" />
              Go to Dashboard
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-border hover:bg-secondary/50 text-foreground font-semibold h-12 px-8 rounded-lg transition-all duration-200 bg-transparent"
            onClick={() => window.history.back()}
          >
            <a href="#" className="flex items-center gap-2">
              <ArrowLeft className="w-5 h-5" />
              Go Back
            </a>
          </Button>
        </div>

        {/* Helpful Tips */}
        <div className="pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground mb-4 font-medium">Helpful tips:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              href="/admin/users"
              className="p-3 rounded-lg bg-card border border-border hover:border-accent hover:bg-accent/5 transition-colors text-sm font-medium text-foreground"
            >
              👥 Manage Users
            </Link>
            <Link
              href="/admin/posts"
              className="p-3 rounded-lg bg-card border border-border hover:border-accent hover:bg-accent/5 transition-colors text-sm font-medium text-foreground"
            >
              📝 Manage Posts
            </Link>
            <Link
              href="/admin/messages"
              className="p-3 rounded-lg bg-card border border-border hover:border-accent hover:bg-accent/5 transition-colors text-sm font-medium text-foreground"
            >
              💬 Messages
            </Link>
            <Link
              href="/admin/settings"
              className="p-3 rounded-lg bg-card border border-border hover:border-accent hover:bg-accent/5 transition-colors text-sm font-medium text-foreground"
            >
              ⚙️ Settings
            </Link>
          </div>
        </div>

        {/* Footer Message */}
        <div className="text-xs text-muted-foreground">
          Need help? Contact support or return to the{" "}
          <Link href="/admin" className="text-accent hover:text-accent/80 font-semibold underline underline-offset-2">
            main dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}
