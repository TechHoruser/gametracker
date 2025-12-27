export type Language = 'en' | 'es';

export const translations = {
    en: {
        common: {
            back: "Back",
            cancel: "Cancel",
            delete: "Delete",
            save: "Save",
            edit: "Edit",
            confirm: "Confirm",
            continue: "Continue",
        },
        startScreen: {
            title: "GameTracker",
            subtitle: "Manage your board game sessions with ease.",
            play: "Start Game",
            stats: "Stats",
            gameSetup: "Game Setup",
            newConfig: "New",
            editConfig: "Edit",
            deleteConfig: "Delete Configuration",
            continueToPlayers: "Continue to Players",
            deleteConfirmTitle: "Delete Configuration",
            deleteConfirmDesc: "Are you sure you want to delete this configuration? This action cannot be undone.",
            selectLanguage: "Select Language",
            language: "Language",
            changeLanguage: "Change Language"
        },
        templateEditor: {
            editTitle: "Edit Configuration",
            newTitle: "New Configuration",
            name: "Name",
            namePlaceholder: "My Custom Game",
            description: "Description",
            descPlaceholder: "Brief description...",
            initialHealth: "Initial Health / Score",
            victoryCondition: "Victory Condition",
            highestScore: "Highest Score Wins",
            lastStanding: "Last Standing (0 = Defeat)",
            lowestScore: "Lowest Score Wins",
            trackRounds: "Track Rounds",
            gameTools: "Game Tools",
            enableTimer: "Enable Timer",
            enableDice: "Enable Dice",
            enablePicker: "Enable Player Picker",
            players: "Players",
            numberOfPlayers: "Number of Players",
            enforceLimit: "Enforce Limit",
            exceptions: "Exceptions (Asymmetric Starts)",
            player: "Player",
            startsWith: "starts with",
            addException: "Add Exception",
            save: "Save Configuration",
            setPlayerCount: "Set Number of Players",
            randomStartOp: "Random Start Animation",
            playerRange: "Player Range",
            min: "Min",
            max: "Max"
        },
        templateSelector: {
            gameType: "Game Type",
            searchPlaceholder: "Search template...",
            noTemplate: "No template found.",
            selectPlaceholder: "Select a game type..."
        },
        game: {
            setupPlayers: "Setup Players",
            addPlayers: "Add Players",
            enterNames: "Enter names for {count} players",
            playerName: "Player Name",
            addPlayer: "Add",
            addPlayerPlaceholder: "Add another player...",
            minPlayerMsg: "Add at least 1 player to start the game.",
            backToConfig: "Back to Configuration",
            startGame: "Start Game",
            reset: "Reset",
            newGame: "New Game (Clear All)",
            finish: "Finish",
            gameTools: "Game Tools",
            timer: "Timer",
            startPlayer: "Start Player",
            dice: "Dice"
        },
        stats: {
            title: "Game Stats",
            noHistory: "No History Yet",
            noHistoryDesc: "Finish a game to see stats!",
            backToGame: "Back to Game",
            avgScoreTitle: "Average Total Score by Game",
            avgTeamScore: "Avg Team Score",
            recentSessions: "Recent Sessions",
            playerStatsTitle: "Player Statistics",
            searchPlayer: "Search player...",
            selectPlayer: "Select player...",
            totalGames: "Games Played",
            totalScore: "Total Score",
            averageScore: "Average Score",
            highestScore: "Highest Score",
            noPlayerSelected: "Select a player to view stats"
        },
        roundControl: {
            round: "Round"
        },
        scoreCard: {
            noHistory: "No history",
        },
        turnTimer: {
            start: "Start",
            pause: "Pause"
        },
        diceRoller: {
            rolling: "Rolling...",
            rollDice: "Roll Dice"
        },
        playerPicker: {
            title: "Start Player Selector",
            picking: "Picking...",
            pickFirst: "Pick First Player"
        },
        randomStart: {
            selecting: "Selecting First Player...",
            firstPlayer: "will go first!",
        },
    },
    es: {
        common: {
            back: "Volver",
            cancel: "Cancelar",
            delete: "Eliminar",
            save: "Guardar",
            edit: "Editar",
            confirm: "Confirmar",
            continue: "Continuar",
        },
        startScreen: {
            title: "GameTracker",
            subtitle: "Gestiona tus partidas de juegos de mesa con facilidad.",
            play: "Jugar",
            stats: "Estadísticas",
            gameSetup: "Configuración de Partida",
            newConfig: "Nuevo",
            editConfig: "Editar",
            deleteConfig: "Eliminar Configuración",
            continueToPlayers: "Continuar a Jugadores",
            deleteConfirmTitle: "Eliminar Configuración",
            deleteConfirmDesc: "¿Estás seguro de que deseas eliminar esta configuración? Esta acción no se puede deshacer.",
            selectLanguage: "Seleccionar Idioma",
            language: "Idioma",
            changeLanguage: "Cambiar Idioma"
        },
        templateEditor: {
            editTitle: "Editar Configuración",
            newTitle: "Nueva Configuración",
            name: "Nombre",
            namePlaceholder: "Mi Juego Personalizado",
            description: "Descripción",
            descPlaceholder: "Breve descripción...",
            initialHealth: "Salud Inicial / Puntuación",
            victoryCondition: "Condición de Victoria",
            highestScore: "Mayor Puntuación Gana",
            lastStanding: "Último en Pie (0 = Derrota)",
            lowestScore: "Menor Puntuación Gana",
            trackRounds: "Rastrear Rondas",
            gameTools: "Herramientas de Juego",
            enableTimer: "Activar Temporizador",
            enableDice: "Activar Dados",
            enablePicker: "Activar Selección de Jugador",
            players: "Jugadores",
            numberOfPlayers: "Número de Jugadores",
            enforceLimit: "Forzar Límite",
            exceptions: "Excepciones (Inicios Asimétricos)",
            player: "Jugador",
            startsWith: "comienza con",
            addException: "Añadir Excepción",
            save: "Guardar Configuración",
            setPlayerCount: "Establecer rango de jugadores",
            randomStartOp: "Animación jugador inicial",
            playerRange: "Rango de jugadores",
            min: "Mín",
            max: "Máx"
        },
        templateSelector: {
            gameType: "Tipo de Juego",
            searchPlaceholder: "Buscar plantilla...",
            noTemplate: "No se encontró plantilla.",
            selectPlaceholder: "Selecciona un tipo de juego..."
        },
        game: {
            setupPlayers: "Configurar Jugadores",
            addPlayers: "Añadir Jugadores",
            enterNames: "Introduce nombres para {count} jugadores",
            playerName: "Nombre del Jugador",
            addPlayer: "Añadir",
            addPlayerPlaceholder: "Añadir otro jugador...",
            minPlayerMsg: "Añade al menos 1 jugador para comenzar.",
            backToConfig: "Volver a Configuración",
            startGame: "Empezar Partida",
            reset: "Reiniciar",
            newGame: "Nueva Partida (Borrar Todo)",
            finish: "Finalizar",
            gameTools: "Herramientas",
            timer: "Temporizador",
            startPlayer: "Jugador Inicial",
            dice: "Dados"
        },
        stats: {
            title: "Estadísticas",
            noHistory: "Sin Historial",
            noHistoryDesc: "¡Termina una partida para ver estadísticas!",
            backToGame: "Volver al Juego",
            avgScoreTitle: "Puntuación Media por Juego",
            avgTeamScore: "Puntuación Media Equipo",
            recentSessions: "Sesiones Recientes",
            playerStatsTitle: "Estadísticas por Jugador",
            searchPlayer: "Buscar jugador...",
            selectPlayer: "Seleccionar jugador...",
            totalGames: "Partidas Jugadas",
            totalScore: "Puntuación Total",
            averageScore: "Puntuación Media",
            highestScore: "Puntuación Máxima",
            noPlayerSelected: "Selecciona un jugador para ver estadísticas"
        },
        roundControl: {
            round: "Ronda"
        },
        scoreCard: {
            noHistory: "Sin historial",
        },
        turnTimer: {
            start: "Iniciar",
            pause: "Pausar"
        },
        diceRoller: {
            rolling: "Lanzando...",
            rollDice: "Lanzar Dado"
        },
        playerPicker: {
            title: "Selector Jugador Inicial",
            picking: "Eligiendo...",
            pickFirst: "Elegir Primer Jugador"
        },
        randomStart: {
            selecting: "Seleccionando jugador inicial...",
            firstPlayer: "¡comienza la partida!",
        }
    }
};
