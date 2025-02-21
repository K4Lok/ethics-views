import { Brain, ArrowRight, Lightbulb, BookOpen, Users, Sparkles, MessageSquare, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { Card } from '@/components/ui/card';

export default function Home() {
  return (
    <>
    <SiteHeader />
    <main className="min-h-[calc(100vh-4rem)] bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none [mask-image:radial-gradient(white,transparent_85%)]" />
      
      <div className="container mx-auto px-4 py-32">
        <div className="flex flex-col items-center justify-center text-center space-y-8">
          {/* Hero Section */}
          <div className="space-y-6 max-w-5xl mx-auto mb-32">
            <h1 className="text-6xl font-bold tracking-tight">
              Explore Your Ethical Side with
              <span className="block mt-2 text-7xl bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary/80 to-primary/60 font-extrabold">
                Ethics Views
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-[800px] mx-auto leading-relaxed">
              Engage in thought-provoking moral dilemmas and uncover the ethical principles that shape your decisions.
            </p>
            <div className="flex items-center justify-center mt-8">
              <Button
                asChild 
                size="lg"
                className="text-lg px-12 py-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <Link href="/moral-compass">
                  <span className="flex items-center">
                    Discover Your Morality
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </Button>
            </div>
          </div>

          {/* About Section */}
          <div className="w-full py-32 bg-primary/5 -mx-4 px-4">
          <Card className="p-12 max-w-4xl mx-auto backdrop-blur-sm bg-card/95 border-2 shadow-lg">
            <div className="flex items-center justify-center mb-6">
              <Lightbulb className="h-12 w-12 text-primary" />
            </div>
            <h2 className="text-3xl font-bold mb-6">What Is Ethics Views?</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Ethics Views is an interactive platform designed to challenge and refine your ethical perspective. 
              Explore real-world moral dilemmas, understand the philosophical theories behind your choices, 
              and expand your knowledge with key ethical concepts.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex flex-col items-center p-4 rounded-lg bg-primary/5">
                <BookOpen className="h-8 w-8 text-primary mb-3" />
                <h3 className="font-bold mb-2">Pre-Generated Dilemmas</h3>
                <p className="text-sm text-muted-foreground text-center">
                  Explore a collection of curated ethical dilemmas designed to spark reflection and debate.
                </p>
              </div>
              <div className="flex flex-col items-center p-4 rounded-lg bg-primary/5">
                <MessageSquare className="h-8 w-8 text-primary mb-3" />
                <h3 className="font-bold mb-2">Instant Ethical Analysis</h3>
                <p className="text-sm text-muted-foreground text-center">
                  See which ethical school of thought your choices align with and why.
                </p>
              </div>
              <div className="flex flex-col items-center p-4 rounded-lg bg-primary/5">
                <Sparkles className="h-8 w-8 text-primary mb-3" />
                <h3 className="font-bold mb-2">Interactive Theories</h3>
                <p className="text-sm text-muted-foreground text-center">
                  Hover over key terms for instant explanations and explore philosophical frameworks.
                </p>
              </div>
            </div>
          </Card></div>

          {/* How It Works Section */}
          <div className="w-full py-32">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/50 rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-200" />
              <Link href="/dilemmas" className="relative block h-full">
                <div className="flex flex-col h-full p-8 bg-card/95 backdrop-blur-sm rounded-lg border-2 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                  <h3 className="text-2xl font-bold tracking-tight mb-2 group-hover:text-primary transition-colors">001 DILEMMAS</h3>
                  <p className="text-muted-foreground">
                    Engage with thought-provoking moral scenarios and make your choices.
                  </p>
                </div>
              </Link>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/50 rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-200" />
              <Link href="/theories" className="relative block h-full">
                <div className="flex flex-col h-full p-8 bg-card/95 backdrop-blur-sm rounded-lg border-2 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                  <h3 className="text-2xl font-bold tracking-tight mb-2 group-hover:text-primary transition-colors">002 THEORIES</h3>
                  <p className="text-muted-foreground">
                    Learn about different ethical frameworks and their principles.
                  </p>
                </div>
              </Link>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/50 rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-200" />
              <Link href="/vocabulary" className="relative block h-full">
                <div className="flex flex-col h-full p-8 bg-card/95 backdrop-blur-sm rounded-lg border-2 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                  <h3 className="text-2xl font-bold tracking-tight mb-2 group-hover:text-primary transition-colors">003 VOCABULARY</h3>
                  <p className="text-muted-foreground">
                    Explore key terms and concepts in moral philosophy.
                  </p>
                </div>
              </Link>
            </div>
          </div></div>

          {/* Why Choose Ethics Views */}
          <div className="w-full py-32 bg-primary/5 -mx-4 px-4">
          <Card className="p-12 max-w-4xl mx-auto backdrop-blur-sm bg-card/95 border-2 shadow-lg">
            <div className="flex items-center justify-center mb-6">
              <Users className="h-12 w-12 text-primary" />
            </div>
            <h2 className="text-3xl font-bold mb-8">Why Choose Ethics Views?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold mb-2">Engage Your Mind</h3>
                  <p className="text-muted-foreground">
                    Confront real-life ethical questions that inspire personal growth and self-awareness.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Learn Philosophy Effortlessly</h3>
                  <p className="text-muted-foreground">
                    Understand complex philosophical theories through clear, immediate feedback.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold mb-2">Accessible & User-Friendly</h3>
                  <p className="text-muted-foreground">
                    With everything stored on your device, enjoy fast, offline access to all content.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Expand Your Worldview</h3>
                  <p className="text-muted-foreground">
                    Gain insights into different perspectives that empower you to make informed decisions.
                  </p>
                </div>
              </div>
            </div>
          </Card></div>

          {/* How It Works Steps */}
          <div className="w-full py-32">
          <div className="max-w-2xl mx-auto p-12 bg-card/95 backdrop-blur-sm rounded-lg border-2 shadow-lg">
            <h2 className="text-2xl font-bold tracking-tight mb-6">HOW IT WORKS</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-primary font-semibold">1</span>
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-bold tracking-tight mb-1">CHOOSE A DILEMMA</h3>
                  <p className="text-muted-foreground">Start with a moral scenario that interests you and consider your initial response.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-primary font-semibold">2</span>
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-bold tracking-tight mb-1">EXPLORE PERSPECTIVES</h3>
                  <p className="text-muted-foreground">Review different philosophical viewpoints and their reasoning behind each choice.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-primary font-semibold">3</span>
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-bold tracking-tight mb-1">DEEPEN UNDERSTANDING</h3>
                  <p className="text-muted-foreground">Use the theories and vocabulary sections to enhance your ethical reasoning skills.</p>
                </div>
              </div>
            </div>
          </div></div>

          {/* Final CTA */}
          <div className="w-full py-32 bg-primary/5 -mx-4 px-4 text-center">
            <h2 className="text-4xl font-bold mb-8">Ready to Challenge Your Mind?</h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Start your journey into ethical exploration with Ethics Views. Whether you&apos;re looking to learn, 
              debate, or simply reflect, our app is designed for every curious mind.
            </p>
            <Button
              asChild 
              className="text-lg px-12 py-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group bg-primary hover:bg-primary/90 rounded-lg font-bold tracking-wider"
            >
              <Link href="/dilemmas">
                <span className="flex items-center">
                  Try a Dilemma Now
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </Button>
            <p className="mt-4 text-sm text-muted-foreground">
              Join thousands of users exploring ethical perspectives
            </p>
          </div>
        </div>
      </div>
    </main>
    <footer className="border-t-2 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Brain className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">Ethics Views</span>
          </div>
          <div className="text-sm text-muted-foreground">
            © 2025 Ethics Views. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}