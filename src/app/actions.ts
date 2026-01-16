
'use server';

import { personalizedLearningPlan, type PersonalizedLearningPlanInput, type PersonalizedLearningPlanOutput } from "@/ai/flows/personalized-learning-plan";

export async function getLearningPlan(input: PersonalizedLearningPlanInput): Promise<{
    success: boolean;
    data?: PersonalizedLearningPlanOutput;
    error?: string;
}> {
    try {
        const output = await personalizedLearningPlan(input);
        return { success: true, data: output };
    } catch (e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
        return { success: false, error: `AI generation failed: ${errorMessage}` };
    }
}
