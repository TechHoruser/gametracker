"use client";

import { useEffect, useState } from 'react';
import { storageService } from '@/services/storage.service';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Check, ChevronsUpDown, User } from 'lucide-react';
import Link from 'next/link';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { cn } from '@/lib/utils';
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

import { GameSession } from '@/types';
import { useLanguage } from '@/context/LanguageContext';

export default function StatsPage() {
    const { t } = useLanguage();
    const [sessions, setSessions] = useState<GameSession[]>([]);
    const [open, setOpen] = useState(false);
    const [selectedPlayer, setSelectedPlayer] = useState<string>("");

    useEffect(() => {
        // Load client side only
        setSessions(storageService.getSessions());
    }, []);

    if (sessions.length === 0) {
        return (
            <div className="min-h-screen p-8 flex flex-col items-center justify-center gap-4">
                <h1 className="text-2xl font-bold">{t('stats.noHistory')}</h1>
                <p className="text-muted-foreground">{t('stats.noHistoryDesc')}</p>
                <Link href="/">
                    <Button variant="outline"><ArrowLeft className="mr-2 h-4 w-4" /> {t('stats.backToGame')}</Button>
                </Link>
            </div>
        );
    }

    // Transform data for charts
    // Chart 1: Average Score per Game Title
    const scoreByGame: Record<string, { total: number, count: number }> = {};
    sessions.forEach(s => {
        const totalScore = s.players.reduce((acc, p) => acc + p.score, 0);
        const title = s.gameTitle || 'Untitled';
        if (!scoreByGame[title]) scoreByGame[title] = { total: 0, count: 0 };
        scoreByGame[title].total += totalScore;
        scoreByGame[title].count += 1;
    });

    const chartData = Object.keys(scoreByGame).map(title => ({
        name: title,
        avgScore: Math.round(scoreByGame[title].total / scoreByGame[title].count)
    }));

    // Player Stats Logic
    const uniquePlayers = Array.from(new Set(sessions.flatMap(s => s.players.map(p => p.name)))).sort();

    const getPlayerStats = (playerName: string) => {
        const playerSessions = sessions.filter(s => s.players.some(p => p.name === playerName));
        const totalGames = playerSessions.length;
        if (totalGames === 0) return null;

        const totalScore = playerSessions.reduce((acc, s) => {
            const player = s.players.find(p => p.name === playerName);
            return acc + (player?.score || 0);
        }, 0);

        const highestScore = Math.max(...playerSessions.map(s => {
            const player = s.players.find(p => p.name === playerName);
            return player?.score || 0;
        }));

        return {
            totalGames,
            totalScore,
            avgScore: Math.round(totalScore / totalGames),
            highestScore
        };
    };

    const playerStats = selectedPlayer ? getPlayerStats(selectedPlayer) : null;

    // Chart 2: Recent Game Winners (Simplified or just listed)

    return (
        <main className="min-h-screen p-4 md:p-8 space-y-8">
            <header className="flex items-center gap-4">
                <Link href="/">
                    <Button variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button>
                </Link>
                <h1 className="text-2xl font-bold">{t('stats.title')}</h1>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle>{t('stats.avgScoreTitle')}</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ color: 'black' }} />
                                <Legend />
                                <Bar dataKey="avgScore" fill="#3b82f6" name={t('stats.avgTeamScore')} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>{t('stats.recentSessions')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-4 max-h-[300px] overflow-auto">
                            {sessions.map(session => (
                                <li key={session.id} className="border-b pb-2 last:border-0">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="font-semibold">{session.gameTitle}</span>
                                        <span className="text-xs text-muted-foreground">
                                            {new Date(session.date).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <div className="flex gap-2 text-sm overflow-x-auto">
                                        {session.players.sort((a, b) => b.score - a.score).map((p, i) => (
                                            <span key={p.id} className={i === 0 ? "font-bold text-primary" : ""}>
                                                {p.name}: {p.score}
                                            </span>
                                        ))}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>

            {/* Player Stats Section */}
            <div className="space-y-4">
                <h2 className="text-xl font-bold">{t('stats.playerStatsTitle')}</h2>
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="w-full md:w-[300px]">
                        <Popover open={open} onOpenChange={setOpen}>
                            <PopoverTrigger asChild>
                                <Button
                                    variant="outline"
                                    role="combobox"
                                    aria-expanded={open}
                                    className="w-full justify-between"
                                >
                                    {selectedPlayer
                                        ? uniquePlayers.find((player) => player === selectedPlayer)
                                        : t('stats.selectPlayer')}
                                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-[300px] p-0">
                                <Command>
                                    <CommandInput placeholder={t('stats.searchPlayer')} />
                                    <CommandList>
                                        <CommandEmpty>No player found.</CommandEmpty>
                                        <CommandGroup>
                                            {uniquePlayers.map((player) => (
                                                <CommandItem
                                                    key={player}
                                                    value={player}
                                                    onSelect={(currentValue) => {
                                                        setSelectedPlayer(currentValue === selectedPlayer ? "" : currentValue);
                                                        setOpen(false);
                                                    }}
                                                >
                                                    <Check
                                                        className={cn(
                                                            "mr-2 h-4 w-4",
                                                            selectedPlayer === player ? "opacity-100" : "opacity-0"
                                                        )}
                                                    />
                                                    {player}
                                                </CommandItem>
                                            ))}
                                        </CommandGroup>
                                    </CommandList>
                                </Command>
                            </PopoverContent>
                        </Popover>
                    </div>

                    {selectedPlayer && playerStats ? (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                            <Card>
                                <CardHeader className="py-4">
                                    <CardTitle className="text-sm font-medium text-muted-foreground">{t('stats.totalGames')}</CardTitle>
                                    <div className="text-2xl font-bold">{playerStats.totalGames}</div>
                                </CardHeader>
                            </Card>
                            <Card>
                                <CardHeader className="py-4">
                                    <CardTitle className="text-sm font-medium text-muted-foreground">{t('stats.totalScore')}</CardTitle>
                                    <div className="text-2xl font-bold">{playerStats.totalScore}</div>
                                </CardHeader>
                            </Card>
                            <Card>
                                <CardHeader className="py-4">
                                    <CardTitle className="text-sm font-medium text-muted-foreground">{t('stats.highestScore')}</CardTitle>
                                    <div className="text-2xl font-bold">{playerStats.highestScore}</div>
                                </CardHeader>
                            </Card>
                            <Card>
                                <CardHeader className="py-4">
                                    <CardTitle className="text-sm font-medium text-muted-foreground">{t('stats.averageScore')}</CardTitle>
                                    <div className="text-2xl font-bold">{playerStats.avgScore}</div>
                                </CardHeader>
                            </Card>
                        </div>
                    ) : (
                        <div className="flex items-center text-muted-foreground">
                            <User className="mr-2 h-4 w-4" />
                            {t('stats.noPlayerSelected')}
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
