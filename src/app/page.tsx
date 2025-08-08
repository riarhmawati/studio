import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { WORKOUT_DATA } from "@/lib/data";
import { HealthTipGenerator } from "@/components/health-tip-generator";
import { Icons } from "@/components/icons";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Icons.logo className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline sm:inline-block">
              PediMotion
            </span>
          </Link>
        </div>
      </header>
      <main className="flex-1">
        <section className="space-y-6 pb-12 pt-10 md:pt-16 lg:pt-20">
          <div className="container flex max-w-5xl flex-col items-center gap-4 text-center">
            <h1 className="font-headline text-4xl font-bold sm:text-5xl md:text-6xl lg:text-7xl">
              Unlock Your Foot's Potential
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground sm:text-xl">
              Strengthen your foundation with guided exercises for mobility,
              alignment, and overall foot health.
            </p>
          </div>
        </section>

        <section id="categories" className="container space-y-8">
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <h2 className="font-headline text-3xl font-bold leading-tight tracking-tighter md:text-4xl">
              Mobility Categories
            </h2>
            <p className="mt-2 max-w-xl text-lg text-muted-foreground">
              Choose a category to begin your journey to healthier, more
              resilient feet.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WORKOUT_DATA.map((category) => (
              <Link key={category.slug} href={`/workout/${category.slug}`} passHref>
                <Card className="flex h-full transform flex-col transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl">
                  <CardHeader>
                    <div className="mb-4 text-5xl">{category.emoji}</div>
                    <CardTitle className="font-headline">{category.name}</CardTitle>
                    <CardDescription>{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto flex items-center font-semibold text-primary">
                    Start Session <ArrowRight className="ml-2 h-4 w-4" />
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        <section
          id="ai-coach"
          className="container space-y-8 py-16 md:py-24 lg:py-32"
        >
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <h2 className="font-headline text-3xl font-bold leading-tight tracking-tighter md:text-4xl">
              AI-Powered Health Tips
            </h2>
            <p className="mt-2 max-w-xl text-lg text-muted-foreground">
              Get personalized foot health advice from our AI coach based on
              your progress.
            </p>
          </div>
          <div className="mx-auto max-w-2xl">
            <HealthTipGenerator />
          </div>
        </section>
      </main>
      <footer className="py-6 md:px-8 md:py-0">
        <div className="container flex flex-col items-center justify-center gap-4 md:h-24 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground">
            Built by PediMotion. The source code is available on GitHub.
          </p>
        </div>
      </footer>
    </div>
  );
}
