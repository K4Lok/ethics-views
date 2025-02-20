"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, ArrowLeft, RefreshCcw, ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import { dilemmas } from "@/lib/data";
import { useDilemmaStore } from "@/lib/store";
import { SiteHeader } from "@/components/site-header";

export default function DilemmasPage() {
  const { currentDilemmaId, selectedOption, setCurrentDilemma, setSelectedOption } = useDilemmaStore();
  
  useEffect(() => {
    if (!currentDilemmaId) {
      setCurrentDilemma(dilemmas[0].id);
    }
  }, [currentDilemmaId, setCurrentDilemma]);

  const currentDilemma = dilemmas.find(d => d.id === currentDilemmaId);
  const [revealedOptions, setRevealedOptions] = useState<string[]>([]);
  const [isContemplated, setIsContemplated] = useState(false);

  if (!currentDilemma) return null;

  const handleOptionSelect = (optionId: string) => {
    if (!isContemplated) {
      setSelectedOption(selectedOption === optionId ? null : optionId);
    } else if (optionId !== selectedOption) {
      handleRevealOption(optionId);
    }
  };

  const handleRevealOption = (optionId: string) => {
    if (revealedOptions.includes(optionId)) {
      setRevealedOptions(revealedOptions.filter(id => id !== optionId));
    } else {
      setRevealedOptions([...revealedOptions, optionId]);
    }
  };

  const handleContemplate = () => {
    if (selectedOption) {
      setIsContemplated(true);
      setRevealedOptions([selectedOption]);
    }
  };

  const getNextDilemma = () => {
    const currentIndex = dilemmas.findIndex(d => d.id === currentDilemmaId);
    const nextIndex = (currentIndex + 1) % dilemmas.length;
    setCurrentDilemma(dilemmas[nextIndex].id);
    setSelectedOption(null);
    setRevealedOptions([]);
    setIsContemplated(false);
  };

  return (
    <>
    <SiteHeader />
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <Link href="/" className="flex items-center space-x-2 text-primary hover:text-primary/80">
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Home</span>
          </Link>
          <div className="flex items-center space-x-2">
            <Brain className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-bold">Moral Dilemma</h1>
          </div>
        </div>

        <Card className="p-8 max-w-3xl mx-auto backdrop-blur-sm bg-card/95 shadow-xl border-2">
          <p className="text-xl mb-8 leading-relaxed font-medium">{currentDilemma.scenario}</p>

          <div className="space-y-4">
            {currentDilemma.options.map((option, index) => (
              <div key={option.id} className="relative">
                <Button
                  variant={selectedOption === option.id ? "default" : "outline"}
                  className={`w-full justify-start p-6 h-auto text-left border-2 ${
                    selectedOption === option.id 
                    ? 'hover:bg-primary/90 hover:text-primary-foreground' 
                    : 'hover:bg-secondary/50 hover:text-foreground'
                  }`}
                  onClick={() => handleOptionSelect(option.id)}
                >
                  <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-semibold mr-3 shrink-0 ${
                    selectedOption === option.id 
                    ? 'bg-primary-foreground text-primary' 
                    : 'bg-primary/10 text-primary'
                  }`}>
                    {index + 1}
                  </span>
                  <div className="flex-1 whitespace-normal pr-8">{option.text}</div>
                  {isContemplated && option.id !== selectedOption && (
                    revealedOptions.includes(option.id) ? (
                      <ChevronUp
                        className="absolute right-4 top-4 h-12 w-12 p-2 text-muted-foreground hover:text-primary transition-all"
                      />
                    ) : (
                      <ChevronDown
                        className="absolute right-4 top-4 h-12 w-12 p-2 text-muted-foreground hover:text-primary transition-all"
                      />
                    )
                  )}
                </Button>
                
                {revealedOptions.includes(option.id) && (
                  <div className="mt-2 p-4 bg-muted rounded-lg">
                   <div className="flex flex-wrap gap-2 mb-3">
                     {option.philosophy.map((phil) => (
                       <span
                         key={phil}
                         className="px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium"
                       >
                         {phil}
                       </span>
                     ))}
                   </div>
                    <p className="text-primary/80 leading-relaxed">
                      {option.explanation}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-between items-center">
            {isContemplated && (
              <Button
                variant="outline"
                onClick={getNextDilemma}
                className="group hover:bg-secondary/50"
              >
                <RefreshCcw className="h-4 w-4 mr-2 group-hover:rotate-180 transition-transform duration-300" />
                Try Another Dilemma
              </Button>
            )}
            
            {selectedOption && !isContemplated ? (
              <Button
                onClick={handleContemplate}
                className="ml-auto bg-primary hover:bg-primary/90"
              >
                Contemplate
              </Button>
            ) : !selectedOption && (
              <Button
                className="ml-auto bg-primary hover:bg-primary/90"
                disabled
              >
                Contemplate
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
    </>
  );
}