"use server";

import { generateHealthTip } from "@/ai/flows/generate-health-tip";
import { z } from "zod";

const FormSchema = z.object({
  workoutCategory: z.string(),
  progressStatus: z.string(),
});

type State = {
  healthTip?: string;
  error?: string;
};

export async function generateHealthTipAction(
  prevState: State,
  formData: FormData
): Promise<State> {
  try {
    const parsed = FormSchema.safeParse({
      workoutCategory: formData.get("workoutCategory"),
      progressStatus: formData.get("progressStatus"),
    });

    if (!parsed.success) {
      return { error: "Invalid input." };
    }

    const result = await generateHealthTip(parsed.data);

    if (result.healthTip) {
      return { healthTip: result.healthTip };
    } else {
      return { error: "Could not generate a tip. Please try again." };
    }
  } catch (e) {
    console.error(e);
    return { error: "An unexpected error occurred. Please try again later." };
  }
}
