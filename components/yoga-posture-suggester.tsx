"use client"

import { useMemo, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, Brain, CheckCircle2, ClipboardList, FolderOpen, MessageCircle, Search, Sparkles, Users } from "lucide-react"

interface StudyOutput {
  id: string
  title: string
  type: "summary" | "exercise-answers" | "custom-exercise"
  updatedAt: string
  preview: string
}

interface Chapter {
  id: string
  name: string
  pages: number
  uploads: number
  outputs: StudyOutput[]
}

interface Book {
  id: string
  title: string
  subject: string
  chapters: Chapter[]
}

interface StudentWorkspace {
  id: string
  name: string
  grade: string
  lastActive: string
  pendingTasks: number
  books: Book[]
}

const demoStudents: StudentWorkspace[] = [
  {
    id: "st-01",
    name: "Anaya Sharma",
    grade: "Class 9",
    lastActive: "Today, 7:45 PM",
    pendingTasks: 2,
    books: [
      {
        id: "book-sci-9",
        title: "NCERT Science",
        subject: "Science",
        chapters: [
          {
            id: "ch-motion",
            name: "Motion",
            pages: 18,
            uploads: 21,
            outputs: [
              {
                id: "out-sci-motion-summary",
                title: "Quick Revision Notes",
                type: "summary",
                updatedAt: "2h ago",
                preview: "Distance vs displacement, speed types, equations of motion, and numericals grouped by formula type.",
              },
              {
                id: "out-sci-motion-exercises",
                title: "Exercise Answers (Back of Chapter)",
                type: "exercise-answers",
                updatedAt: "1h ago",
                preview: "All solved with step-wise reasoning, units highlighted, and common mistakes marked in each long answer.",
              },
            ],
          },
          {
            id: "ch-force",
            name: "Force and Laws of Motion",
            pages: 16,
            uploads: 17,
            outputs: [
              {
                id: "out-sci-force-custom",
                title: "Custom Practice Set - Medium",
                type: "custom-exercise",
                updatedAt: "Yesterday",
                preview: "12 application-based problems with answers and hints grouped by Newton's laws.",
              },
            ],
          },
        ],
      },
      {
        id: "book-math-9",
        title: "RD Sharma Mathematics",
        subject: "Mathematics",
        chapters: [
          {
            id: "ch-polynomials",
            name: "Polynomials",
            pages: 24,
            uploads: 26,
            outputs: [
              {
                id: "out-math-poly-summary",
                title: "Formula + Concept Cheat Sheet",
                type: "summary",
                updatedAt: "Today",
                preview: "Remainder theorem, factor theorem, and zeroes linked to solved examples in one compact note.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "st-02",
    name: "Vihaan Mehta",
    grade: "Class 10",
    lastActive: "Yesterday",
    pendingTasks: 1,
    books: [
      {
        id: "book-social-10",
        title: "History India & Contemporary World",
        subject: "Social Science",
        chapters: [
          {
            id: "ch-nationalism",
            name: "Nationalism in India",
            pages: 22,
            uploads: 23,
            outputs: [
              {
                id: "out-hist-summary",
                title: "Timeline-Based Summary",
                type: "summary",
                updatedAt: "3h ago",
                preview: "Chronological events from 1915–1947 with cause-effect linkage for 5-mark answers.",
              },
              {
                id: "out-hist-custom",
                title: "Source-Based Practice Questions",
                type: "custom-exercise",
                updatedAt: "1h ago",
                preview: "8 CBSE-style source questions curated from chapter themes with model answers.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "st-03",
    name: "Ishita Verma",
    grade: "Class 8",
    lastActive: "2 days ago",
    pendingTasks: 0,
    books: [
      {
        id: "book-eng-8",
        title: "Honeydew English",
        subject: "English",
        chapters: [
          {
            id: "ch-tsunami",
            name: "The Tsunami",
            pages: 9,
            uploads: 10,
            outputs: [
              {
                id: "out-eng-answers",
                title: "Textbook Exercise Answers",
                type: "exercise-answers",
                updatedAt: "4 days ago",
                preview: "All comprehension answers rewritten in student-friendly language with key points bolded.",
              },
            ],
          },
        ],
      },
    ],
  },
]

const outputTypeMeta: Record<StudyOutput["type"], { label: string; icon: typeof Brain; badgeClass: string }> = {
  summary: {
    label: "Summary Notes",
    icon: Brain,
    badgeClass: "bg-blue-100 text-blue-700 border-blue-200",
  },
  "exercise-answers": {
    label: "Exercise Answers",
    icon: CheckCircle2,
    badgeClass: "bg-emerald-100 text-emerald-700 border-emerald-200",
  },
  "custom-exercise": {
    label: "Custom Practice",
    icon: ClipboardList,
    badgeClass: "bg-violet-100 text-violet-700 border-violet-200",
  },
}

export function YogaPostureSuggester() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeStudentId, setActiveStudentId] = useState(demoStudents[0]?.id ?? "")

  const filteredStudents = useMemo(() => {
    return demoStudents.filter((student) => {
      const query = searchQuery.toLowerCase().trim()
      if (!query) return true

      return (
        student.name.toLowerCase().includes(query) ||
        student.grade.toLowerCase().includes(query) ||
        student.books.some((book) =>
          book.title.toLowerCase().includes(query) || book.chapters.some((chapter) => chapter.name.toLowerCase().includes(query)),
        )
      )
    })
  }, [searchQuery])

  const activeStudent = filteredStudents.find((student) => student.id === activeStudentId) ?? filteredStudents[0]

  const stats = useMemo(() => {
    const studentCount = demoStudents.length
    const chapterCount = demoStudents.flatMap((student) => student.books.flatMap((book) => book.chapters)).length
    const uploadCount = demoStudents
      .flatMap((student) => student.books.flatMap((book) => book.chapters.map((chapter) => chapter.uploads)))
      .reduce((sum, uploads) => sum + uploads, 0)
    const outputCount = demoStudents
      .flatMap((student) => student.books.flatMap((book) => book.chapters.flatMap((chapter) => chapter.outputs)))
      .length

    return { studentCount, chapterCount, uploadCount, outputCount }
  }, [])

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
        <header className="rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-500 to-violet-500 p-5 text-white shadow-lg md:p-6">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-indigo-100">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm">Tutor Workspace Mobile</span>
            </div>
            <h1 className="text-2xl font-bold leading-tight md:text-3xl">Manage every student, chapter image, and AI output in one place</h1>
            <p className="max-w-3xl text-sm text-indigo-100 md:text-base">
              Built for your tuition workflow: upload chapter pages, generate chapter notes, solve end exercises, and store custom practice sets per student.
            </p>
          </div>
        </header>

        <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <Card className="rounded-xl p-3">
            <p className="text-xs text-muted-foreground">Students</p>
            <p className="mt-1 text-xl font-semibold">{stats.studentCount}</p>
          </Card>
          <Card className="rounded-xl p-3">
            <p className="text-xs text-muted-foreground">Chapters tracked</p>
            <p className="mt-1 text-xl font-semibold">{stats.chapterCount}</p>
          </Card>
          <Card className="rounded-xl p-3">
            <p className="text-xs text-muted-foreground">Page images</p>
            <p className="mt-1 text-xl font-semibold">{stats.uploadCount}</p>
          </Card>
          <Card className="rounded-xl p-3">
            <p className="text-xs text-muted-foreground">AI outputs saved</p>
            <p className="mt-1 text-xl font-semibold">{stats.outputCount}</p>
          </Card>
        </section>

        <Card className="rounded-2xl border-none p-4 shadow-sm md:p-5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search student, class, chapter, or book"
              className="pl-9"
            />
          </div>
        </Card>

        <div className="grid gap-4 md:grid-cols-[300px,1fr]">
          <Card className="h-[70vh] rounded-2xl p-0">
            <div className="border-b p-4">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Student Workspaces</h2>
            </div>
            <ScrollArea className="h-[calc(70vh-64px)]">
              <div className="space-y-2 p-3">
                {filteredStudents.length === 0 ? (
                  <Card className="rounded-xl border-dashed p-4 text-sm text-muted-foreground">No student matched your search.</Card>
                ) : (
                  filteredStudents.map((student) => (
                    <button
                      key={student.id}
                      onClick={() => setActiveStudentId(student.id)}
                      className={`w-full rounded-xl border p-3 text-left transition ${
                        activeStudent?.id === student.id
                          ? "border-indigo-200 bg-indigo-50"
                          : "border-border bg-white hover:border-indigo-100 hover:bg-indigo-50/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-medium">{student.name}</p>
                        <Badge variant="outline">{student.grade}</Badge>
                      </div>
                      <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                        <span>{student.lastActive}</span>
                        <span>{student.pendingTasks} pending</span>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </ScrollArea>
          </Card>

          <Card className="h-[70vh] rounded-2xl p-0">
            {!activeStudent ? (
              <div className="flex h-full items-center justify-center p-8 text-center text-muted-foreground">
                Select a student to view books, chapters, uploads, and saved AI responses.
              </div>
            ) : (
              <Tabs defaultValue="chapters" className="h-full">
                <div className="border-b p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold">{activeStudent.name}</h3>
                      <p className="text-sm text-muted-foreground">{activeStudent.grade} • Last active {activeStudent.lastActive}</p>
                    </div>
                    <Button size="sm">+ New Chapter Upload</Button>
                  </div>
                  <TabsList className="mt-4 grid w-full grid-cols-3">
                    <TabsTrigger value="chapters" className="gap-1">
                      <BookOpen className="h-4 w-4" /> Chapters
                    </TabsTrigger>
                    <TabsTrigger value="outputs" className="gap-1">
                      <FolderOpen className="h-4 w-4" /> Saved Outputs
                    </TabsTrigger>
                    <TabsTrigger value="chat" className="gap-1">
                      <MessageCircle className="h-4 w-4" /> Prompt Queue
                    </TabsTrigger>
                  </TabsList>
                </div>

                <TabsContent value="chapters" className="m-0 h-[calc(70vh-144px)]">
                  <ScrollArea className="h-full p-4">
                    <div className="space-y-3">
                      {activeStudent.books.map((book) => (
                        <Card key={book.id} className="rounded-xl p-4">
                          <div className="mb-3 flex items-center justify-between">
                            <div>
                              <p className="font-semibold">{book.title}</p>
                              <p className="text-xs text-muted-foreground">{book.subject}</p>
                            </div>
                            <Badge variant="outline">{book.chapters.length} chapters</Badge>
                          </div>
                          <div className="space-y-2">
                            {book.chapters.map((chapter) => (
                              <div key={chapter.id} className="rounded-lg border bg-slate-50 p-3">
                                <div className="flex items-center justify-between gap-3">
                                  <div>
                                    <p className="text-sm font-medium">{chapter.name}</p>
                                    <p className="text-xs text-muted-foreground">{chapter.pages} pages in textbook</p>
                                  </div>
                                  <Badge>{chapter.uploads} images</Badge>
                                </div>
                                <div className="mt-2 flex gap-2 text-xs">
                                  <Badge variant="outline">{chapter.outputs.length} outputs saved</Badge>
                                  <Badge variant="outline">Ready for Q&A</Badge>
                                </div>
                              </div>
                            ))}
                          </div>
                        </Card>
                      ))}
                    </div>
                  </ScrollArea>
                </TabsContent>

                <TabsContent value="outputs" className="m-0 h-[calc(70vh-144px)]">
                  <ScrollArea className="h-full p-4">
                    <div className="space-y-3">
                      {activeStudent.books.flatMap((book) => book.chapters.flatMap((chapter) => chapter.outputs)).map((output) => {
                        const meta = outputTypeMeta[output.type]
                        const Icon = meta.icon

                        return (
                          <Card key={output.id} className="rounded-xl p-4">
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex gap-3">
                                <div className="mt-0.5 rounded-lg bg-slate-100 p-2">
                                  <Icon className="h-4 w-4" />
                                </div>
                                <div>
                                  <p className="font-medium">{output.title}</p>
                                  <p className="mt-1 text-sm text-muted-foreground">{output.preview}</p>
                                  <p className="mt-2 text-xs text-muted-foreground">Updated {output.updatedAt}</p>
                                </div>
                              </div>
                              <Badge className={meta.badgeClass}>{meta.label}</Badge>
                            </div>
                          </Card>
                        )
                      })}
                    </div>
                  </ScrollArea>
                </TabsContent>

                <TabsContent value="chat" className="m-0 h-[calc(70vh-144px)]">
                  <div className="grid h-full place-items-center p-6">
                    <Card className="max-w-lg rounded-xl border-dashed p-6 text-center">
                      <Users className="mx-auto h-7 w-7 text-indigo-600" />
                      <h4 className="mt-3 font-semibold">Prompt queue for WhatsApp + GPT workflow</h4>
                      <p className="mt-2 text-sm text-muted-foreground">
                        Next step: connect WhatsApp chat import and an AI provider, then send one-click prompts for chapter summaries, exercise answers, and custom worksheets.
                      </p>
                      <Button className="mt-4" variant="outline">
                        Configure Integrations
                      </Button>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}
