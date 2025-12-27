"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { GameSession, GameState, Player } from '@/types';
import { useScore } from '@/hooks/useScore';
import { storageService } from '@/services/storage.service';
import { getTemplate } from '@/services/game-templates';

interface GameContextType {
    players: Player[];
    updateScore: (playerId: string, delta: number, reason?: string) => void;
    resetScores: () => void;
    addPlayer: (name: string, color: string) => void;
    removePlayer: (playerId: string) => void;
    resetGame: () => void;
    finishGame: () => void;
    gameTitle: string;
    setGameTitle: (title: string) => void;
    // Template & Round Support
    currentTemplateId: string;
    applyTemplate: (templateId: string) => void;
    round: number;
    nextRound: () => void;
    prevRound: () => void;
    isLoading: boolean;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: React.ReactNode }) {
    const { players, setPlayers, updateScore, resetScores } = useScore();
    const [gameTitle, setGameTitle] = useState("Game Night");
    const [currentTemplateId, setCurrentTemplateId] = useState("standard");
    const [round, setRound] = useState(1);
    const [isLoading, setIsLoading] = useState(true);

    // Load from storage on mount
    useEffect(() => {
        const saved = storageService.loadGame();
        if (saved) {
            if (saved.players) setPlayers(saved.players);
            if (saved.gameTitle) setGameTitle(saved.gameTitle);
            if (saved.round) setRound(saved.round);
            if (saved.ruleSetId) setCurrentTemplateId(saved.ruleSetId); // Mapping ruleSetId to template for now
        }
        setIsLoading(false);
    }, [setPlayers]);

    // Save to storage on change
    useEffect(() => {
        if (!isLoading) {
            storageService.saveGame({
                players,
                activePlayerId: null,
                round,
                status: 'IDLE',
                ruleSetId: currentTemplateId,
                gameTitle
            });
        }
    }, [players, gameTitle, round, currentTemplateId, isLoading]);

    const addPlayer = (name: string, color: string) => {
        const template = getTemplate(currentTemplateId);

        setPlayers(current => {
            // Determine starting score based on dynamic index
            let startScore = template.defaultScore;
            const nextIndex = current.length;

            if (template.startingScores && template.startingScores[nextIndex] !== undefined) {
                startScore = template.startingScores[nextIndex];
            }

            const newPlayer: Player = {
                id: crypto.randomUUID(),
                name,
                color,
                score: startScore,
                history: []
            };

            return [...current, newPlayer];
        });
    };

    const removePlayer = (playerId: string) => {
        setPlayers(prev => prev.filter(p => p.id !== playerId));
    };

    const resetGame = () => {
        setPlayers([]);
        setGameTitle("Game Night");
        setRound(1);
        setCurrentTemplateId("standard");
        storageService.clearGame();
    };

    const applyTemplate = (templateId: string) => {
        const template = getTemplate(templateId);
        setCurrentTemplateId(templateId);
        setRound(1);

        // If players exist, reset their scores based on template
        // If Mistborn (asymmetric), we need to handle specific index logic or just default
        // For now, simpler logic: Reset all to default, then apply specific if array exists

        setPlayers(current => current.map((p, index) => {
            let startScore = template.defaultScore;
            if (template.startingScores && template.startingScores[index] !== undefined) {
                startScore = template.startingScores[index];
            }

            return {
                ...p,
                score: startScore,
                history: [] // Clear history on template change
            };
        }));
    };

    const nextRound = () => setRound(r => r + 1);
    const prevRound = () => setRound(r => Math.max(1, r - 1));

    const finishGame = () => {
        if (players.length === 0) return;

        storageService.saveSession({
            id: crypto.randomUUID(),
            date: Date.now(),
            gameTitle,
            players,
            durationSeconds: 0
        });

        // Reset for next game, re-applying current template defaults
        applyTemplate(currentTemplateId);
        setGameTitle("Game Night");
        // Note: applyTemplate calls setPlayers, which triggers storage save. 
        // We explicitly clear storage meta-data if needed but saving new state is fine.
    };

    return (
        <GameContext.Provider value={{
            players, updateScore, resetScores, addPlayer, removePlayer, resetGame,
            finishGame, gameTitle, setGameTitle, isLoading,
            currentTemplateId, applyTemplate, round, nextRound, prevRound
        }}>
            {children}
        </GameContext.Provider>
    );
}

export function useGame() {
    const context = useContext(GameContext);
    if (context === undefined) {
        throw new Error('useGame must be used within a GameProvider');
    }
    return context;
}
