import { SiteHeader } from "@/components/site-header";
import { MoralCompassGame } from "@/components/moral-compass-game";
import { dilemmas } from "@/lib/data/dilemma";
import { headers } from 'next/headers';

// Prevent caching at page level
export const dynamic = 'force-dynamic';

// Helper function to shuffle array
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function MoralCompassPage() {
  // Force unique timestamp to prevent caching
  headers();
  
  // Configuration
  const QUESTION_COUNT = Math.min(3, dilemmas.length);
  
  // Get random unique dilemmas
  const selectedDilemmas = shuffleArray(dilemmas).slice(0, QUESTION_COUNT);

  return (
    <>
      <SiteHeader />
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <MoralCompassGame 
            initialDilemmas={selectedDilemmas}
            questionCount={QUESTION_COUNT}
          />
        </div>
      </div>
    </>
  );
} 