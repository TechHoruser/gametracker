import { useState, useEffect, useCallback, useRef } from 'react';

export interface TimerState {
    timeLeft: number; // in seconds
    isActive: boolean;
    isPaused: boolean;
}

export function useTimer(initialDurationSeconds: number = 60) {
    const [timeLeft, setTimeLeft] = useState(initialDurationSeconds);
    const [isActive, setIsActive] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const start = useCallback(() => {
        if (timeLeft > 0) {
            setIsActive(true);
            setIsPaused(false);
        }
    }, [timeLeft]);

    const pause = useCallback(() => {
        setIsPaused(true);
        setIsActive(false);
        if (intervalRef.current) clearInterval(intervalRef.current);
    }, []);

    const reset = useCallback((newDuration?: number) => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setIsActive(false);
        setIsPaused(false);
        setTimeLeft(newDuration ?? initialDurationSeconds);
    }, [initialDurationSeconds]);

    useEffect(() => {
        if (isActive && !isPaused && timeLeft > 0) {
            intervalRef.current = setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev <= 1) {
                        clearInterval(intervalRef.current!);
                        setIsActive(false);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            if (intervalRef.current) clearInterval(intervalRef.current);
        }

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [isActive, isPaused, timeLeft]);

    return {
        timeLeft,
        isActive,
        isPaused,
        start,
        pause,
        reset,
        setDuration: setTimeLeft
    };
}
