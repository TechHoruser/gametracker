import { useState, useCallback } from 'react';

export function useRandomizer() {
    const [isRolling, setIsRolling] = useState(false);
    const [lastResult, setLastResult] = useState<number | null>(null);

    const rollDice = useCallback(async (sides: number = 6, durationMs: number = 1000) => {
        setIsRolling(true);
        // Simulate animation delay
        return new Promise<number>((resolve) => {
            setTimeout(() => {
                const result = Math.floor(Math.random() * sides) + 1;
                setLastResult(result);
                setIsRolling(false);
                resolve(result);
            }, durationMs);
        });
    }, []);

    const pickRandomPlayer = useCallback((playerIds: string[], durationMs: number = 2000) => {
        setIsRolling(true);
        return new Promise<string>((resolve) => {
            setTimeout(() => {
                const randomIndex = Math.floor(Math.random() * playerIds.length);
                setIsRolling(false);
                resolve(playerIds[randomIndex]);
            }, durationMs);
        });
    }, []);

    return {
        isRolling,
        lastResult,
        rollDice,
        pickRandomPlayer
    };
}
