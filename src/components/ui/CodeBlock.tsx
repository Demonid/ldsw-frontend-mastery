import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

export interface CodeBlockProps {
  code: string;
  language: string;
  title?: string;
  maxHeightClass?: string;
}

export function CodeBlock({
  code,
  language,
  title,
  maxHeightClass = 'max-h-[420px]',
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    let success = false;
    try {
      await navigator.clipboard.writeText(code);
      success = true;
    } catch {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = code;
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

    if (!success) return;

    setCopied(true);
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopied(false);
      timeoutRef.current = null;
    }, 1800);
  };

  const normalizedCode = code.replace(/\r\n/g, '\n');
  const lines = normalizedCode.split('\n');

  return (
    <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#0A0A0C]">
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-[#111115] px-3.5 py-2">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.12]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.09]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.06]" />
          </div>
          <div className="flex min-w-0 items-center gap-2 font-mono text-[11px]">
            {title ? (
              <span className="truncate text-zinc-300">{title}</span>
            ) : null}
            {title ? <span className="text-zinc-600">·</span> : null}
            <span className="shrink-0 uppercase tracking-wider text-zinc-500">
              {language}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className={[
            'inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2 py-1 font-mono text-[11px] transition-colors',
            copied
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
              : 'border-white/[0.08] bg-white/[0.03] text-zinc-400 hover:border-white/[0.16] hover:bg-white/[0.06] hover:text-zinc-100',
          ].join(' ')}
          aria-label={copied ? 'Código copiado' : 'Copiar código'}
        >
          {copied ? (
            <>
              <Check className="h-3 w-3" />
              <span>Copiado</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>Copiar</span>
            </>
          )}
        </button>
      </div>

      <div className={`overflow-auto ${maxHeightClass}`}>
        <pre className="py-3 font-mono text-[12.5px] leading-6 text-zinc-200">
          <code className="block min-w-max">
            {lines.map((line, index) => (
              <div
                key={index}
                className="flex px-3.5 transition-colors hover:bg-white/[0.02]"
              >
                <span
                  className="mr-4 inline-block w-7 shrink-0 select-none text-right text-zinc-600 tabular-nums"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <span className="whitespace-pre text-zinc-200">
                  {line.length > 0 ? line : ' '}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
