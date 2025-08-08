import { notFound } from "next/navigation";
import Link from "next/link";
import { WORKOUT_DATA } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, PlayCircle } from "lucide-react";
import { Icons } from "@/components/icons";

export function generateStaticParams() {
  return WORKOUT_DATA.map((category) => ({
    slug: category.slug,
  }));
}

export default function WorkoutCategoryPage({
  params,
}: {
  params: { slug: string };
}) {
  const category = WORKOUT_DATA.find((cat) => cat.slug === params.slug);

  if (!category) {
    notFound();
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
       <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
           <Button variant="ghost" size="sm" asChild>
            <Link href="/" className="mr-6 flex items-center space-x-2">
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </Link>
          </Button>
          <Link href="/" className="flex items-center space-x-2">
            <Icons.logo className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline sm:inline-block">
              PediMotion
            </span>
          </Link>
        </div>
      </header>
      <main className="flex-1">
        <section className="space-y-6 pb-12 pt-10 md:pt-16 lg:pt-20">
          <div className="container flex max-w-4xl flex-col items-center gap-4 text-center">
            <div className="mb-4 text-6xl">{category.emoji}</div>
            <h1 className="font-headline text-4xl font-bold sm:text-5xl md:text-6xl">
              {category.name}
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground sm:text-xl">
              {category.description}
            </p>
          </div>
        </section>

        <section className="container max-w-4xl pb-16">
          <div className="space-y-8">
            <div className="text-center">
              <Button size="lg" asChild className="bg-accent hover:bg-accent/90">
                <Link href={`/workout/${category.slug}/start`}>
                  <PlayCircle className="mr-2 h-5 w-5" />
                  Start Guided Workout
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {category.exercises.map((exercise) => (
                <Card key={exercise.name}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <CardTitle className="font-headline text-xl">
                          {exercise.name}
                        </CardTitle>
                        <p className="text-muted-foreground">{exercise.description}</p>
                      </div>
                      <div className="text-4xl ml-4">{exercise.icon}</div>
                    </div>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Duration: {exercise.duration}s</span>
                    <Badge variant={exercise.difficulty === 'Beginner' ? 'secondary' : exercise.difficulty === 'Intermediate' ? 'default' : 'destructive'}>{exercise.difficulty}</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
