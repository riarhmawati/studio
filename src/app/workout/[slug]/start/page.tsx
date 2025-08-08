import { notFound } from "next/navigation";
import Link from 'next/link';
import { WORKOUT_DATA } from "@/lib/data";
import { WorkoutPlayer } from "@/components/workout-player";
import { Button } from '@/components/ui/button';
import { ArrowLeft } from "lucide-react";
import { Icons } from "@/components/icons";

export function generateStaticParams() {
  return WORKOUT_DATA.map((category) => ({
    slug: category.slug,
  }));
}

export default function WorkoutStartPage({
  params,
}: {
  params: { slug: string };
}) {
  const category = WORKOUT_DATA.find((cat) => cat.slug === params.slug);

  if (!category) {
    notFound();
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-gradient-to-br from-background to-secondary/30">
        <header className="sticky top-0 z-40 w-full bg-transparent">
        <div className="container flex h-14 items-center">
          <Button variant="ghost" size="sm" asChild>
            <Link href={`/workout/${category.slug}`} className="mr-6 flex items-center space-x-2">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Exercises</span>
            </Link>
          </Button>
           <Link href="/" className="flex items-center space-x-2">
            <Icons.logo className="h-6 w-6 text-primary" />
          </Link>
        </div>
      </header>
       <main className="flex-1 flex items-center justify-center p-4">
        <WorkoutPlayer category={category} />
      </main>
    </div>
  );
}
