"use client";

import { useGame } from "@/context/GameContext";
import { ScoreCard } from "@/components/features/score-card";
import { TurnTimer } from "@/components/features/turn-timer";
import { DiceRoller } from "@/components/features/dice-roller";
import { PlayerPicker } from "@/components/features/player-picker";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { StartScreen } from "@/components/features/start-screen";
import { RoundControl } from "@/components/features/round-control";
import { useState } from "react";
import { Trash2, Users, Dices, RotateCcw, Settings, Trophy, LineChart } from "lucide-react";
import Link from "next/link";
import { getTemplate } from "@/services/game-templates";
import { useLanguage } from "@/context/LanguageContext";

import { RandomStartScreen } from "@/components/features/random-start-screen";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";

export default function Home() {
  const { t } = useLanguage();
  const { players, addPlayer, updateScore, resetScores, resetGame, finishGame, gameTitle, setGameTitle, removePlayer, isLoading, currentTemplateId } = useGame();

  const template = getTemplate(currentTemplateId);
  const showTimer = template?.tools?.timer !== false; // Default true
  const showDice = template?.tools?.dice !== false; // Default true
  const showPicker = template?.tools?.playerPicker !== false; // Default true
  const [newPlayerName, setNewPlayerName] = useState("");
  const [setupStep, setSetupStep] = useState<'START' | 'PLAYERS'>('START');
  const [showRandomPicker, setShowRandomPicker] = useState(false);
  const [selectedCount, setSelectedCount] = useState(2);

  const [batchNames, setBatchNames] = useState<string[]>([]);

  // Sync selectedCount with template defaults
  useState(() => {
    if (template) {
      setSelectedCount(template.playerCount || 2);
    }
  });

  // If we have players (loaded from storage or added), we are in game mode or ready to start
  const isGameActive = players.length > 0;

  if (isLoading) return <div className="flex h-screen items-center justify-center">Loading...</div>;

  const handleAddPlayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlayerName.trim()) return;
    // Random basic color generator for fun
    const colors = ['#3b82f6', '#ef4444', '#22c55e', '#eab308', '#a855f7', '#ec4899'];
    const color = colors[players.length % colors.length];
    addPlayer(newPlayerName, color);
    setNewPlayerName("");
    // Note: adding a player effectively switches us to "Game Active" view due to players.length > 0 check
  };

  const handleBatchStart = () => {
    const count = selectedCount || template?.playerCount || 0;
    const colors = ['#3b82f6', '#ef4444', '#22c55e', '#eab308', '#a855f7', '#ec4899'];

    for (let i = 0; i < count; i++) {
      const name = batchNames[i] || `Player ${i + 1}`;
      addPlayer(name, colors[i % colors.length]);
    }

    if (template?.randomStart) {
      setShowRandomPicker(true);
    }
  };

  const activeSetupStep = isGameActive ? 'GAME' : setupStep;

  if (showRandomPicker && isGameActive) {
    return <RandomStartScreen players={players} onComplete={() => setShowRandomPicker(false)} />;
  }

  if (activeSetupStep === 'START') {
    return <StartScreen onStart={() => {
      // Reset defaults when entering setup
      if (template) setSelectedCount(template.playerCount || 2);
      setSetupStep('PLAYERS');
    }} />;
  }

  if (activeSetupStep === 'PLAYERS') {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-muted/20">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center text-3xl">
              {template?.enforcePlayerCount ? t('game.setupPlayers') : t('game.addPlayers')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {template?.enforcePlayerCount ? (
              <div className="space-y-4">
                {template.playerCountRange && (
                  <div className="bg-muted/50 p-4 rounded-lg space-y-4 mb-4">
                    <div className="flex justify-between items-center">
                      <Label>{t('templateEditor.numberOfPlayers')}: <span className="text-primary font-bold text-lg">{selectedCount}</span></Label>
                    </div>
                    <Slider
                      min={template.playerCountRange[0]}
                      max={template.playerCountRange[1]}
                      step={1}
                      value={[selectedCount]}
                      onValueChange={(val) => setSelectedCount(val[0])}
                    />
                  </div>
                )}

                <p className="text-center text-muted-foreground">{t('game.enterNames').replace('{count}', String(selectedCount))}</p>
                <div className="grid gap-3 max-h-[40vh] overflow-y-auto pr-2">
                  {Array.from({ length: selectedCount }).map((_, i) => (
                    <Input
                      key={i}
                      placeholder={`${t('game.playerName')} ${i + 1}`}
                      value={batchNames[i] || ''}
                      onChange={(e) => {
                        const newNames = [...batchNames];
                        newNames[i] = e.target.value;
                        setBatchNames(newNames);
                      }}
                    />
                  ))}
                </div>
                <Button className="w-full" onClick={handleBatchStart}>{t('game.startGame')}</Button>
              </div>
            ) : (
              <form onSubmit={handleAddPlayer} className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder={t('game.playerName')}
                    value={newPlayerName}
                    onChange={(e) => setNewPlayerName(e.target.value)}
                    autoFocus
                  />
                  <Button type="submit">{t('game.addPlayer')}</Button>
                </div>
                <p className="text-sm text-center text-muted-foreground">{t('game.minPlayerMsg')}</p>
              </form>
            )}
            <div className="pt-4 border-t">
              <Button variant="ghost" className="w-full" onClick={() => setSetupStep('START')}>
                {t('game.backToConfig')}
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    );
  }

  const hasActiveTools = showTimer || showDice || showPicker;

  return (
    <main className="min-h-screen bg-background p-4 md:p-8 space-y-8">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-center bg-card p-4 rounded-xl shadow-sm border gap-4">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Dices className="h-6 w-6 text-primary" /> {t('startScreen.title')}
          </h1>
          <Input
            className="max-w-[200px] h-8"
            value={gameTitle}
            onChange={(e) => setGameTitle(e.target.value)}
            placeholder="Game Title"
          />
          <RoundControl />
        </div>

        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={resetScores} title={t('game.reset')}>
            <RotateCcw className="h-4 w-4 mr-2" /> {t('game.reset')}
          </Button>
          <Button variant="destructive" size="sm" onClick={resetGame} title={t('game.newGame')}>
            <Trash2 className="h-4 w-4" />
          </Button>
          <Button variant="default" size="sm" onClick={finishGame} title="Save & Continue">
            <Trophy className="h-4 w-4 mr-2" /> {t('game.finish')}
          </Button>
          <Link href="/stats">
            <Button variant="secondary" size="sm">
              <LineChart className="h-4 w-4 mr-2" /> {t('startScreen.stats')}
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Grid: Scores vs Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Left Col: Scores */}
        <section className={`${hasActiveTools ? 'lg:col-span-2' : 'lg:col-span-3'} space-y-4`}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {players.map(player => (
              <ScoreCard
                key={player.id}
                player={player}
                onUpdateScore={(delta) => updateScore(player.id, delta)}
              />
            ))}
          </div>

          {/* Quick Add Player in-game */}
          <div className="flex gap-2 max-w-md mt-4">
            <Input
              placeholder={t('game.addPlayerPlaceholder')}
              value={newPlayerName}
              onChange={(e) => setNewPlayerName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddPlayer(e as any)}
            />
            <Button onClick={handleAddPlayer}>{t('game.addPlayer')}</Button>
          </div>
        </section>

        {/* Right Col: Tools */}
        {hasActiveTools && (
          <aside className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Settings className="h-5 w-5" /> {t('templateEditor.gameTools')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                {showTimer && (
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">{t('game.timer')}</h3>
                    <TurnTimer />
                  </div>
                )}

                {showPicker && (
                  <div className="space-y-2 border-t pt-4">
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">{t('game.startPlayer')}</h3>
                    <PlayerPicker players={players} />
                  </div>
                )}

                {showDice && (
                  <div className="space-y-2 border-t pt-4">
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">{t('game.dice')}</h3>
                    <DiceRoller />
                  </div>
                )}
              </CardContent>
            </Card>
          </aside>
        )}

      </div>
    </main>
  );
}
