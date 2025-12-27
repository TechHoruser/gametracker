import { GameTemplate } from "@/types";

const CUSTOM_TEMPLATES_KEY = 'gametracker_custom_templates';

export const DEFAULT_TEMPLATES: GameTemplate[] = [
    {
        id: 'standard',
        name: 'Standard Game',
        description: 'All players start with 0 points. Highest score wins.',
        defaultScore: 0,
        startingHealth: 0,
        roundTracking: false,
        winCondition: 'HIGHEST_SCORE',
        tools: {
            timer: true,
            dice: true,
            playerPicker: true
        }
    },
    {
        id: 'mistborn',
        name: 'Nacidos de la Bruma (Mistborn)',
        description: 'P1: 38HP, P2: 40HP. Round tracking. First to 0 loses.',
        defaultScore: 40,
        startingHealth: 40,
        startingScores: [38, 40], // P1, P2
        roundTracking: true,
        winCondition: 'LAST_STANDING_ZERO',
        tools: {
            timer: false,
            dice: false,
            playerPicker: true
        }
    }
];

export function getTemplates(): GameTemplate[] {
    if (typeof window === 'undefined') return DEFAULT_TEMPLATES;
    try {
        const custom = localStorage.getItem(CUSTOM_TEMPLATES_KEY);
        const parsedCustom = custom ? JSON.parse(custom) : [];
        return [...DEFAULT_TEMPLATES, ...parsedCustom];
    } catch (e) {
        return DEFAULT_TEMPLATES;
    }
}

export function getTemplate(id: string): GameTemplate {
    const all = getTemplates();
    return all.find(t => t.id === id) || DEFAULT_TEMPLATES[0];
}

export function saveTemplate(template: GameTemplate): void {
    if (typeof window === 'undefined') return;
    try {
        const custom = getCustomTemplates();
        const index = custom.findIndex(t => t.id === template.id);

        if (index >= 0) {
            custom[index] = template;
        } else {
            custom.push(template);
        }

        localStorage.setItem(CUSTOM_TEMPLATES_KEY, JSON.stringify(custom));
    } catch (e) {
        console.error("Failed to save template", e);
    }
}

export function deleteTemplate(id: string): void {
    if (typeof window === 'undefined') return;
    try {
        const custom = getCustomTemplates();
        const filtered = custom.filter(t => t.id !== id);
        localStorage.setItem(CUSTOM_TEMPLATES_KEY, JSON.stringify(filtered));
    } catch (e) {
        console.error("Failed to delete template", e);
    }
}

function getCustomTemplates(): GameTemplate[] {
    if (typeof window === 'undefined') return [];
    const custom = localStorage.getItem(CUSTOM_TEMPLATES_KEY);
    return custom ? JSON.parse(custom) : [];
}
