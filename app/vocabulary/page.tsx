import { Card } from "@/components/ui/card";
import { Brain, ArrowLeft, Book } from "lucide-react";
import Link from "next/link";
import { vocabulary } from "@/lib/data";
import { SiteHeader } from "@/components/site-header";

export default function VocabularyPage() {
  return (
    <>
    <SiteHeader />
    <div className="min-h-screen bg-background relative">
      <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(white,transparent_85%)]" />
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <Link href="/" className="flex items-center space-x-2 text-primary hover:text-primary/80 relative z-10">
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Home</span>
          </Link>
          <div className="flex items-center space-x-2">
            <Book className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-bold">Philosophical Vocabulary</h1>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {vocabulary.map((item) => (
            <Card key={item.term} className="p-8 backdrop-blur-sm bg-card/95 border-2 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <h2 className="text-xl font-semibold mb-3">{item.term}</h2>
              <p className="text-muted-foreground mb-4">{item.definition}</p>
              
              <div>
                <h3 className="font-medium mb-2">Related Terms:</h3>
                <div className="flex flex-wrap gap-2">
                  {item.relatedTerms.map((term) => (
                    <span
                      key={term}
                      className="px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium"
                    >
                      {term}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
    </>
  );
}