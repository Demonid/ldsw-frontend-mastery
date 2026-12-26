import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  Check,
  Copy,
  Download,
  FileJson,
  RotateCcw,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import type { UseProgressResult } from '../../hooks/useProgress';
import { useBodyScrollLock } from '../../hooks';
import type { ToastType } from '../../types';

export interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: UseProgressResult;
  onNotify: (input: { type: ToastType; title: string; description?: string }) => void;
}

export function SettingsModal({
  isOpen,
  onClose,
  progress,
  onNotify,
}: SettingsModalProps) {
  const [importText, setImportText] = useState('');
  const [importError, setImportError] = useState<string | null>(null);
  const [copiedJson, setCopiedJson] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const resetTimerRef = useRef<number | null>(null);

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) {
      setConfirmReset(false);
      setImportError(null);
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleDownloadJson = () => {
    progress.downloadProgressJson();
    onNotify({
      type: 'success',
      title: 'Respaldo exportado',
      description: 'Se descargó el archivo JSON con tu progreso actual.',
    });
  };

  const handleCopyJson = async () => {
    const json = progress.exportProgressJson();
    let success = false;
    try {
      await navigator.clipboard.writeText(json);
      success = true;
    } catch {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = json;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        success = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }

    if (!success) {
      onNotify({
        type: 'error',
        title: 'No se pudo copiar',
        description: 'Descarga el archivo JSON directamente o revisa permisos del portapapeles.',
      });
      return;
    }

    setCopiedJson(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedJson(false);
      copyTimerRef.current = null;
    }, 1800);

    onNotify({
      type: 'success',
      title: 'JSON copiado al portapapeles',
      description: 'Puedes guardarlo en tu respaldo personal.',
    });
  };

  const runImport = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) {
      setImportError('Pega un JSON válido o selecciona un archivo .json antes de importar.');
      return;
    }

    const result = progress.importProgressJson(trimmed);
    if (!result.ok) {
      setImportError(result.error);
      onNotify({
        type: 'error',
        title: 'Error al importar respaldo',
        description: result.error,
      });
      return;
    }

    setImportError(null);
    setImportText('');
    onNotify({
      type: 'success',
      title: 'Progreso importado',
      description: 'Tu estado local fue restaurado correctamente.',
    });
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      setImportText(content);
      runImport(content);
    };
    reader.onerror = () => {
      setImportError('No se pudo leer el archivo seleccionado.');
    };
    reader.readAsText(file, 'utf-8');
  };

  const handleLoadDemo = () => {
    const loaded = progress.loadDemoProgress();
    if (loaded) {
      setImportError(null);
      setConfirmReset(false);
      onNotify({
        type: 'celebration',
        title: 'Progreso demo cargado',
        description: 'Se cargaron métricas, retos, proyectos y 16 semanas de actividad.',
      });
    } else {
      onNotify({
        type: 'error',
        title: 'Demo no disponible',
        description: 'No se encontró un generador de datos de demostración.',
      });
    }
  };

  const handleResetClick = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = window.setTimeout(() => {
        setConfirmReset(false);
        resetTimerRef.current = null;
      }, 4500);
      return;
    }

    progress.resetProgress();
    setConfirmReset(false);
    setImportError(null);
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
    onNotify({
      type: 'info',
      title: 'Progreso reiniciado',
      description: 'Todos los datos locales fueron restablecidos a cero.',
    });
  };

  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="settings-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, pointerEvents: 'none' }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="settings-modal-title"
        >
          <motion.div
            key="settings-panel"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0A0A0C] shadow-[0_24px_80px_-16px_rgba(0,0,0,0.95)]"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#111115] text-cyan-400">
                  <FileJson className="h-4 w-4" />
                </span>
                <div>
                  <h2
                    id="settings-modal-title"
                    className="text-base font-semibold tracking-tight text-zinc-100"
                  >
                    Configuración y Respaldo JSON
                  </h2>
                  <p className="text-xs text-zinc-500">
                    LDSW Mastery (UDGVirtual · 8 Semestres · 336 cr.). Todo tu progreso vive en{' '}
                    <span className="font-mono text-zinc-400">localStorage</span>.
                    Exporta o restaura en cualquier momento.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1.5 text-zinc-500 transition-colors hover:bg-white/[0.06] hover:text-zinc-200"
                aria-label="Cerrar configuración"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
              {/* Summary strip */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-white/[0.08] bg-[#111115] p-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Progreso
                  </p>
                  <p className="mt-1 font-mono text-lg font-semibold text-zinc-100 tabular-nums">
                    {progress.metrics.globalPercentage}%
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-[#111115] p-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Retos
                  </p>
                  <p className="mt-1 font-mono text-lg font-semibold text-emerald-300 tabular-nums">
                    {progress.metrics.solvedChallenges}/{progress.metrics.totalChallenges}
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-[#111115] p-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Racha
                  </p>
                  <p className="mt-1 font-mono text-lg font-semibold text-cyan-300 tabular-nums">
                    {progress.metrics.currentStreak}d
                  </p>
                </div>
              </div>

              {/* Export section */}
              <section className="space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Exportar respaldo
                </h3>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={handleDownloadJson}
                    className="flex items-center justify-center gap-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-4 py-2.5 text-sm font-medium text-cyan-300 transition-colors hover:border-cyan-400/50 hover:bg-cyan-500/15"
                  >
                    <Download className="h-4 w-4" />
                    <span>Descargar .json</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className={[
                      'flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors',
                      copiedJson
                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                        : 'border-white/[0.1] bg-[#111115] text-zinc-200 hover:border-white/[0.18] hover:bg-white/[0.06]',
                    ].join(' ')}
                  >
                    {copiedJson ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copiar JSON</span>
                      </>
                    )}
                  </button>
                </div>
              </section>

              {/* Import section */}
              <section className="space-y-2.5 border-t border-white/[0.08] pt-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Importar respaldo
                  </h3>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#111115] px-2.5 py-1 text-xs font-medium text-zinc-300 transition-colors hover:border-white/[0.18] hover:text-white"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    <span>Subir archivo .json</span>
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={handleFileChange}
                    className="hidden"
                    aria-label="Seleccionar archivo JSON de respaldo"
                  />
                </div>

                <textarea
                  value={importText}
                  onChange={(event) => {
                    setImportText(event.target.value);
                    if (importError) setImportError(null);
                  }}
                  rows={5}
                  placeholder='{"version": 1, "topics": {}, "challenges": {}, "projects": {}, "activity": {}}'
                  className="w-full resize-y rounded-xl border border-white/[0.08] bg-[#000000] p-3 font-mono text-xs leading-relaxed text-zinc-200 placeholder-zinc-600 outline-none transition-colors focus:border-cyan-500/40"
                  aria-label="Contenido JSON para importar"
                />

                {importError ? (
                  <div
                    className="flex items-start gap-2 rounded-lg border border-rose-500/25 bg-rose-500/10 px-3 py-2 text-xs text-rose-300"
                    role="alert"
                  >
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>{importError}</span>
                  </div>
                ) : null}

                <button
                  type="button"
                  onClick={() => runImport(importText)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-[#111115] px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-white/[0.2] hover:bg-white/[0.07]"
                >
                  <Upload className="h-4 w-4 text-cyan-400" />
                  <span>Importar JSON</span>
                </button>
              </section>

              {/* Demo & Danger zone */}
              <section className="space-y-3 border-t border-white/[0.08] pt-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Datos de prueba y reinicio
                </h3>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={handleLoadDemo}
                    className="flex items-center justify-center gap-2 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-4 py-2.5 text-sm font-medium text-indigo-300 transition-colors hover:border-indigo-400/50 hover:bg-indigo-500/15"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Cargar progreso demo</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleResetClick}
                    className={[
                      'flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors',
                      confirmReset
                        ? 'border-rose-500/60 bg-rose-500/20 text-rose-200 shadow-[0_0_20px_-8px_rgba(244,63,94,0.5)]'
                        : 'border-rose-500/25 bg-rose-500/5 text-rose-300 hover:border-rose-500/40 hover:bg-rose-500/10',
                    ].join(' ')}
                  >
                    {confirmReset ? (
                      <>
                        <AlertTriangle className="h-4 w-4" />
                        <span>Confirmar reinicio</span>
                      </>
                    ) : (
                      <>
                        <RotateCcw className="h-4 w-4" />
                        <span>Reiniciar progreso</span>
                      </>
                    )}
                  </button>
                </div>

                {confirmReset ? (
                  <p className="text-center text-xs text-rose-300/90">
                    Haz clic nuevamente en &ldquo;Confirmar reinicio&rdquo; para borrar todo tu progreso local.
                  </p>
                ) : null}
              </section>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#111115]/50 px-6 py-3">
              <span className="font-mono text-[10px] text-zinc-500">
                Schema v{progress.state.version}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-white/[0.1] bg-[#111115] px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/[0.2] hover:bg-white/[0.06]"
              >
                Listo
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
