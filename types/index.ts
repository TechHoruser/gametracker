export type PlayerId = string;

export interface Player {
    id: PlayerId;
    name: string;
    color: string;
    score: number;
    // History of score changes for audit/undo
    history: ScoreHistoryEntry[];
}

export interface ScoreHistoryEntry {
    id: string;
    timestamp: number;
    delta: number;
    reason?: string; // e.g., "Round 1", "Bonus", "Penalty"
    newScore: number;
}

export interface GameState {
    players: Player[];
    activePlayerId: PlayerId | null; // For turn-based games
    round: number;
    status: 'IDLE' | 'PLAYING' | 'PAUSED' | 'FINISHED';
    ruleSetId: string;
    winnerId?: PlayerId | null;
    gameTitle?: string;
}

export interface GameSession {
    id: string;
    date: number; // timestamp
    gameTitle: string;
    players: Player[]; // Snapshot of players and scores
    durationSeconds?: number;
}

export interface GameTemplate {
    id: string;
    name: string;
    description: string;
    defaultScore: number; // Deprecated, use startingHealth/startingScore
    startingHealth?: number; // Preferred over defaultScore
    startingScores?: number[]; // If length > 0, assigns to players in order
    playerCount?: number;
    playerCountRange?: [number, number]; // [min, max]
    enforcePlayerCount?: boolean;
    randomStart?: boolean;
    activePlayerId?: PlayerId | null; // For turn-based games
    activePlayer?: PlayerId | null; // Add this if missing or use activePlayerId
    exceptions?: { playerIndex: number; score: number }[];
    diceConfig?: { enabled: boolean; faces: number; count: number };
    turnBased?: boolean;
    timers?: { game?: number; round?: number; player?: number };
    tools?: {
        timer: boolean;
        dice: boolean;
        playerPicker: boolean;
    };
    roundTracking: boolean;
    winCondition: 'HIGHEST_SCORE' | 'LAST_STANDING_ZERO' | 'LOWEST_SCORE';
}

export interface GameRuleSet {
    id: string;
    name: string;
    description: string;
    // Strategy pattern: rules define how score behaves
    allowNegativeScores: boolean;
    scoringType: 'ADDITIVE' | 'SUBTRACTIVE' | 'SET'; // standard, or countdown (like 501)
}

export interface ThemeConfig {
    mode: 'light' | 'dark' | 'system';
    primaryColor: string; // Hex or Tailwind class
}

// ISP: Interface for persistence to decouple from LocalStorage
export interface StorageService {
    saveGame(state: GameState): void;
    loadGame(): GameState | null;
    clearGame(): void;
    saveSession(session: GameSession): void;
    getSessions(): GameSession[];
}
