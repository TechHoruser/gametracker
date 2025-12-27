import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TemplateSelector } from "@/components/features/template-selector";
import { TemplateEditor } from "@/components/features/template-editor";
import { getTemplate, getTemplates, deleteTemplate } from "@/services/game-templates";
import { useGame } from "@/context/GameContext";
import { Dices, LineChart, Plus, Edit2, Trash2, Play, Globe } from "lucide-react";
import Link from "next/link";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { useLanguage } from "@/context/LanguageContext";

export function StartScreen({ onStart }: { onStart: () => void }) {
    const { currentTemplateId, applyTemplate } = useGame();
    const { t, language, setLanguage } = useLanguage();
    const [view, setView] = useState<'HOME' | 'CONFIG'>('HOME');
    const [isEditing, setIsEditing] = useState(false);
    const [showEditor, setShowEditor] = useState(false);
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [showLanguageModal, setShowLanguageModal] = useState(false);

    // Initial load
    useEffect(() => {
        // Ensure templates are loaded or refreshed
    }, [refreshTrigger]);

    const handleEdit = () => {
        setIsEditing(true);
        setShowEditor(true);
    };

    const handleCreate = () => {
        setIsEditing(false); // Creating new
        setShowEditor(true);
    };

    const handleDelete = () => {
        setShowDeleteConfirm(true);
    };

    const confirmDelete = () => {
        deleteTemplate(currentTemplateId);
        applyTemplate('standard'); // Reset to standard
        setRefreshTrigger(prev => prev + 1);
        setShowDeleteConfirm(false);
    };

    const handleSaveConfig = () => {
        setShowEditor(false);
        setRefreshTrigger(prev => prev + 1);
        // If we just edited/created, we might want to select it, but storage saves it.
        // TemplateSelector handles the refresh via its own effect on mount, but we might need to force it.
        // Actually TemplateSelector uses getTemplates() on mount.
        // We'll increment key of TemplateSelector to force re-mount if needed, or pass refreshing prop.
    };

    if (view === 'HOME') {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-muted/20 gap-8">
                <div className="text-center space-y-2">
                    <h1 className="text-4xl font-bold flex items-center justify-center gap-3">
                        <Dices className="h-10 w-10 text-primary" /> {t('startScreen.title')}
                    </h1>
                    <p className="text-muted-foreground">{t('startScreen.subtitle')}</p>
                </div>

                <div className="grid gap-4 w-full max-w-sm">
                    <Button size="lg" className="w-full text-lg h-14" onClick={() => setView('CONFIG')}>
                        <Play className="mr-2 h-5 w-5" /> {t('startScreen.play')}
                    </Button>

                    <Link href="/stats" className="w-full">
                        <Button variant="secondary" size="lg" className="w-full text-lg h-14">
                            <LineChart className="mr-2 h-5 w-5" /> {t('startScreen.stats')}
                        </Button>
                    </Link>
                </div>

                <div className="fixed bottom-4 right-4">
                    <Button variant="ghost" size="sm" className="opacity-50 hover:opacity-100" onClick={() => setShowLanguageModal(true)}>
                        <Globe className="h-4 w-4 mr-2" />
                        {language === 'en' ? 'English' : 'Español'}
                    </Button>
                </div>

                <Dialog open={showLanguageModal} onOpenChange={setShowLanguageModal}>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>{t('startScreen.selectLanguage')}</DialogTitle>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <Button variant={language === 'en' ? 'default' : 'outline'} onClick={() => { setLanguage('en'); setShowLanguageModal(false); }}>
                                English
                            </Button>
                            <Button variant={language === 'es' ? 'default' : 'outline'} onClick={() => { setLanguage('es'); setShowLanguageModal(false); }}>
                                Español
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </main>
        );
    }

    // Config View
    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-muted/20">
            {showEditor ? (
                <TemplateEditor
                    template={isEditing ? getTemplate(currentTemplateId) : null}
                    onSave={handleSaveConfig}
                    onCancel={() => setShowEditor(false)}
                />
            ) : (
                <Card className="w-full max-w-md">
                    <CardHeader>
                        <CardTitle className="text-center text-3xl">{t('startScreen.gameSetup')}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div key={refreshTrigger}>
                            <TemplateSelector onSelect={(id) => applyTemplate(id)} />
                        </div>

                        <div className="flex w-full gap-2">
                            <Button className="flex-1" variant="outline" size="sm" onClick={handleCreate} title="Create New Configuration">
                                <Plus className="h-4 w-4 mr-2" /> {t('startScreen.newConfig')}
                            </Button>
                            <Button className="flex-1" variant="outline" size="sm" onClick={handleEdit} disabled={currentTemplateId === 'standard' || currentTemplateId === 'mistborn'} title="Edit Configuration">
                                <Edit2 className="h-4 w-4 mr-2" /> {t('startScreen.editConfig')}
                            </Button>
                            <Button className="flex-1" variant="destructive" size="sm" onClick={handleDelete} disabled={currentTemplateId === 'standard' || currentTemplateId === 'mistborn'} title={t('startScreen.deleteConfig')}>
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>

                        <div className="pt-4 border-t">
                            <Button className="w-full" size="lg" onClick={onStart}>
                                {t('startScreen.continueToPlayers')}
                            </Button>
                            <Button variant="ghost" className="w-full mt-2" onClick={() => setView('HOME')}>
                                {t('common.back')}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            )}
            {/* Delete Confirmation Dialog */}
            <Dialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{t('startScreen.deleteConfirmTitle')}</DialogTitle>
                        <DialogDescription>
                            {t('startScreen.deleteConfirmDesc')}
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="ghost" onClick={() => setShowDeleteConfirm(false)}>{t('common.cancel')}</Button>
                        <Button variant="destructive" onClick={confirmDelete}>{t('common.delete')}</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </main>
    );
}

