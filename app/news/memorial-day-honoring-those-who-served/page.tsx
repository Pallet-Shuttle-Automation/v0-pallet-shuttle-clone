import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight, ArrowLeft, Star, Flag, Heart } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export const metadata = {
  title: "Memorial Day: Honoring Those Who Served | Pallet Shuttle",
  description: "On Memorial Day, Pallet Shuttle honors the brave men and women who made the ultimate sacrifice for our freedom. We remember their courage, service, and dedication to our great nation.",
  keywords: "Memorial Day, veterans, military service, American heroes, freedom, sacrifice, patriotic, honor, remember",
}

export default function MemorialDayBlogPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative py-20 sm:py-28 md:py-36 text-white overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/blog/memorial-day-tribute.jpg"
              alt="American flags honoring fallen heroes on Memorial Day"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/70 to-slate-900/80" />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <Link href="/news" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors">
                <ArrowLeft className="w-4 h-4" />
                Back to News
              </Link>
              <div className="flex justify-center gap-2 mb-6">
                <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
                Memorial Day: Honoring Those Who Served
              </h1>
              <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Remembering the brave men and women who made the ultimate sacrifice for our freedom
              </p>
              <div className="flex items-center justify-center gap-4 text-white/70 text-sm">
                <span>May 26, 2025</span>
                <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
                <span>From the Pallet Shuttle Family</span>
              </div>
            </div>
          </div>
        </section>

        {/* Video Section */}
        <section className="py-12 sm:py-16 bg-slate-100 dark:bg-slate-800">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700">
                <iframe
                  src="https://player.vimeo.com/video/1195355592?h=&title=0&byline=0&portrait=0"
                  className="absolute inset-0 w-full h-full"
                  frameBorder="0"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  title="Pallet Shuttle Memorial Day Tribute"
                />
              </div>
              <p className="text-center text-muted-foreground text-sm mt-4 italic">
                A tribute to those who gave everything for our freedom
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12 sm:py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              
              {/* Opening Message */}
              <div className="text-center mb-16">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-red-600/10 rounded-full mb-6">
                  <Flag className="w-8 h-8 text-red-600" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">
                  A Moment of Remembrance
                </h2>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                  On this Memorial Day, the Pallet Shuttle family pauses to honor and remember the courageous men and women who laid down their lives in service to our nation. Their sacrifice is the foundation upon which our freedom stands.
                </p>
              </div>

              {/* Quote Section */}
              <div className="relative bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 rounded-2xl p-8 sm:p-12 mb-16 border border-slate-200 dark:border-slate-700">
                <div className="absolute top-4 left-4 text-6xl text-red-600/20 font-serif leading-none">&ldquo;</div>
                <blockquote className="relative z-10 text-center">
                  <p className="text-xl sm:text-2xl text-foreground font-medium italic mb-6 leading-relaxed">
                    Our flag does not fly because the wind moves it. It flies with the last breath of each soldier who died protecting it.
                  </p>
                  <footer className="text-muted-foreground">
                    &mdash; Unknown
                  </footer>
                </blockquote>
                <div className="absolute bottom-4 right-4 text-6xl text-red-600/20 font-serif leading-none rotate-180">&ldquo;</div>
              </div>

              {/* Three Pillars */}
              <div className="grid md:grid-cols-3 gap-6 mb-16">
                <div className="bg-card rounded-xl p-6 border border-border text-center">
                  <div className="w-12 h-12 bg-red-600/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-6 h-6 text-red-600" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">Honor</h3>
                  <p className="text-muted-foreground text-sm">
                    We honor those who served with unwavering courage and dedication, placing duty above self.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-6 border border-border text-center">
                  <div className="w-12 h-12 bg-white border-2 border-slate-300 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="w-6 h-6 text-slate-600 fill-slate-600" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">Remember</h3>
                  <p className="text-muted-foreground text-sm">
                    We remember the lives given so that future generations could live in freedom and peace.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-6 border border-border text-center">
                  <div className="w-12 h-12 bg-blue-600/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Flag className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">Gratitude</h3>
                  <p className="text-muted-foreground text-sm">
                    We express our deepest gratitude to the families who carry the weight of sacrifice every day.
                  </p>
                </div>
              </div>

              {/* The Meaning of Memorial Day */}
              <div className="mb-16">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6 text-center">
                  The True Meaning of Memorial Day
                </h2>
                <div className="prose prose-lg max-w-none text-muted-foreground">
                  <p className="mb-6">
                    Memorial Day is more than a long weekend or the unofficial start of summer. It is a solemn day of remembrance&mdash;a time to reflect on the profound sacrifice made by America&apos;s fallen heroes who gave their lives defending the values and freedoms we hold dear.
                  </p>
                  <p className="mb-6">
                    From the battlefields of the Revolutionary War to the distant shores of World War II, from the hills of Korea and jungles of Vietnam to the deserts of the Middle East, American service members have answered the call of duty with extraordinary bravery. They left behind families, dreams, and futures so that we might enjoy the blessings of liberty.
                  </p>
                  <p>
                    Today, we pause from our daily lives to acknowledge their sacrifice. We visit cemeteries, we place flags on graves, we observe moments of silence, and we share stories of those who served. In doing so, we ensure that their memory lives on and that their sacrifice was not in vain.
                  </p>
                </div>
              </div>

              {/* Veteran-Owned Pride */}
              <div className="bg-gradient-to-br from-red-50 via-white to-blue-50 dark:from-red-950/30 dark:via-slate-900 dark:to-blue-950/30 rounded-2xl p-8 sm:p-10 mb-16 border border-red-100 dark:border-red-900/30">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="flex-shrink-0">
                    <Image
                      src="/images/veteran-owned-badge.png"
                      alt="Veteran Owned Business Badge"
                      width={140}
                      height={140}
                      className="rounded-full"
                    />
                  </div>
                  <div className="text-center md:text-left">
                    <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3">
                      Proudly Veteran-Owned
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      As a veteran-owned company, Pallet Shuttle understands the values of service, dedication, and sacrifice. These principles are woven into the fabric of our organization and guide everything we do. We are honored to employ and support veterans in our workforce, and we remain committed to giving back to those who have served.
                    </p>
                    <p className="text-muted-foreground font-medium">
                      Thank you to all who have served and continue to serve our great nation.
                    </p>
                  </div>
                </div>
              </div>

              {/* Ways to Honor */}
              <div className="mb-16">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8 text-center">
                  Ways to Honor Their Memory
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-card rounded-xl p-5 border border-border">
                    <h4 className="font-semibold text-foreground mb-2">Observe the National Moment of Remembrance</h4>
                    <p className="text-muted-foreground text-sm">
                      At 3:00 PM local time on Memorial Day, pause for one minute to remember those who have died in service to our country.
                    </p>
                  </div>
                  <div className="bg-card rounded-xl p-5 border border-border">
                    <h4 className="font-semibold text-foreground mb-2">Visit a Veterans Memorial or Cemetery</h4>
                    <p className="text-muted-foreground text-sm">
                      Take time to visit a local memorial or cemetery and place flowers or flags on the graves of fallen service members.
                    </p>
                  </div>
                  <div className="bg-card rounded-xl p-5 border border-border">
                    <h4 className="font-semibold text-foreground mb-2">Support Veterans Organizations</h4>
                    <p className="text-muted-foreground text-sm">
                      Donate to or volunteer with organizations that support veterans and military families in your community.
                    </p>
                  </div>
                  <div className="bg-card rounded-xl p-5 border border-border">
                    <h4 className="font-semibold text-foreground mb-2">Share Their Stories</h4>
                    <p className="text-muted-foreground text-sm">
                      Talk with family members about relatives who served and share their stories to keep their memory alive for future generations.
                    </p>
                  </div>
                </div>
              </div>

              {/* Closing Message */}
              <div className="text-center bg-slate-900 text-white rounded-2xl p-8 sm:p-12">
                <div className="flex justify-center gap-3 mb-6">
                  <div className="w-8 h-12 bg-red-600 rounded-sm" />
                  <div className="w-8 h-12 bg-white rounded-sm" />
                  <div className="w-8 h-12 bg-blue-600 rounded-sm" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                  Forever Grateful
                </h2>
                <p className="text-white/80 text-lg mb-6 max-w-2xl mx-auto">
                  From everyone at Pallet Shuttle, we extend our heartfelt gratitude to the fallen heroes and their families. Your sacrifice will never be forgotten. May we always strive to be worthy of the freedom you secured for us.
                </p>
                <p className="text-white/60 italic">
                  &ldquo;All gave some. Some gave all.&rdquo;
                </p>
              </div>

              {/* Back to News */}
              <div className="mt-12 text-center">
                <Link href="/news">
                  <Button variant="outline" size="lg" className="gap-2">
                    <ArrowLeft className="w-4 h-4" />
                    Back to All News
                  </Button>
                </Link>
              </div>

            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
