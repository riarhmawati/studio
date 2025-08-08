"use client";

import * as React from "react";
import { useFormStatus } from "react-dom";
import { useActionState } from "react";
import { generateHealthTipAction } from "@/app/actions";
import { WORKOUT_DATA } from "@/lib/data";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Lightbulb, Loader2 } from "lucide-react";

const initialState = {
  healthTip: "",
  error: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-accent hover:bg-accent/90">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating Tip...
        </>
      ) : (
        "Get My Tip"
      )}
    </Button>
  );
}

export function HealthTipGenerator() {
  const [state, formAction] = useActionState(
    generateHealthTipAction,
    initialState
  );

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-center">Your Personal AI Coach</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="workout-category">Workout Category</Label>
            <Select name="workoutCategory" required>
              <SelectTrigger id="workout-category">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {WORKOUT_DATA.map((category) => (
                  <SelectItem key={category.slug} value={category.name}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="progress-status">My Progress Is...</Label>
            <Select name="progressStatus" defaultValue="moderate">
              <SelectTrigger id="progress-status">
                <SelectValue placeholder="Select your progress" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="slow">Slow</SelectItem>
                <SelectItem value="moderate">Moderate</SelectItem>
                <SelectItem value="fast">Fast</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <SubmitButton />
        </form>

        {(state?.healthTip || state?.error) && (
          <div className="mt-6">
            {state.healthTip && (
              <Card className="bg-secondary/50 border-primary/20">
                <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                  <Lightbulb className="h-6 w-6 text-primary" />
                  <CardTitle className="font-headline text-lg">Your Personalized Tip</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground">{state.healthTip}</p>
                </CardContent>
              </Card>
            )}
            {state.error && (
              <p className="text-destructive text-sm mt-2">{state.error}</p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
