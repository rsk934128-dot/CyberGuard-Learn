'use server';

/**
 * @fileOverview Personalized learning plan and code suggestions flow.
 *
 * - personalizedLearningPlan - A function that generates a personalized study plan and code suggestions.
 * - PersonalizedLearningPlanInput - The input type for the personalizedLearningPlan function.
 * - PersonalizedLearningPlanOutput - The return type for the personalizedLearningPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedLearningPlanInputSchema = z.object({
  pythonCode: z
    .string()
    .describe('The Python code the student is working on.'),
  studentLevel: z
    .string()
    .describe('The student\s current skill level (e.g., beginner, intermediate).'),
  recentTasks: z
    .string()
    .optional()
    .describe('A description of the students recent progress on previous coding tasks.'),
});
export type PersonalizedLearningPlanInput = z.infer<typeof PersonalizedLearningPlanInputSchema>;

const PersonalizedLearningPlanOutputSchema = z.object({
  studyPlan: z.string().describe('A personalized study plan for the student.'),
  codeSuggestions: z.string().describe('Code suggestions to fix bugs and improve the code.'),
  learningScheduleTips: z.string().describe('Tips for creating a more effective learning schedule based on progress.'),
});
export type PersonalizedLearningPlanOutput = z.infer<typeof PersonalizedLearningPlanOutputSchema>;

export async function personalizedLearningPlan(
  input: PersonalizedLearningPlanInput
): Promise<PersonalizedLearningPlanOutput> {
  return personalizedLearningPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedLearningPlanPrompt',
  input: {schema: PersonalizedLearningPlanInputSchema},
  output: {schema: PersonalizedLearningPlanOutputSchema},
  prompt: `You are an AI assistant designed to provide personalized learning plans and code suggestions for Python students.

  Based on the student's current skill level ({{{studentLevel}}}), their recent progress ({{{recentTasks}}}), and the Python code they are working on ({{pythonCode}}}), generate a personalized study plan, provide code suggestions to fix bugs and improve the code, and offer tips for creating a more effective learning schedule.

  Ensure that the study plan is tailored to the student's level and focuses on the specific areas where they need improvement.
  The code suggestions should be clear, concise, and easy to understand. Also provide helpful schedule tips that depend on the students current performance.

  Study Plan:
  {{output.studyPlan}}

  Code Suggestions:
  {{output.codeSuggestions}}

  Learning Schedule Tips:
  {{output.learningScheduleTips}}`,
});

const personalizedLearningPlanFlow = ai.defineFlow(
  {
    name: 'personalizedLearningPlanFlow',
    inputSchema: PersonalizedLearningPlanInputSchema,
    outputSchema: PersonalizedLearningPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
