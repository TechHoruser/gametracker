import { useState, useCallback } from 'react';
import { Player, ScoreHistoryEntry } from '@/types';

// SRP: Manages score calculations and history, not UI.
export function useScore(initialPlayers: Player[] = []) {
    const [players, setPlayers] = useState<Player[]>(initialPlayers);

    const updateScore = useCallback((playerId: string, delta: number, reason: string = 'Manual Adjustment') => {
        setPlayers(current =>
            current.map(player => {
                if (player.id !== playerId) return player;

                const newScore = player.score + delta;
                const entry: ScoreHistoryEntry = {
                    id: crypto.randomUUID(),
                    timestamp: Date.now(),
                    delta,
                    reason,
                    newScore
                };

                return {
                    ...player,
                    score: newScore,
                    history: [entry, ...player.history]
                };
            })
        );
    }, []);

    const resetScores = useCallback(() => {
        setPlayers(current =>
            current.map(p => ({
                ...p,
                score: 0,
                history: [{
                    id: crypto.randomUUID(),
                    timestamp: Date.now(),
                    delta: 0,
                    reason: 'Reset',
                    newScore: 0
                }]
            }))
        );
    }, []);

    return {
        players,
        setPlayers,
        updateScore,
        resetScores
    };
}
