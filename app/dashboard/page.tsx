import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Sidebar from "@/components/layout/sidebar"
import ProtectedRoute from "@/components/auth/protected-route"
import { FilePlus2, Library, Network, Rocket, Users } from "lucide-react"

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen w-full bg-background">
        <Sidebar />
        <main className="flex flex-1 flex-col">
          <header className="sticky top-0 z-10 flex h-16 items-center border-b bg-background/95 px-6 backdrop-blur-sm">
            <h1 className="text-xl font-semibold text-foreground">Dashboard</h1>
          </header>
          <div className="flex-1 overflow-auto p-6 md:p-8">
            <div className="grid grid-cols-1 gap-6">
              {/* Statistics */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
                    <Network className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">12</div>
                    <p className="text-xs text-muted-foreground">+2 from last month</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Prompt Library</CardTitle>
                    <Library className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">128</div>
                    <p className="text-xs text-muted-foreground">+15 new prompts this week</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Team Members</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">5</div>
                    <p className="text-xs text-muted-foreground">1 seat available</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Workflows Run</CardTitle>
                    <Rocket className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">573</div>
                    <p className="text-xs text-muted-foreground">+201 since last month</p>
                  </CardContent>
                </Card>
              </div>

              {/* Main Content Grid */}
              <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
                {/* Recent Projects */}
                <div className="lg:col-span-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Projects</CardTitle>
                      <CardDescription>Quickly jump back into your work.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="rounded-lg border bg-card p-4 transition-colors hover:bg-muted/50">
                          <h3 className="font-semibold text-foreground">Project Alpha: Q3 Report Generator</h3>
                          <p className="text-sm text-muted-foreground">Updated today by you</p>
                        </div>
                        <div className="rounded-lg border bg-card p-4 transition-colors hover:bg-muted/50">
                          <h3 className="font-semibold text-foreground">Project Beta: Code Refactoring Bot</h3>
                          <p className="text-sm text-muted-foreground">Updated yesterday by Jane Doe</p>
                        </div>
                        <div className="rounded-lg border bg-card p-4 transition-colors hover:bg-muted/50">
                          <h3 className="font-semibold text-foreground">Project Gamma: Content Summarizer</h3>
                          <p className="text-sm text-muted-foreground">Updated 3 days ago by you</p>
                        </div>
                        <div className="rounded-lg border bg-card p-4 transition-colors hover:bg-muted/50">
                          <h3 className="font-semibold text-foreground">Project Delta: Marketing Copy AI</h3>
                          <p className="text-sm text-muted-foreground">Updated last week by John Smith</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Side Column */}
                <div className="flex flex-col gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Activity Feed</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-4">
                        <li className="flex items-start gap-3">
                          <div className="mt-1.5 h-2 w-2 rounded-full bg-primary" />
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              Jane Doe created a new prompt: "API Documentation Outline".
                            </p>
                            <p className="text-xs text-muted-foreground">15 minutes ago</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="mt-1.5 h-2 w-2 rounded-full bg-primary" />
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              You ran the "Code Refactoring Bot" workflow.
                            </p>
                            <p className="text-xs text-muted-foreground">1 hour ago</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="mt-1.5 h-2 w-2 rounded-full bg-primary" />
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              John Smith uploaded a new context file: "user_feedback_q3.csv".
                            </p>
                            <p className="text-xs text-muted-foreground">4 hours ago</p>
                          </div>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-3">
                      <Button variant="outline">
                        <FilePlus2 className="mr-2 h-4 w-4" />
                        New Prompt
                      </Button>
                      <Button variant="outline">
                        <Network className="mr-2 h-4 w-4" />
                        New Workflow
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
