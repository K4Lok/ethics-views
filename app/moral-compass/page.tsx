"use client";

import { useEffect, useState, useCallback } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCcw } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";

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
import { EthicalCategory } from "@/lib/types/moral-compass";

// Add configuration constants at the top
export const CONFIG = {
  QUESTION_COUNT: Math.min(3, dilemmas.length), // Ensure we don't exceed available dilemmas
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

// First, let's fix the image mapping
const getCategoryImage = (category: EthicalCategory) => {
  switch (category) {
    case EthicalCategory.OUTCOME:
      return "/assets/outcome.webp";
    case EthicalCategory.RULE:
      return "/assets/rule.webp";
    case EthicalCategory.CHARACTER:
      return "/assets/character.webp";
    case EthicalCategory.SOCIETY:
      return "/assets/social.webp";
    default:
      return "/assets/outcome.webp";
  }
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

  const [isInitializing, setIsInitializing] = useState(true);

  // Move dilemma initialization to a separate function
  const initializeDilemmas = useCallback(() => {
    let availableDilemmas = [...dilemmas];
    const selectedDilemmas = [];
    
    for (let i = 0; i < CONFIG.QUESTION_COUNT; i++) {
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
    setIsInitializing(false);
  }, [setGameDilemmas]);

  // Initial load
  useEffect(() => {
    if (gameDilemmas.length === 0) {
      initializeDilemmas();
    } else {
      setIsInitializing(false);
    }
  }, [gameDilemmas.length, initializeDilemmas]);

  // Handle reset
  const handleReset = useCallback(() => {
    setIsInitializing(true);
    reset();
    initializeDilemmas();
  }, [reset, initializeDilemmas]);

  console.log(gameDilemmas);

  // Show loading state if dilemmas aren't ready or currentDilemma is undefined
  const currentDilemma = gameDilemmas[currentDilemmaIndex];
  if (isInitializing) {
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

    // Create sorted category cards
    const categoryCards = [
      {
        id: EthicalCategory.OUTCOME,
        score: Math.round((categoryScores["1"] || 1) / (CONFIG.QUESTION_COUNT + 1) * 100)
      },
      {
        id: EthicalCategory.RULE,
        score: Math.round((categoryScores["2"] || 1) / (CONFIG.QUESTION_COUNT + 1) * 100)
      },
      {
        id: EthicalCategory.CHARACTER,
        score: Math.round((categoryScores["3"] || 1) / (CONFIG.QUESTION_COUNT + 1) * 100)
      },
      {
        id: EthicalCategory.SOCIETY,
        score: Math.round((categoryScores["4"] || 1) / (CONFIG.QUESTION_COUNT + 1) * 100)
      }
    ].sort((a, b) => b.score - a.score);

    // Create sorted theory categories
    const sortedTheoryCategories = [...theoryCategories].sort((a, b) => {
      const scoreA = Math.round((categoryScores[a.id] || 1) / (CONFIG.QUESTION_COUNT + 1) * 100);
      const scoreB = Math.round((categoryScores[b.id] || 1) / (CONFIG.QUESTION_COUNT + 1) * 100);
      return scoreB - scoreA;
    });

    return (
      <div className="space-y-12">
        {/* Hero Section with Dominant Category */}
        <div className="bg-muted/50 rounded-xl overflow-hidden">
          <div className="px-8 pt-8 text-center">
            <h2 className="text-3xl font-bold mb-2">Your Ethical Profile</h2>
            <p className="text-muted-foreground mb-6">
              Based on your choices, you align most with:
            </p>
          </div>
          
          <div className="flex flex-col items-center px-8 pb-12">
            <div className="relative w-56 aspect-[2/3] mb-8">
              <Image
                src={getCategoryImage(dominantCategory.name as EthicalCategory)}
                alt={dominantCategory.name}
                fill
                className="object-cover rounded-xl shadow-xl overflow-hidden"
                priority
              />
            </div>
            <div className="text-center max-w-2xl">
              <h3 className="text-2xl font-bold text-primary mb-2">{dominantCategory.name}</h3>
              <p className="text-4xl font-bold mb-4">
                {Math.round((categoryScores[dominantCategory.id] || 1) / (CONFIG.QUESTION_COUNT + 1) * 100)}%
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {dominantCategory.description}
              </p>
            </div>
          </div>
        </div>

        {/* Ethical Framework Breakdown */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-8">Your Ethical Framework Distribution</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categoryCards.map((card) => (
              <div 
                key={card.id}
                className={`relative flex flex-col items-center p-4 rounded-xl border bg-card/50 backdrop-blur-sm shadow-md transition-all hover:shadow-lg ${
                  card.id === dominantCategory.name 
                    ? 'ring-2 ring-primary border-primary bg-primary/5' 
                    : 'hover:bg-accent/5'
                }`}
              >
                <div className="relative w-full aspect-[2/3] mb-4">
                  <Image
                    src={getCategoryImage(card.id)}
                    alt={card.id}
                    fill
                    className="object-cover rounded-lg overflow-hidden"
                  />
                </div>
                <h4 className="font-semibold text-center text-sm mb-1">{card.id}</h4>
                <p className="text-xl font-bold text-primary">{card.score}%</p>
              </div>
            ))}
          </div>
        </div>

        {/* Radar Chart Section */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-8">Your Moral Compass Visualization</h3>
          <div className="h-[400px] w-full bg-card/50 backdrop-blur-sm rounded-xl p-4">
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
        </div>

        {/* Detailed Breakdown */}
        <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6">
          <h3 className="font-semibold text-lg mb-4">Detailed Score Breakdown</h3>
          <div className="space-y-3">
            {sortedTheoryCategories.map((category) => (
              <div 
                key={category.id} 
                className="flex justify-between items-center p-2 rounded hover:bg-accent/5"
              >
                <span className="font-medium">{category.name}</span>
                <span className="font-mono text-primary font-bold">
                  {Math.round((categoryScores[category.id] || 1) / (CONFIG.QUESTION_COUNT + 1) * 100)}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <Button
          onClick={handleReset}
          variant="outline"
          className="w-full py-6 text-lg hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          <RefreshCcw className="mr-2 h-5 w-5" />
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