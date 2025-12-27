import { getTemplates, getTemplate } from "@/services/game-templates";
import { useGame } from "@/context/GameContext";
import { Label } from "@/components/ui/label";
import { useEffect, useState } from "react";
import { GameTemplate } from "@/types";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { useLanguage } from "@/context/LanguageContext";

export function TemplateSelector({ onSelect }: { onSelect?: (id: string) => void }) {
    const { t } = useLanguage();
    const { currentTemplateId, applyTemplate } = useGame();
    const [templates, setTemplates] = useState<GameTemplate[]>([]);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        setTemplates(getTemplates());
    }, []);

    const currentTemplate = templates.find((t) => t.id === currentTemplateId) || getTemplate(currentTemplateId);

    const handleSelect = (currentValue: string) => {
        applyTemplate(currentValue);
        onSelect?.(currentValue);
        setOpen(false);
    };

    return (
        <div className="space-y-2 w-full">
            <Label htmlFor="game-template">{t('templateSelector.gameType')}</Label>
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        id="game-template"
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        className="w-full justify-between"
                    >
                        {currentTemplate ? currentTemplate.name : t('templateSelector.selectPlaceholder')}
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                    <Command>
                        <CommandInput placeholder={t('templateSelector.searchPlaceholder')} />
                        <CommandList>
                            <CommandEmpty>{t('templateSelector.noTemplate')}</CommandEmpty>
                            <CommandGroup>
                                {templates.map((template) => (
                                    <CommandItem
                                        key={template.id}
                                        value={template.name}
                                        onSelect={() => handleSelect(template.id)}
                                    >
                                        <Check
                                            className={cn(
                                                "mr-2 h-4 w-4",
                                                currentTemplateId === template.id ? "opacity-100" : "opacity-0"
                                            )}
                                        />
                                        {template.name}
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                        </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>
            <p className="text-xs text-muted-foreground">
                {currentTemplate?.description}
            </p>
        </div>
    );
}
