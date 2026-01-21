import TypeDetectiveClient from '@/components/type-detective-client';
import { Button } from '@/components/ui/button';
import { CheckCircle, FileCode, ScanText, Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import imageData from '@/lib/placeholder-images.json';

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh] bg-background">
       <header className="px-4 lg:px-6 h-14 flex items-center fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-sm z-50 border-b">
        <Link href="#" className="flex items-center justify-center gap-2" prefetch={false}>
          <ScanText className="h-6 w-6 text-primary" />
          <span className="text-lg font-semibold">TypeDetective</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link href="#features" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
            Features
          </Link>
          <Link href="#analyzer" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
            Analyzer
          </Link>
          <Link href="/login" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
            Login
          </Link>
        </nav>
      </header>
      <main className="flex-1 pt-14">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-primary">
                    TypeDetective: AI Font Forensics
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Analyze raw font data to detect modifications, extract hidden text, and determine document context with the power of AI.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link
                      href="#analyzer"
                    >
                      Start Analyzing
                    </Link>
                  </Button>
                </div>
              </div>
              <Image
                src={imageData.landingHero.src}
                data-ai-hint={imageData.landingHero.hint}
                width={imageData.landingHero.width}
                height={imageData.landingHero.height}
                alt={imageData.landingHero.alt}
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
              />
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 bg-muted">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Uncover the Story Behind Your Fonts</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  TypeDetective provides a comprehensive suite of tools to perform deep forensic analysis on font files.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 sm:grid-cols-2 md:gap-12 lg:grid-cols-3">
              <div className="grid gap-4 text-center">
                 <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <FileCode className="h-8 w-8 text-primary" />
                 </div>
                <h3 className="text-xl font-bold">Modification Detection</h3>
                <p className="text-muted-foreground">
                  Determine if a font has been altered from its original state and get a detailed explanation.
                </p>
              </div>
              <div className="grid gap-4 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Search className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Text Extraction</h3>
                <p className="text-muted-foreground">
                  Scan and extract human-readable strings embedded within the font data.
                </p>
              </div>
              <div className="grid gap-4 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <CheckCircle className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Context Analysis</h3>
                <p className="text-muted-foreground">
                  Predict the type of document the font belongs to with a confidence score.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="analyzer" className="w-full py-12 md:py-24">
            <div className="container mx-auto p-4 md:p-8">
                <TypeDetectiveClient />
            </div>
        </section>

        <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
          <p className="text-xs text-muted-foreground">&copy; 2024 TypeDetective. All rights reserved.</p>
          <nav className="sm:ml-auto flex gap-4 sm:gap-6">
            <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
              Terms of Service
            </Link>
            <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
              Privacy
            </Link>
          </nav>
        </footer>
      </main>
    </div>
  );
}
