import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Roadmap } from "@/components/roadmap";
import { AiTutor } from "@/components/ai-tutor";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-image");

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[60vh] min-h-[450px] w-full flex items-center justify-center">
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
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-primary-foreground p-4">
            <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter">
              CyberGuard Learn
            </h1>
            <p className="mt-4 max-w-2xl text-lg md:text-xl text-muted-foreground">
              আপনার সাইবার সিকিউরিটি শেখার পার্সোনাল গাইড। ধাপে ধাপে শিখুন, সুরক্ষিত থাকুন।
            </p>
            <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
              <a href="#roadmap">
                রোডম্যাপ দেখুন <ArrowDown className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </section>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-16 md:py-24 space-y-24">
          <div id="roadmap">
            <Roadmap />
          </div>
          <Separator className="my-12 bg-border/50" />
          <AiTutor />
        </div>
      </main>
      <Footer />
    </div>
  );
}
