import { Player } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Minus, History, Skull } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { useGame } from '@/context/GameContext'; // Need context to check template win condition
import { getTemplate } from '@/services/game-templates';
import { useLanguage } from '@/context/LanguageContext';

interface ScoreCardProps {
    player: Player;
    onUpdateScore: (delta: number) => void;
    active?: boolean;
}

export function ScoreCard({ player, onUpdateScore, active }: ScoreCardProps) {
    const [historyOpen, setHistoryOpen] = useState(false);
    const { currentTemplateId } = useGame();
    const { t } = useLanguage();

    const template = getTemplate(currentTemplateId);
    const isDead = template.winCondition === 'LAST_STANDING_ZERO' && player.score <= 0;

    return (
        <Card className={cn(
            "transition-all duration-300",
            active && "ring-2 ring-primary scale-105",
            isDead && "opacity-60 grayscale bg-muted"
        )}>
            <CardHeader className="pb-2">
                <div className="flex justify-between items-center">
                    <CardTitle className="text-lg font-bold truncate flex items-center gap-2" style={{ color: isDead ? undefined : player.color }}>
                        {player.name}
                        {isDead && <Skull className="h-4 w-4 text-destructive" />}
                    </CardTitle>
                    <Button variant="ghost" size="icon" onClick={() => setHistoryOpen(!historyOpen)}>
                        <History className="h-4 w-4" />
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="text-4xl font-black text-center mb-4 transition-all">
                    {player.score}
                </div>

                <div className="flex justify-center gap-2 mb-4">
                    <Button variant="outline" size="icon" onClick={() => onUpdateScore(-1)}>
                        <Minus className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={() => onUpdateScore(-5)}>
                        -5
                    </Button>
                    <Button variant="default" size="icon" onClick={() => onUpdateScore(5)}>
                        +5
                    </Button>
                    <Button variant="default" size="icon" onClick={() => onUpdateScore(1)}>
                        <Plus className="h-4 w-4" />
                    </Button>
                </div>

                {historyOpen && (
                    <div className="mt-2 text-xs text-muted-foreground border-t pt-2 max-h-32 overflow-y-auto">
                        {player.history.length === 0 ? <p className="text-center">{t('scoreCard.noHistory')}</p> : (
                            <ul className="space-y-1">
                                {player.history.map((entry) => (
                                    <li key={entry.id} className="flex justify-between">
                                        <span>{new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
                                        <span className={entry.delta > 0 ? 'text-green-500' : 'text-red-500'}>
                                            {entry.delta > 0 ? '+' : ''}{entry.delta}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
