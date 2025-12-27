import { useGame } from "@/context/GameContext";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getTemplate } from "@/services/game-templates";
import { useLanguage } from "@/context/LanguageContext";

export function RoundControl() {
    const { round, nextRound, prevRound, currentTemplateId } = useGame();
    const { t } = useLanguage();

    // Check if current template uses rounds
    const template = getTemplate(currentTemplateId);
    if (!template?.roundTracking) return null;

    return (
        <div className="flex items-center gap-2 bg-card border rounded-lg px-2 py-1 shadow-sm">
            <Button variant="ghost" size="icon" onClick={prevRound} className="h-6 w-6">
                <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="flex flex-col items-center min-w-[3rem]">
                <span className="text-[10px] uppercase text-muted-foreground font-bold">{t('roundControl.round')}</span>
                <span className="text-xl font-bold leading-none">{round}</span>
            </div>
            <Button variant="ghost" size="icon" onClick={nextRound} className="h-6 w-6">
                <ChevronRight className="h-4 w-4" />
            </Button>
        </div>
    );
}
