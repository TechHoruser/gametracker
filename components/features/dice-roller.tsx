import { useRandomizer } from '@/hooks/useRandomizer';
import { Button } from '@/components/ui/button';
import { Dice1, Dice2, Dice3, Dice4, Dice5, Dice6, Dices } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

export function DiceRoller() {
    const { isRolling, rollDice, lastResult } = useRandomizer();
    const [displayValue, setDisplayValue] = useState<number | null>(null);
    const { t } = useLanguage();

    const handleRoll = async () => {
        // Haptic feedback (if supported on mobile)
        if (navigator.vibrate) navigator.vibrate(50);

        // Start rolling animation logic locally for visuals if needed, 
        // but hooks handles the delay. We can animate CSS based on isRolling.
        const result = await rollDice(6, 1000);
        setDisplayValue(result);

        // Result haptic
        if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
    };

    const DiceIcon = ({ value }: { value: number }) => {
        switch (value) {
            case 1: return <Dice1 className="w-full h-full" />;
            case 2: return <Dice2 className="w-full h-full" />;
            case 3: return <Dice3 className="w-full h-full" />;
            case 4: return <Dice4 className="w-full h-full" />;
            case 5: return <Dice5 className="w-full h-full" />;
            case 6: return <Dice6 className="w-full h-full" />;
            default: return <Dices className="w-full h-full" />;
        }
    };

    return (
        <div className="flex flex-col items-center gap-4">
            <div
                className={cn(
                    "w-24 h-24 bg-secondary rounded-xl p-4 transition-all duration-500",
                    isRolling && "animate-spin" // Simple roll animation
                )}
            >
                <DiceIcon value={isRolling ? Math.floor(Math.random() * 6) + 1 : (displayValue ?? 6)} />
            </div>

            <Button onClick={handleRoll} disabled={isRolling} size="lg">
                {isRolling ? t('diceRoller.rolling') : t('diceRoller.rollDice')}
            </Button>
        </div>
    );
}
