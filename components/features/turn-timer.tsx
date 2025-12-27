import { useTimer } from '@/hooks/useTimer';
import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';

interface TurnTimerProps {
    initialSeconds?: number;
    onTimeUp?: () => void;
}

export function TurnTimer({ initialSeconds = 60, onTimeUp }: TurnTimerProps) {
    const { timeLeft, isActive, isPaused, start, pause, reset } = useTimer(initialSeconds);
    const { t } = useLanguage();

    useEffect(() => {
        if (timeLeft === 0 && onTimeUp) {
            onTimeUp();
        }
    }, [timeLeft, onTimeUp]);

    const progress = (timeLeft / initialSeconds) * 100;
    const isUrgent = timeLeft <= 10;

    return (
        <div className="flex flex-col items-center gap-4 p-4 rounded-xl border bg-card text-card-foreground shadow-sm w-full max-w-xs mx-auto">
            <div className="relative h-32 w-32 grid place-items-center">
                {/* Simple CSS Ring */}
                <div className="absolute inset-0 rounded-full border-4 border-muted" />
                <div
                    className={cn("absolute inset-0 rounded-full border-4 border-primary transition-all duration-1000", isUrgent && "border-destructive animate-pulse")}
                    style={{
                        clipPath: `inset(0 0 ${100 - progress}% 0)` // Simple clip manipulation for progress
                    }}
                />
                <div className="text-4xl font-mono font-bold z-10">
                    {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
                </div>
            </div>

            <div className="flex gap-2">
                {!isActive || isPaused ? (
                    <Button onClick={start} size="sm" variant={isActive ? "default" : "secondary"}>
                        <Play className="h-4 w-4 mr-1" /> {t('turnTimer.start')}
                    </Button>
                ) : (
                    <Button onClick={pause} size="sm" variant="outline">
                        <Pause className="h-4 w-4 mr-1" /> {t('turnTimer.pause')}
                    </Button>
                )}
                <Button onClick={() => reset()} size="sm" variant="ghost">
                    <RotateCcw className="h-4 w-4" />
                </Button>
            </div>
        </div>
    );
}
