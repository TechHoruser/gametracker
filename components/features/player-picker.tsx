import { useRandomizer } from '@/hooks/useRandomizer';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import { Player } from '@/types';
import { useLanguage } from '@/context/LanguageContext';

interface PlayerPickerProps {
    players: Player[];
    onPick?: (playerId: string) => void;
}

export function PlayerPicker({ players, onPick }: PlayerPickerProps) {
    const { isRolling: isPicking, pickRandomPlayer } = useRandomizer();
    const [highlightedId, setHighlightedId] = useState<string | null>(null);
    const { t } = useLanguage();

    const handlePick = async () => {
        if (players.length < 2) return;

        // Visual cycle effect
        const cycleInterval = setInterval(() => {
            const randomIdx = Math.floor(Math.random() * players.length);
            setHighlightedId(players[randomIdx].id);
        }, 100);

        const winnerId = await pickRandomPlayer(players.map(p => p.id), 2000);

        clearInterval(cycleInterval);
        setHighlightedId(winnerId);
        if (onPick) onPick(winnerId);
    };

    // Stop cycling if picking stops externally (safety)
    useEffect(() => {
        if (!isPicking && highlightedId) {
            // ensure final state is stable
        }
    }, [isPicking, highlightedId]);

    return (
        <div className="bg-card border rounded-lg p-6 flex flex-col items-center gap-4 w-full max-w-sm">
            <h3 className="text-lg font-semibold">{t('playerPicker.title')}</h3>

            <div className="grid grid-cols-2 gap-2 w-full">
                {players.map(p => (
                    <div
                        key={p.id}
                        className={cn(
                            "p-3 rounded-md text-center border transition-all duration-200",
                            highlightedId === p.id
                                ? (isPicking ? "bg-accent scale-105 border-primary" : "bg-primary text-primary-foreground scale-110 font-bold shadow-lg")
                                : "bg-background opacity-50"
                        )}
                        style={highlightedId === p.id && !isPicking ? { borderColor: p.color } : {}}
                    >
                        {p.name}
                    </div>
                ))}
            </div>

            <Button onClick={handlePick} disabled={isPicking || players.length < 2} className="w-full">
                {isPicking ? t('playerPicker.picking') : t('playerPicker.pickFirst')}
            </Button>
        </div>
    );
}
