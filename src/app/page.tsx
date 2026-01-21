import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Roadmap } from "@/components/roadmap";
import { AiTutor } from "@/components/ai-tutor";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { ArrowDown, Bot, Code, Map } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-image");

  const features = [
    {
      icon: Map,
      title: "স্ট্রাকচার্ড রোডম্যাপ",
      description: "বেসিক নেটওয়ার্কিং থেকে শুরু করে অ্যাডভান্সড পাইথন প্রজেক্ট পর্যন্ত একটি ধাপে ধাপে সাজানো লার্নিং পাথ, যা আপনার শেখাকে সহজ করে তুলবে।",
    },
    {
      icon: Code,
      title: "হাতে-কলমে প্রজেক্ট",
      description: "বাস্তব জগতের সাথে সম্পর্কিত একাধিক প্রজেক্ট, যেমন রেজাল্ট ক্যালকুলেটর ও পাসওয়ার্ড চেকার, যা আপনার জ্ঞানকে প্রয়োগ করতে সাহায্য করবে।",
    },
    {
      icon: Bot,
      title: "AI পার্সোনাল টিউটর",
      description: "আপনার কোডে আটকে গেছেন? আমাদের AI টিউটরের কাছে কোড জমা দিন এবং ব্যক্তিগতভাবে স্টাডি প্ল্যান ও কোড সাজেশন পান।",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[70vh] min-h-[500px] w-full flex items-center justify-center">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-black/70" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-primary-foreground p-4">
            <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter">
              CyberGuard Learn
            </h1>
            <p className="mt-4 max-w-3xl text-lg md:text-xl text-muted-foreground">
              বাংলা ভাষায় পাইথন ও সাইবার সিকিউরিটি শেখার একটি আধুনিক ও ইন্টারেক্টিভ প্ল্যাটফর্ম। ধাপে ধাপে শিখুন, সুরক্ষিত থাকুন।
            </p>
            <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
              <a href="#roadmap">
                লার্নিং রোডম্যাপ দেখুন <ArrowDown className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </section>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-16 md:py-24 space-y-24">
          
          {/* Features Section */}
          <section id="features" className="space-y-12">
            <div className="text-center">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">
                আমাদের প্রধান বৈশিষ্ট্য
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
                কেন CyberGuard Learn আপনার সাইবার সিকিউরিটি শেখার সেরা সঙ্গী হতে পারে।
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card key={index} className="text-center bg-card/50 hover:bg-card transition-all hover:shadow-lg flex flex-col">
                    <CardHeader className="items-center">
                      <div className="p-4 bg-primary/10 rounded-full mb-4">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                      <CardTitle>{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>

          <Separator className="my-12 bg-border/50" />

          <div id="roadmap">
            <Roadmap />
          </div>
          
          <Separator className="my-12 bg-border/50" />

          <div id="ai-tutor">
            <AiTutor />
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}
