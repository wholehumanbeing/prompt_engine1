"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import Sidebar from "@/components/layout/sidebar"
import { Save, Play, Share2, FileText, ImageIcon, Code2, Bot, Plus } from "lucide-react"

export default function WorkflowDesignerPage() {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <Sidebar />
      <main className="flex flex-1 flex-col">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/95 px-6 backdrop-blur-sm">
          <h1 className="text-xl font-semibold text-foreground">Workflow Designer</h1>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
            <Button variant="secondary" size="sm">
              <Save className="mr-2 h-4 w-4" />
              Save
            </Button>
            <Button size="sm">
              <Play className="mr-2 h-4 w-4" />
              Run Workflow
            </Button>
          </div>
        </header>
        <div className="flex-1 overflow-hidden">
          <div className="grid h-full grid-cols-1 lg:grid-cols-[250px_1fr_350px]">
            {/* Left Panel: Node Palette */}
            <div className="border-r bg-background/50 p-4">
              <h2 className="mb-4 text-lg font-semibold">Nodes</h2>
              <div className="flex flex-col gap-2">
                <Button variant="outline" className="justify-start bg-transparent">
                  <FileText className="mr-2 h-4 w-4" /> Text Prompt
                </Button>
                <Button variant="outline" className="justify-start bg-transparent">
                  <ImageIcon className="mr-2 h-4 w-4" /> Image Prompt
                </Button>
                <Button variant="outline" className="justify-start bg-transparent">
                  <Code2 className="mr-2 h-4 w-4" /> Code Prompt
                </Button>
                <Button variant="outline" className="justify-start bg-transparent">
                  <Bot className="mr-2 h-4 w-4" /> Chat Prompt
                </Button>
              </div>
            </div>

            {/* Center Panel: The Canvas */}
            <div className="relative overflow-auto p-8 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]">
              <div className="relative">
                {/* SVG lines to represent connections */}
                <svg className="absolute top-0 left-0 h-full w-full" style={{ zIndex: -1 }}>
                  <line x1="150" y1="110" x2="150" y2="180" stroke="hsl(var(--border))" strokeWidth="2" />
                  <line x1="150" y1="290" x2="150" y2="360" stroke="hsl(var(--border))" strokeWidth="2" />
                </svg>
                <div className="space-y-16 flex flex-col items-center">
                  <Card className="w-64 cursor-grab">
                    <CardHeader>
                      <CardTitle className="text-base">Text Prompt</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">Bird in a forest</p>
                    </CardContent>
                  </Card>
                  <Card className="w-64 cursor-grab ring-2 ring-primary">
                    <CardHeader>
                      <CardTitle className="text-base">Image Prompt</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">Generate an image of the bird</p>
                    </CardContent>
                  </Card>
                  <Card className="w-64 cursor-grab">
                    <CardHeader>
                      <CardTitle className="text-base">Text Prompt</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">Write a 100-word summary</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>

            {/* Right Panel: Properties Inspector */}
            <div className="border-l bg-background/50 p-4">
              <h2 className="mb-4 text-lg font-semibold">Properties</h2>
              <Card>
                <CardHeader>
                  <CardTitle>Configuration</CardTitle>
                  <CardDescription>Settings for the selected node.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Type</label>
                    <Input defaultValue="Image Prompt" disabled />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Prompt</label>
                    <Textarea defaultValue="Generate an image of the bird" className="min-h-[100px]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Variables</label>
                    <div className="rounded-md border border-dashed p-4 text-center">
                      <p className="text-sm text-muted-foreground">No variables used</p>
                    </div>
                    <Button variant="outline" size="sm" className="w-full bg-transparent">
                      <Plus className="mr-2 h-4 w-4" /> Add Variable
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
