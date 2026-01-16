"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getLearningPlan } from "@/app/actions";
import type { PersonalizedLearningPlanOutput } from "@/ai/flows/personalized-learning-plan";
import { useToast } from "@/hooks/use-toast";
import { Bot, Code, Loader2, Sparkles } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "./ui/skeleton";

const formSchema = z.object({
  pythonCode: z.string().min(10, "অনুগ্রহ করে কিছু পাইথন কোড লিখুন।"),
  studentLevel: z.enum(["beginner", "intermediate", "advanced"]),
  recentTasks: z.string().optional(),
});

export function AiTutor() {
  const [result, setResult] = useState<PersonalizedLearningPlanOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      pythonCode: "",
      studentLevel: "beginner",
      recentTasks: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    const response = await getLearningPlan(values);
    setIsLoading(false);

    if (response.success && response.data) {
      setResult(response.data);
    } else {
      toast({
        variant: "destructive",
        title: "ত্রুটি হয়েছে",
        description: response.error || "AI প্ল্যান তৈরি করতে পারেনি।",
      });
    }
  }

  return (
    <div className="space-y-12">
      <div className="text-center">
        <h2 className="font-headline text-3xl md:text-4xl font-bold">
          AI Personal Tutor
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
          আপনার পাইথন কোড এখানে দিন এবং পার্সোনালাইজড স্টাডি প্ল্যান, কোড সাজেশন এবং কার্যকরী টিপস পান।
        </p>
      </div>

      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot />
            আপনার কোড চেক করুন
          </CardTitle>
          <CardDescription>
            নিচের ফর্মটি পূরণ করুন এবং আপনার জন্য তৈরি করা বিশেষ প্ল্যান পান।
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="pythonCode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>পাইথন কোড</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="আপনার পাইথন কোড এখানে পেস্ট করুন..."
                        className="font-code min-h-[200px] bg-background"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField
                  control={form.control}
                  name="studentLevel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>আপনার লেভেল</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="আপনার বর্তমান দক্ষতা নির্বাচন করুন" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="beginner">Beginner (শুরু)</SelectItem>
                          <SelectItem value="intermediate">Intermediate (মধ্যম)</SelectItem>
                          <SelectItem value="advanced">Advanced (উন্নত)</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="recentTasks"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>পূর্ববর্তী টাস্ক (ঐচ্ছিক)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="সম্প্রতি কোন বিষয় নিয়ে কাজ করেছেন?"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" disabled={isLoading} className="w-full md:w-auto">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    প্ল্যান তৈরি হচ্ছে...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    লার্নিং প্ল্যান জেনারেট করুন
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {(isLoading || result) && (
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-headline font-bold text-center mb-6">আপনার পার্সোনালাইজড প্ল্যান</h3>
          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-10 w-1/3 mx-auto" />
              <Skeleton className="h-40 w-full" />
              <Skeleton className="h-40 w-full" />
            </div>
          ) : result && (
            <Tabs defaultValue="studyPlan" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="studyPlan">স্টাডি প্ল্যান</TabsTrigger>
                <TabsTrigger value="codeSuggestions">কোড সাজেশন</TabsTrigger>
                <TabsTrigger value="scheduleTips">শিডিউল টিপস</TabsTrigger>
              </TabsList>
              <TabsContent value="studyPlan">
                <Card>
                  <CardHeader>
                    <CardTitle>আপনার স্টাডি প্ল্যান</CardTitle>
                  </CardHeader>
                  <CardContent className="prose prose-invert max-w-none whitespace-pre-wrap">
                    {result.studyPlan}
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="codeSuggestions">
                <Card>
                  <CardHeader>
                    <CardTitle>কোড সাজেশন</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <pre className="bg-background p-4 rounded-md overflow-x-auto"><code className="font-code">{result.codeSuggestions}</code></pre>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="scheduleTips">
                <Card>
                  <CardHeader>
                    <CardTitle>লার্নিং শিডিউল টিপস</CardTitle>
                  </CardHeader>
                  <CardContent className="prose prose-invert max-w-none whitespace-pre-wrap">
                    {result.learningScheduleTips}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          )}
        </div>
      )}
    </div>
  );
}
