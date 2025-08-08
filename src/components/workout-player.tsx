"use client";

import { useState, useEffect, useCallback } from "react";
import Link from 'next/link';
import type { Category, Exercise } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Play, Pause, RefreshCw, CheckCircle, Home } from "lucide-react";

const BREAK_DURATION = 5; // 5 second break

type WorkoutState = "idle" | "running" | "paused" | "break" | "finished";

export function WorkoutPlayer({ category }: { category: Category }) {
  const [workoutState, setWorkoutState] = useState<WorkoutState>("idle");
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);

  const currentExercise = category.exercises[currentExerciseIndex];

  const startWorkout = useCallback(() => {
    setWorkoutState("running");
    setSecondsLeft(category.exercises[0].duration);
    setCurrentExerciseIndex(0);
  }, [category.exercises]);

  const resetWorkout = useCallback(() => {
    setWorkoutState("idle");
    setCurrentExerciseIndex(0);
    setSecondsLeft(0);
  }, []);
  
  useEffect(() => {
    if (workoutState !== "running" && workoutState !== "break") return;

    if (secondsLeft === 0) {
      if (workoutState === 'break') {
        // Break finished, start next exercise
        const nextIndex = currentExerciseIndex + 1;
        setCurrentExerciseIndex(nextIndex);
        setSecondsLeft(category.exercises[nextIndex].duration);
        setWorkoutState("running");
      } else { // Exercise finished
        if (currentExerciseIndex < category.exercises.length - 1) {
          // Start break
          setWorkoutState("break");
          setSecondsLeft(BREAK_DURATION);
        } else {
          // Workout finished
          setWorkoutState("finished");
        }
      }
      return;
    }

    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft, workoutState, currentExerciseIndex, category.exercises]);

  const progressPercentage = workoutState === 'finished' ? 100 : ((currentExerciseIndex + (workoutState === 'running' ? (currentExercise.duration - secondsLeft) / currentExercise.duration : 0)) / category.exercises.length) * 100;

  const handlePauseResume = () => {
    setWorkoutState(workoutState === "running" ? "paused" : "running");
  };

  const renderContent = () => {
    if (workoutState === "finished") {
      return (
        <div className="text-center flex flex-col items-center">
          <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
          <h2 className="font-headline text-3xl font-bold">Workout Complete!</h2>
          <p className="text-muted-foreground mt-2">You've successfully completed the {category.name} session.</p>
          <div className="flex gap-4 mt-8">
            <Button onClick={resetWorkout} variant="outline">
              <RefreshCw className="mr-2 h-4 w-4" />
              Do it Again
            </Button>
            <Button asChild>
              <Link href="/">
                <Home className="mr-2 h-4 w-4" />
                Back to Categories
              </Link>
            </Button>
          </div>
        </div>
      );
    }
    
    if (workoutState === 'idle') {
      return (
         <div className="text-center flex flex-col items-center">
          <h2 className="font-headline text-3xl font-bold">Ready to start?</h2>
          <p className="text-muted-foreground mt-2">You are about to start the {category.name} session.</p>
           <Button onClick={startWorkout} size="lg" className="mt-8">
              <Play className="mr-2 h-5 w-5" />
              Start Workout
            </Button>
        </div>
      )
    }

    const displayExercise = workoutState === 'break' ? category.exercises[currentExerciseIndex + 1] : currentExercise;

    return (
      <>
        <CardHeader className="items-center text-center">
          <div className="mb-4 text-7xl">{displayExercise.icon}</div>
          <CardTitle className="font-headline text-4xl">
            {workoutState === 'break' ? 'Get Ready for...' : displayExercise.name}
          </CardTitle>
          {workoutState !== 'break' && <CardDescription>{displayExercise.description}</CardDescription>}
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6">
          <div className="font-mono text-6xl font-bold text-primary tabular-nums">
             {workoutState === 'break' ? 'Break' : 'Time'}: {String(secondsLeft).padStart(2, "0")}
          </div>

          <div className="w-full space-y-2">
            <Progress value={progressPercentage} className="h-4" />
            <p className="text-sm text-muted-foreground text-center">Exercise {currentExerciseIndex + 1} of {category.exercises.length}</p>
          </div>

          <div className="flex items-center justify-center gap-4 mt-4">
            <Button onClick={handlePauseResume} size="lg" variant="outline" className="w-32">
              {workoutState === "running" || workoutState === 'break' ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
              {workoutState === "running" || workoutState === 'break' ? "Pause" : "Resume"}
            </Button>
            <Button onClick={resetWorkout} size="lg" variant="secondary" className="w-32">
              <RefreshCw className="mr-2 h-4 w-4" />
              Reset
            </Button>
          </div>
        </CardContent>
      </>
    );
  };
  
  return (
    <Card className="w-full max-w-2xl mx-auto shadow-xl border-none sm:border-solid bg-transparent sm:bg-card sm:border">
      {renderContent()}
    </Card>
  );
}
