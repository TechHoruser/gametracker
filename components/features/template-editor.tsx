"use client";

import { useState } from "react";
import { GameTemplate } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { saveTemplate } from "@/services/game-templates";
import { Switch } from "@/components/ui/switch";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Slider } from "@/components/ui/slider";
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Trash2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface TemplateEditorProps {
    template?: GameTemplate | null;
    onSave: () => void;
    onCancel: () => void;
}

export function TemplateEditor({ template, onSave, onCancel }: TemplateEditorProps) {
    const { t } = useLanguage();
    // Initialize state with template or default values
    const [name, setName] = useState(template?.name || "");
    const [description, setDescription] = useState(template?.description || "");
    const [startingHealth, setStartingHealth] = useState(template?.startingHealth ?? 0);
    const [winCondition, setWinCondition] = useState<GameTemplate['winCondition']>(template?.winCondition || 'HIGHEST_SCORE');
    const [roundTracking, setRoundTracking] = useState(template?.roundTracking || false);
    const [tools, setTools] = useState(template?.tools || { timer: true, dice: true, playerPicker: true });

    // Configs
    const [playerCount, setPlayerCount] = useState(template?.playerCount || 2);
    const [playerCountRange, setPlayerCountRange] = useState<[number, number]>(template?.playerCountRange || [2, 6]);
    const [randomStart, setRandomStart] = useState(template?.randomStart || false);
    const [enforcePlayerCount, setEnforcePlayerCount] = useState(template?.enforcePlayerCount || false);
    const [exceptions, setExceptions] = useState<{ playerIndex: number; score: number }[]>(
        template?.exceptions || (template?.startingScores ? template.startingScores.map((s, i) => ({ playerIndex: i, score: s })) : [])
    );

    const handleSave = () => {
        if (!name) return;

        const newTemplate: GameTemplate = {
            id: template?.id || crypto.randomUUID(),
            name,
            description,
            startingHealth,
            defaultScore: startingHealth, // fallback
            winCondition,
            roundTracking,
            tools,
            playerCount: playerCountRange[0], // Default to min
            playerCountRange,
            enforcePlayerCount,
            randomStart: enforcePlayerCount ? randomStart : false,
            exceptions: exceptions.length > 0 ? exceptions : undefined,
            // Convert exceptions to startingScores array if needed for backward compat or just logic
            startingScores: exceptions.length > 0 ? Array(Math.max(playerCount, playerCountRange[1])).fill(startingHealth).map((_, i) => {
                const ex = exceptions.find(e => e.playerIndex === i);
                return ex ? ex.score : startingHealth;
            }) : undefined
        };

        saveTemplate(newTemplate);
        onSave();
    };

    const addException = () => {
        setExceptions([...exceptions, { playerIndex: 0, score: startingHealth }]);
    };

    const updateException = (index: number, field: 'playerIndex' | 'score', value: number) => {
        const newExceptions = [...exceptions];
        newExceptions[index] = { ...newExceptions[index], [field]: value };
        setExceptions(newExceptions);
    };

    const removeException = (index: number) => {
        setExceptions(exceptions.filter((_, i) => i !== index));
    };

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle>{template ? t('templateEditor.editTitle') : t('templateEditor.newTitle')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid gap-2">
                    <Label>{t('templateEditor.name')}</Label>
                    <Input value={name} onChange={e => setName(e.target.value)} placeholder={t('templateEditor.namePlaceholder')} />
                </div>

                <div className="grid gap-2">
                    <Label>{t('templateEditor.description')}</Label>
                    <Input value={description} onChange={e => setDescription(e.target.value)} placeholder={t('templateEditor.descPlaceholder')} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                        <Label>{t('templateEditor.initialHealth')}</Label>
                        <Input type="number" value={startingHealth} onChange={e => setStartingHealth(Number(e.target.value))} />
                    </div>
                </div>

                <div className="grid gap-2">
                    <Label>{t('templateEditor.victoryCondition')}</Label>
                    <select
                        className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        value={winCondition}
                        onChange={e => setWinCondition(e.target.value as any)}
                    >
                        <option value="HIGHEST_SCORE">{t('templateEditor.highestScore')}</option>
                        <option value="LAST_STANDING_ZERO">{t('templateEditor.lastStanding')}</option>
                        <option value="LOWEST_SCORE">{t('templateEditor.lowestScore')}</option>
                    </select>
                </div>

                <div className="flex items-center space-x-2">
                    <Switch id="rounds" checked={roundTracking} onCheckedChange={setRoundTracking} />
                    <Label htmlFor="rounds">{t('templateEditor.trackRounds')}</Label>
                </div>

                <div className="grid gap-2 border-t pt-4">
                    <h3 className="text-sm font-semibold mb-2">{t('templateEditor.gameTools')}</h3>
                    <div className="flex items-center space-x-2">
                        <Switch id="tool-timer" checked={tools.timer} onCheckedChange={c => setTools({ ...tools, timer: c })} />
                        <Label htmlFor="tool-timer">{t('templateEditor.enableTimer')}</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Switch id="tool-dice" checked={tools.dice} onCheckedChange={c => setTools({ ...tools, dice: c })} />
                        <Label htmlFor="tool-dice">{t('templateEditor.enableDice')}</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Switch id="tool-picker" checked={tools.playerPicker} onCheckedChange={c => setTools({ ...tools, playerPicker: c })} />
                        <Label htmlFor="tool-picker">{t('templateEditor.enablePicker')}</Label>
                    </div>
                </div>

                <div className="grid gap-2 border-t pt-4">
                    <h3 className="text-sm font-semibold mb-2">{t('templateEditor.players')}</h3>

                    <div className="flex items-center space-x-2 mb-4">
                        <Switch
                            id="enforce-count"
                            checked={enforcePlayerCount}
                            onCheckedChange={(checked) => {
                                setEnforcePlayerCount(checked);
                                if (!checked) setRandomStart(false);
                            }}
                        />
                        <Label htmlFor="enforce-count">{t('templateEditor.setPlayerCount')}</Label>
                    </div>

                    {enforcePlayerCount && (
                        <div className="space-y-6 pl-6 border-l-2 border-muted animate-in fade-in slide-in-from-top-2">
                            <div className="grid gap-4">
                                <div className="flex justify-between">
                                    <Label>{t('templateEditor.playerRange')}</Label>
                                    <span className="text-sm text-muted-foreground">
                                        {playerCountRange[0]} - {playerCountRange[1]}
                                    </span>
                                </div>
                                <Slider
                                    defaultValue={playerCountRange}
                                    min={1}
                                    max={20}
                                    step={1}
                                    value={playerCountRange}
                                    onValueChange={(val) => setPlayerCountRange(val as [number, number])}
                                    className="py-4"
                                />
                            </div>

                            <div className="flex items-center space-x-2">
                                <Switch
                                    id="random-start"
                                    checked={randomStart}
                                    onCheckedChange={setRandomStart}
                                />
                                <Label htmlFor="random-start">{t('templateEditor.randomStartOp')}</Label>
                            </div>
                        </div>
                    )}
                </div>

                <div className="border-t pt-4">
                    <Label className="mb-2 block">{t('templateEditor.exceptions')}</Label>
                    <div className="space-y-2 mb-2">
                        {exceptions.map((ex, i) => (
                            <div key={i} className="flex gap-2 items-center">
                                <span className="text-sm">{t('templateEditor.player')}</span>
                                <Input
                                    type="number"
                                    className="w-20"
                                    value={ex.playerIndex + 1}
                                    onChange={e => updateException(i, 'playerIndex', Number(e.target.value) - 1)}
                                    min={1}
                                />
                                <span className="text-sm">{t('templateEditor.startsWith')}</span>
                                <Input
                                    type="number"
                                    className="w-24"
                                    value={ex.score}
                                    onChange={e => updateException(i, 'score', Number(e.target.value))}
                                />
                                <Button variant="ghost" size="icon" onClick={() => removeException(i)}>
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                            </div>
                        ))}
                    </div>
                    <Button variant="outline" size="sm" onClick={addException} type="button">
                        <Plus className="h-4 w-4 mr-2" /> {t('templateEditor.addException')}
                    </Button>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                    <Button variant="outline" onClick={onCancel}>{t('common.cancel')}</Button>
                    <Button onClick={handleSave}>{t('templateEditor.save')}</Button>
                </div>
            </CardContent>
        </Card>
    );
}
