import { roadmapData } from "@/lib/roadmap-data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "./ui/badge";
import { CheckCircle2, Youtube } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

export function Roadmap() {
  return (
    <div className="space-y-12">
      <div className="text-center">
        <h2 className="font-headline text-3xl md:text-4xl font-bold">
          আপনার ৬-৮ মাসের রোডম্যাপ
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
          কলেজ ১ম বর্ষের একজন শিক্ষার্থীর জন্য যার 4GB RAM ল্যাপটপ আছে, তার জন্য একটি বাস্তবসম্মত প্ল্যান।
        </p>
      </div>
      <Accordion type="single" collapsible defaultValue="step-1" className="w-full max-w-4xl mx-auto">
        {roadmapData.map((step) => (
          <AccordionItem value={step.id} key={step.id}>
            <AccordionTrigger className="text-left">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <step.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-headline text-lg font-semibold">{step.title}</h3>
                  <Badge variant="outline" className="mt-1">{step.duration}</Badge>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="pl-14 pt-4 border-l-2 border-dashed border-primary/20 ml-5">
                <p className="text-muted-foreground mb-6 -mt-4">{step.description}</p>
                <div className="space-y-6">
                  {step.tasks.map((task, taskIndex) => (
                    <Card key={taskIndex} className="bg-card/50">
                      <CardHeader>
                        <CardTitle className="text-base font-semibold flex items-center gap-2">
                          <CheckCircle2 className="h-5 w-5 text-accent" />
                          {task.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        {task.description && <p className="mb-4 text-sm text-muted-foreground">{task.description}</p>}
                        {task.code && (
                            <pre className="bg-background p-3 rounded-md overflow-x-auto mb-4"><code className="font-code text-sm">{task.code}</code></pre>
                        )}
                        {task.resources && (
                          <div className="space-y-2">
                            <h4 className="text-sm font-semibold">রিসোর্স:</h4>
                            <div className="flex flex-col sm:flex-row gap-2">
                            {task.resources.map((resource, resourceIndex) => (
                              <Button asChild key={resourceIndex} variant="outline" size="sm">
                                <Link href={resource.url} target="_blank" rel="noopener noreferrer">
                                  {resource.icon && <resource.icon className="mr-2 h-4 w-4" />}
                                  {resource.label}
                                </Link>
                              </Button>
                            ))}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
