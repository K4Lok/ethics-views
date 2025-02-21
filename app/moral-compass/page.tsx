"use client";

import { useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCcw } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

import { dilemmas } from "@/lib/data/dilemma";
import { theoryCategories } from "@/lib/data/category";
import { useMoralCompassStore } from "@/lib/store/moral-compass-store";
import { SiteHeader } from "@/components/site-header";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";

// Add configuration constants at the top
export const CONFIG = {
  QUESTION_COUNT: Math.min(10, dilemmas.length), // Ensure we don't exceed available dilemmas
} as const;

// Add these styles at the top of the component to ensure the chart container is visible
const chartStyles = {
  style: {
    margin: '0 auto',
    background: 'transparent',
  }
};

// Add these color constants
const chartColors = {
  stroke: "hsl(var(--primary))",
  fill: "hsl(var(--primary))",
};

export default function MoralCompassPage() {
  const {
    currentDilemmaIndex,
    selectedOptions,
    categoryScores,
    isComplete,
    gameDilemmas,
    setGameDilemmas,
    setSelectedOption,
    nextDilemma,
    reset,
  } = useMoralCompassStore();

  // Initialize dilemmas once on mount
  useEffect(() => {
    if (gameDilemmas.length === 0) {
      // If we need more dilemmas than available, we'll cycle through them
      let availableDilemmas = [...dilemmas];
      const selectedDilemmas = [];
      
      for (let i = 0; i < CONFIG.QUESTION_COUNT; i++) {
        // Replenish available dilemmas if we run out
        if (availableDilemmas.length === 0) {
          availableDilemmas = [...dilemmas];
        }
        
        const randomIndex = Math.floor(Math.random() * availableDilemmas.length);
        const dilemma = availableDilemmas.splice(randomIndex, 1)[0];
        
        const shuffledOptions = [...dilemma.options].sort(() => 0.5 - Math.random());
        selectedDilemmas.push({
          ...dilemma,
          options: shuffledOptions,
        });
      }
      
      setGameDilemmas(selectedDilemmas);
    }
  }, [gameDilemmas.length, setGameDilemmas]);

  console.log(gameDilemmas);

  // Show loading state if dilemmas aren't ready or currentDilemma is undefined
  const currentDilemma = gameDilemmas[currentDilemmaIndex];
  if (gameDilemmas.length === 0 || !currentDilemma) {
    return (
      <>
        <SiteHeader />
        <div className="min-h-screen bg-background">
          <div className="container mx-auto px-4 py-8">
            <Card className="p-8 max-w-3xl mx-auto backdrop-blur-sm bg-card/95 shadow-xl border-2">
              {/* Progress indicators skeleton */}
              <div className="flex flex-wrap gap-2 mb-6">
                {Array.from({ length: CONFIG.QUESTION_COUNT }).map((_, i) => (
                  <Skeleton key={i} className="w-4 h-4 flex-shrink-0" />
                ))}
              </div>

              {/* Scenario skeleton */}
              <Skeleton className="h-24 w-full mb-8" />

              {/* Options skeleton */}
              <div className="space-y-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="w-full h-20" />
                ))}
              </div>

              {/* Next button skeleton */}
              <div className="mt-8 flex justify-end">
                <Skeleton className="w-24 h-10" />
              </div>
            </Card>
          </div>
        </div>
      </>
    );
  }

  const renderProgressIndicators = () => (
    <div className="flex flex-wrap gap-2 mb-6">
      {Array.from({ length: CONFIG.QUESTION_COUNT }).map((_, index) => (
        <div
          key={index}
          className={`w-4 h-4 rounded-sm transition-colors flex-shrink-0 ${
            index === currentDilemmaIndex
              ? "bg-primary"
              : index < currentDilemmaIndex
              ? "bg-primary/80"
              : "bg-muted"
          }`}
        />
      ))}
    </div>
  );

  const renderResults = () => {
    const chartData = theoryCategories.map((category) => ({
      subject: category.name,
      score: ((categoryScores[category.id] || 1) / (CONFIG.QUESTION_COUNT + 1)) * 100,
    }));

    const dominantCategory = theoryCategories.reduce((prev, curr) => 
      (categoryScores[curr.id] > categoryScores[prev.id] ? curr : prev)
    );

    return (
      <div className="space-y-8">
        <div className="bg-muted p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4">
            Your dominant ethical framework is: {dominantCategory.name}
          </h3>
          <p className="text-muted-foreground">
            {dominantCategory.description}
          </p>
        </div>
        <h2 className="text-2xl font-bold text-center">Your Moral Compass</h2>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData} {...chartStyles}>
              <PolarGrid 
                gridType="polygon"
                stroke="hsl(var(--muted-foreground))"
                strokeOpacity={0.2}
              />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ 
                  fill: 'hsl(var(--foreground))',
                  fontSize: 14,
                }}
                stroke="none"
              />
              <Radar
                name="Ethics Score"
                dataKey="score"
                stroke={chartColors.stroke}
                fill={chartColors.fill}
                fillOpacity={0.3}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-4">
          <h4 className="font-semibold">Your Ethics Breakdown:</h4>
          {theoryCategories.map((category) => (
            <div key={category.id} className="flex justify-between items-center">
              <span>{category.name}</span>
              <span className="font-mono">
                {Math.round((categoryScores[category.id] || 1) / (CONFIG.QUESTION_COUNT + 1) * 100)}%
              </span>
            </div>
          ))}
        </div>
        <Button
          onClick={reset}
          variant="outline"
          className="w-full"
        >
          <RefreshCcw className="mr-2 h-4 w-4" />
          Start Over
        </Button>
      </div>
    );
  };

  const renderDilemma = () => (
    <>
      {renderProgressIndicators()}
      <p className="text-xl mb-8 leading-relaxed font-medium">
        {currentDilemma.scenario}
      </p>
      <div className="space-y-4">
        {currentDilemma.options.map((option, index) => (
          <Button
            key={option.id}
            variant={selectedOptions[currentDilemma.id] === option.id ? "default" : "outline"}
            className={`w-full justify-start p-6 min-h-20 h-auto max-h-none text-left whitespace-normal transition-colors border-2 ${
              selectedOptions[currentDilemma.id] === option.id 
                ? 'bg-primary hover:bg-primary/90 text-primary-foreground border-primary'
                : 'hover:bg-accent border-input'
            }`}
            onClick={() => setSelectedOption(currentDilemma.id, option.id)}
          >
            <span className="inline-flex items-center justify-center w-4 h-4 rounded-full mr-3 shrink-0">
              {index + 1}.
            </span>
            <span className="flex-1 whitespace-normal">{option.text}</span>
          </Button>
        ))}
      </div>
      <div className="mt-8 flex justify-end">
        <Button
          onClick={nextDilemma}
          disabled={!selectedOptions[currentDilemma.id]}
        >
          {currentDilemmaIndex === gameDilemmas.length - 1 ? "Complete" : "Next"}
        </Button>
      </div>
    </>
  );

  return (
    <>
      <SiteHeader />
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <Card className="p-8 max-w-3xl mx-auto backdrop-blur-sm bg-card/95 shadow-xl border-2">
            {isComplete ? renderResults() : renderDilemma()}
          </Card>
        </div>
      </div>
    </>
  );
} 