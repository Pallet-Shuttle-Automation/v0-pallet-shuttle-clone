import type { Metadata } from "next"
import Link from "next/link"
import type { ReactNode } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Manual | Simulation",
  description: "Step-by-step manual for creating, publishing and showing presentations on OpenSim screens.",
  robots: { index: false, follow: false },
}

type Section = { id: string; title: string; steps?: ReactNode[]; body?: ReactNode }

function Code({ children }: { children: ReactNode }) {
  return <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground">{children}</code>
}

function Ui({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-foreground">{children}</strong>
}

const SECTIONS: Section[] = [
  {
    id: "sign-in",
    title: "Sign in",
    steps: [
      <>Go to <Code>/simulation</Code>. You&apos;ll be sent to the login page first.</>,
      <>Enter the team password and press <Ui>Unlock Command Center</Ui>. You stay signed in on that browser until you press <Ui>Sign out</Ui> in the Command Center.</>,
      <>Ask an admin if you need the password. It is set in the project&apos;s environment variables, not in the code.</>,
    ],
  },
  {
    id: "generate",
    title: "Create a presentation with AI",
    steps: [
      <>From the Command Center, press <Ui>Slideshow Converter</Ui>.</>,
      <>In the <Ui>Brief</Ui> box, describe the presentation: who it&apos;s for, the main points, and what you want them to do next. The more specific, the better.</>,
      <>Choose the number of slides (6, 8, 10 or 12) and press <Ui>Generate presentation</Ui>.</>,
      <>The editor opens straight away. The AI plans an outline first, then writes the slides one at a time. You can watch them appear, or leave the page. The work keeps going in the background.</>,
      <>When it&apos;s done, the deck is saved as a <Ui>Draft</Ui>. Check it over, then publish it (see below).</>,
    ],
  },
  {
    id: "upload",
    title: "Create a presentation from files",
    steps: [
      <>On the Slideshow Converter, type a name under <Ui>New presentation folder</Ui> (for example &ldquo;Triumph Simulation&rdquo;) and create it.</>,
      <>Drag files onto <Ui>Drop PowerPoint, image or video files</Ui>, or press <Ui>Choose files</Ui>. Supported: <Code>.pptx</Code>, images, and MP4, WebM or MOV video.</>,
      <>PowerPoint files are converted page by page into slides. Images and videos each become one slide.</>,
      <>Add more files at any time with <Ui>Add slides</Ui>.</>,
    ],
  },
  {
    id: "edit",
    title: "Edit the slideshow",
    steps: [
      <>Drag slide thumbnails to reorder them. Use the trash icon on a thumbnail to remove that slide.</>,
      <>Under <Ui>Slideshow settings</Ui>, set the <Ui>Name</Ui>, <Ui>Seconds per slide</Ui> (2–600), <Ui>Transition</Ui> (Fade, Slide in or Zoom) and <Ui>Screen shape</Ui>.</>,
      <>Changes save automatically when you leave a field.</>,
      <>Editing is locked while the AI is still writing slides. Wait for it to finish.</>,
    ],
  },
  {
    id: "publish",
    title: "Publish",
    steps: [
      <>New presentations start as <Ui>Draft</Ui>. A draft is only visible to people who are signed in.</>,
      <>Press <Ui>Publish</Ui> so anyone with the viewer link can see it, including avatars in OpenSim.</>,
      <>Press <Ui>Unpublish</Ui> to hide it again. The link stays the same, so you don&apos;t need to update your screens.</>,
      <>Use <Ui>Open viewer</Ui> to preview exactly what the screen will show.</>,
    ],
  },
  {
    id: "opensim",
    title: "Show it on an OpenSim screen",
    steps: [
      <>Press <Ui>Copy viewer URL</Ui> in the editor or on the presentation&apos;s card.</>,
      <>In OpenSim, select the screen prim, open the <Ui>Media</Ui> tab for the face you want, and paste the URL as the home page.</>,
      <>Set the media size to match the screen shape, e.g. <Code>1024 × 576</Code> for 16:9.</>,
      <>Avatars can click the arrows on the screen to flip slides, or let it cycle on its own.</>,
    ],
  },
  {
    id: "options",
    title: "Viewer URL options",
    body: (
      <div className="overflow-hidden rounded-lg border border-border">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted text-foreground">
            <tr>
              <th scope="col" className="px-4 py-2 font-semibold">Add to URL</th>
              <th scope="col" className="px-4 py-2 font-semibold">What it does</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border text-muted-foreground">
            <tr>
              <td className="px-4 py-2"><Code>?slide=3</Code></td>
              <td className="px-4 py-2">Start on slide 3</td>
            </tr>
            <tr>
              <td className="px-4 py-2"><Code>?auto=0</Code></td>
              <td className="px-4 py-2">Turn off automatic cycling</td>
            </tr>
            <tr>
              <td className="px-4 py-2"><Code>?sound=1</Code></td>
              <td className="px-4 py-2">Play video slides with sound</td>
            </tr>
          </tbody>
        </table>
        <p className="border-t border-border px-4 py-3 text-sm text-muted-foreground">
          Combine options with <Code>&amp;</Code>, e.g. <Code>?slide=2&amp;auto=0</Code>.
        </p>
      </div>
    ),
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    body: (
      <dl className="flex flex-col gap-4">
        {[
          ["The screen in OpenSim is blank or says not found", "The presentation is probably still a Draft. Open it and press Publish."],
          ["AI generation failed partway", "The slides written so far are kept. Delete them or add more by hand, or start a new brief."],
          ["Slides look stretched on the screen", "Make the Screen shape setting match the prim's media size."],
          ["Videos have no sound", "Videos start muted. Add ?sound=1 to the viewer URL."],
          ["I deleted a folder by mistake", "Deleting is permanent and removes all of its slides. Re-create it from the source files."],
        ].map(([q, a]) => (
          <div key={q} className="flex flex-col gap-1">
            <dt className="font-semibold text-foreground">{q}</dt>
            <dd className="leading-relaxed text-muted-foreground">{a}</dd>
          </div>
        ))}
      </dl>
    ),
  },
]

export default function SimulationGuidePage() {
  return (
    <>
      <Header />
      <main className="bg-background">
        <div className="container mx-auto flex flex-col gap-10 px-4 py-10 sm:py-14">
          <div className="flex flex-col gap-3">
            <Link
              href="/simulation"
              className="inline-flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-4" aria-hidden="true" /> Command Center
            </Link>
            <h1 className="text-3xl font-bold text-foreground text-balance sm:text-4xl">Presentation Manual</h1>
            <p className="max-w-2xl leading-relaxed text-muted-foreground text-pretty">
              How to build a presentation with AI or from your own files, publish it, and put it on a screen in
              the OpenSim warehouse.
            </p>
          </div>

          <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
            <nav aria-label="Manual contents" className="lg:sticky lg:top-24 lg:w-64 lg:shrink-0">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Contents</p>
              <ol className="flex flex-col gap-1 border-l border-border">
                {SECTIONS.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="-ml-px block border-l-2 border-transparent py-1 pl-4 text-sm text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="flex min-w-0 max-w-3xl flex-1 flex-col gap-12">
              {SECTIONS.map((s) => (
                <section key={s.id} id={s.id} aria-labelledby={`${s.id}-heading`} className="flex scroll-mt-24 flex-col gap-4">
                  <h2 id={`${s.id}-heading`} className="text-2xl font-bold text-foreground text-balance">
                    {s.title}
                  </h2>
                  {s.steps && (
                    <ol className="flex flex-col gap-3">
                      {s.steps.map((step, i) => (
                        <li key={i} className="flex gap-4">
                          <span
                            aria-hidden="true"
                            className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-semibold text-accent-foreground"
                          >
                            {i + 1}
                          </span>
                          <p className="pt-0.5 leading-relaxed text-muted-foreground">{step}</p>
                        </li>
                      ))}
                    </ol>
                  )}
                  {s.body}
                </section>
              ))}

              <Link
                href="/simulation/slides"
                className="inline-flex w-fit items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
              >
                Open the Slideshow Converter <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
