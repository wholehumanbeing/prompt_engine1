import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Send, Zap, Network, Shield } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <Send className="h-6 w-6 text-primary" />
            <span className="text-xl">PromptForge</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/register">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="container py-24 text-center">
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl">
            The Intelligent Prompt
            <br />
            <span className="text-primary">Engineering Platform</span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
            Transform prompt engineering into a fluid, strategic, and effective dialogue with AI. Create, manage, and
            orchestrate advanced prompting workflows.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/register">
              <Button size="lg">Start Building</Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="lg">
                Sign In
              </Button>
            </Link>
          </div>
        </section>

        {/* Features */}
        <section className="container py-24">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <Zap className="h-8 w-8 text-primary" />
                <CardTitle>Intelligent Prompting</CardTitle>
                <CardDescription>
                  Craft sophisticated prompts with our advanced editor and template system.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Network className="h-8 w-8 text-primary" />
                <CardTitle>Visual Workflows</CardTitle>
                <CardDescription>
                  Design complex multi-step AI workflows with our intuitive node-based interface.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Shield className="h-8 w-8 text-primary" />
                <CardTitle>Enterprise Ready</CardTitle>
                <CardDescription>
                  Built for teams with collaboration tools, version control, and security features.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container text-center text-sm text-muted-foreground">
          © 2024 PromptForge. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
