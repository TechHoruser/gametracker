"use client";

import { useState, useEffect } from "react";
import { Player } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/context/LanguageContext";

interface RandomStartScreenProps {
    players: Player[];
    onComplete: () => void;
}

export function RandomStartScreen({ players, onComplete }: RandomStartScreenProps) {
    const { t } = useLanguage();
    const [highlightindex, setHighlightIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(true);
    const [winnerIndex, setWinnerIndex] = useState<number | null>(null);

    useEffect(() => {
        if (!isAnimating) return;

        let interval: NodeJS.Timeout;
        let speed = 100;
        const totalDuration = 3000; // 3 seconds
        const startTime = Date.now();

        const tick = () => {
            setHighlightIndex(prev => (prev + 1) % players.length);

            const elapsed = Date.now() - startTime;
            if (elapsed > totalDuration) {
                // Stop logic
                const finalIndex = Math.floor(Math.random() * players.length);
                setHighlightIndex(finalIndex);
                setWinnerIndex(finalIndex);
                setIsAnimating(false);
            } else {
                // Decelerate
                if (elapsed > totalDuration * 0.7) speed = 300;
                else if (elapsed > totalDuration * 0.9) speed = 500;
                interval = setTimeout(tick, speed);
            }
        };

        interval = setTimeout(tick, speed);
        return () => clearTimeout(interval);
    }, [isAnimating, players.length]);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm p-4">
            <Card className="w-full max-w-md border-primary/50 shadow-2xl animate-in zoom-in-95 duration-300">
                <CardContent className="flex flex-col items-center justify-center p-8 space-y-8">
                    <h2 className="text-2xl font-bold text-center text-primary">{t('randomStart.selecting')}</h2>

                    <div className="relative h-24 flex items-center justify-center w-full">
                        <div key={highlightindex} className="text-5xl font-black transition-all duration-100 transform scale-110 animate-in fade-in slide-in-from-bottom-2">
                            <span style={{ color: players[highlightindex].color }}>
                                {players[highlightindex].name}
                            </span>
                        </div>
                    </div>

                    {!isAnimating && (
                        <div className="animate-in fade-in zoom-in duration-500 flex flex-col items-center w-full gap-4">
                            <p className="text-center text-xl text-muted-foreground">
                                <span className="font-bold" style={{ color: players[highlightindex].color }}>{players[highlightindex].name}</span> {t('randomStart.firstPlayer')}
                            </p>
                            <Button size="lg" className="w-full text-lg" onClick={onComplete}>
                                {t('common.continue')}
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
