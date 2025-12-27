import { GameSession, GameState, StorageService } from '@/types';

const STORAGE_KEY = 'gametracker_state';
const HISTORY_KEY = 'gametracker_history';

class LocalStorageServiceImpl implements StorageService {
    saveGame(state: GameState): void {
        if (typeof window === 'undefined') return;
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (error) {
            console.error('Failed to save game state:', error);
        }
    }

    loadGame(): GameState | null {
        if (typeof window === 'undefined') return null;
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            return stored ? JSON.parse(stored) : null;
        } catch (error) {
            console.error('Failed to load game state:', error);
            return null;
        }
    }

    clearGame(): void {
        if (typeof window === 'undefined') return;
        try {
            localStorage.removeItem(STORAGE_KEY);
        } catch (error) {
            console.error('Failed to clear game state:', error);
        }
    }

    saveSession(session: GameSession): void {
        if (typeof window === 'undefined') return;
        try {
            const history = this.getSessions();
            const updated = [session, ...history];
            localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
        } catch (error) {
            console.error('Failed to save session:', error);
        }
    }

    getSessions(): GameSession[] {
        if (typeof window === 'undefined') return [];
        try {
            const stored = localStorage.getItem(HISTORY_KEY);
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Failed to load history:', error);
            return [];
        }
    }
}

// Singleton instance for dependency injection default
export const storageService = new LocalStorageServiceImpl();
