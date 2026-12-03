import { useState, useEffect } from "react";
import uxTipsData from "../../data/ux-tips.json";
import { Button, Section, SectionHeader } from "@/components/ds";

const UXTips = () => {
  const [currentTip, setCurrentTip] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [displayTip, setDisplayTip] = useState<string>("");
  
  const getRandomTip = () => {
    setIsAnimating(true);
    
    // Start the slot machine animation
    let cycleCount = 0;
    const maxCycles = 12; // Number of tips to cycle through
    const finalTip = uxTipsData.tips[Math.floor(Math.random() * uxTipsData.tips.length)];
    
    const cycleInterval = setInterval(() => {
      const randomTip = uxTipsData.tips[Math.floor(Math.random() * uxTipsData.tips.length)];
      setDisplayTip(randomTip);
      cycleCount++;
      
      if (cycleCount >= maxCycles) {
        clearInterval(cycleInterval);
        // Final tip reveal with slight delay
        setTimeout(() => {
          setDisplayTip(finalTip);
          setCurrentTip(finalTip);
          setIsAnimating(false);
        }, 200);
      }
    }, 100); // Change tip every 100ms
  };

  return (
    <Section id="ux-tips">
      <SectionHeader
        title="UX Tips"
        description="Oh, you came here for some tips? Here you go!"
        width="3xl"
        descriptionClassName="mb-6"
      />

      <div className="col-span-12 max-w-2xl mx-auto text-center">
        <Button
          onClick={getRandomTip}
          className="mb-8"
          variant="default"
          disabled={isAnimating}
        >
          <span>Get a UX Tip</span>
        </Button>

        <p className="sr-only" role="status" aria-atomic="true">
          {!isAnimating ? currentTip : ""}
        </p>

        {(currentTip || isAnimating) && (
          <div className="bg-surface-primary border border-swiss-light rounded-lg p-8 shadow-sm relative overflow-hidden">
            <div className={`transition-all duration-200 ${isAnimating ? 'animate-slot-machine' : 'animate-fade-in'}`}>
              {isAnimating ? (
                <p className="text-body text-text-primary italic leading-relaxed min-h-[60px] flex items-center justify-center">
                  "{displayTip}"
                </p>
              ) : (
                <p className="text-body text-text-primary italic leading-relaxed">
                  "{currentTip}"
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </Section>
  );
};

export default UXTips;
