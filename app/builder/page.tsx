"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import Sidebar from "@/components/layout/sidebar"
import { FileText, PlusCircle, Save, Share2, SlidersHorizontal, UploadCloud, Globe } from "lucide-react"

export default function PromptBuilderPage() {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <Sidebar />
      <main className="flex flex-1 flex-col">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/95 px-6 backdrop-blur-sm">
          <h1 className="text-xl font-semibold text-foreground">Prompt Builder</h1>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
            <Button size="sm">
              <Save className="mr-2 h-4 w-4" />
              Save
            </Button>
          </div>
        </header>
        <div className="flex-1 overflow-auto p-6">
          <div className="grid h-full grid-cols-1 items-start gap-6 lg:grid-cols-[300px_1fr] xl:grid-cols-[300px_1fr_300px]">
            {/* Left Panel: Prompt Library */}
            <Card className="h-full">
              <CardHeader>
                <CardTitle>Prompt Library</CardTitle>
                <CardDescription>Select a prompt to edit or create a new one.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                <Button variant="ghost" className="w-full justify-start bg-muted">
                  <FileText className="mr-2 h-4 w-4" /> Blog Post Outline
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <FileText className="mr-2 h-4 w-4" /> Summarize Text
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <FileText className="mr-2 h-4 w-4" /> Social Media Post
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <FileText className="mr-2 h-4 w-4" /> Question Generator
                </Button>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full bg-transparent">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  New Prompt
                </Button>
              </CardFooter>
            </Card>

            {/* Center Panel: Prompt Editor */}
            <div className="flex h-full flex-col gap-6">
              <Card className="flex-grow">
                <CardHeader>
                  <Input
                    defaultValue="Blog Post Outline"
                    className="text-2xl font-semibold leading-none tracking-tight border-0 shadow-none focus-visible:ring-0 p-0"
                  />
                  <Textarea
                    defaultValue="Generate a detailed outline for a blog post on the given topic."
                    className="text-sm text-muted-foreground border-0 shadow-none focus-visible:ring-0 p-0 resize-none"
                    rows={2}
                  />
                </CardHeader>
                <CardContent>
                  <Textarea
                    placeholder="Your prompt content goes here... Use {{variable}} for placeholders."
                    className="min-h-[400px] font-mono text-sm"
                    defaultValue={`As an expert content strategist, create a comprehensive outline for a blog post about "{{topic}}".

The outline should include:
- An engaging introduction with a hook.
- 3-5 main sections with descriptive sub-points.
- A concluding summary that reinforces the key message.

Reference context from @internal_style_guide.md when formulating the tone.`}
                  />
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Output Preview</CardTitle>
                  <CardDescription>A preview of the generated response will appear here.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="min-h-[150px] w-full rounded-md border border-dashed bg-muted p-4 text-center text-sm text-muted-foreground">
                    Run the prompt to see the output.
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Panel: Configuration & Context */}
            <div className="flex flex-col gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Parameters</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4">
                  <div className="grid gap-2">
                    <label htmlFor="topic" className="text-sm font-medium">
                      topic
                    </label>
                    <Input id="topic" placeholder="e.g., 'The Future of AI'" />
                  </div>
                  <Button variant="outline" size="sm">
                    <SlidersHorizontal className="mr-2 h-4 w-4" />
                    Model Settings
                  </Button>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Context</CardTitle>
                  <CardDescription>Provide context from various sources.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-3">
                  <div className="flex items-center gap-3 rounded-lg border p-3">
                    <UploadCloud className="h-5 w-5 text-muted-foreground" />
                    <div className="flex-1">
                      <p className="font-medium">Uploaded Files</p>
                      <p className="text-xs text-muted-foreground">internal_style_guide.md</p>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <PlusCircle className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex items-center gap-3 rounded-lg border p-3">
                    <Globe className="h-5 w-5 text-muted-foreground" />
                    <div className="flex-1">
                      <p className="font-medium">Web Sources</p>
                      <p className="text-xs text-muted-foreground">No sources added</p>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <PlusCircle className="h-4 w-4" />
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
