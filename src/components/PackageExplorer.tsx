import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Download, FileText } from 'lucide-react';
import type { SkillFileItem } from '../types';
import { formatBytes } from '../utils/contrast';

interface PackageExplorerProps {
  files: SkillFileItem[];
}

export function PackageExplorer({ files }: PackageExplorerProps) {
  const [activePath, setActivePath] = useState<string>('SKILL.md');
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [copied, setCopied] = useState(false);

  const filteredFiles = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return files;
    return files.filter((f) => f.path.toLowerCase().includes(q));
  }, [files, search]);

  const grouped = useMemo(() => {
    const map = new Map<string, SkillFileItem[]>();
    for (const file of filteredFiles) {
      const list = map.get(file.folder) || [];
      list.push(file);
      map.set(file.folder, list);
    }
    return Array.from(map.entries());
  }, [filteredFiles]);

  useEffect(() => {
    if (!activePath) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetch(`/api/skill/file?path=${encodeURIComponent(activePath)}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'خطا در بارگذاری فایل');
        if (!cancelled) setContent(data.content);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'خواندن فایل انجام نشد.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [activePath]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setError('کپی در حافظه انجام نشد.');
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-6">
        <div className="space-y-1.5">
          <p className="text-xs text-ink-subtle tabular-nums">{files.length} فایل واقعی · آماده نصب در Claude Code، Cursor، ChatGPT، Gemini و Codex</p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-ink">فایل‌های پکیج اسکیل</h1>
          <p className="text-sm text-ink-muted max-w-[65ch]">
            تمام فایل‌های زیر واقعی و قابل دانلود هستند. می‌توانید هر فایل را بررسی یا کپی کنید و یا کل پوشه استاندارد را به‌صورت ZIP دریافت نمایید.
          </p>
        </div>

        <a
          href="/api/skill/download.zip"
          download="universal-design-intelligence.zip"
          className="inline-flex items-center gap-2 bg-lapis text-white px-4 py-2 text-sm font-medium hover:bg-lapis-hover transition-colors whitespace-nowrap"
        >
          <Download className="w-4 h-4" />
          <span>دانلود ZIP کامل</span>
        </a>
      </div>

      {/* Quick Install Strip for All AIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-b border-hairline pb-6 text-xs leading-[1.75]">
        <div className="space-y-1">
          <p className="font-semibold text-ink">01. نصب در Claude Code</p>
          <p className="text-ink-muted">پوشه را پس از استخراج در مسیر <span className="font-code text-ink">~/.claude/skills/</span> قرار دهید.</p>
        </div>
        <div className="space-y-1">
          <p className="font-semibold text-ink">02. نصب در Cursor / Codex / Windsurf</p>
          <p className="text-ink-muted">فایل <span className="font-code text-ink">adapters/cursor-rule.mdc</span> یا <span className="font-code text-ink">adapters/AGENTS.md</span> را کپی کنید.</p>
        </div>
        <div className="space-y-1">
          <p className="font-semibold text-ink">03. نصب در ChatGPT / Gemini</p>
          <p className="text-ink-muted">متن <span className="font-code text-ink">adapters/universal-system-prompt.md</span> را در System Instructions بگذارید.</p>
        </div>
      </div>

      {/* Split Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border border-hairline bg-surface min-h-[540px]">
        <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-e border-hairline flex flex-col">
          <div className="p-3 border-b border-hairline">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="جستجو در نام فایل‌ها..."
              className="w-full bg-canvas border border-hairline px-3 py-2 text-xs text-ink placeholder:text-ink-subtle focus:border-lapis focus:outline-none"
            />
          </div>
          <div className="overflow-y-auto max-h-[540px] slim-scroll divide-y divide-hairline">
            {grouped.length === 0 && (
              <p className="p-5 text-xs text-ink-subtle">فایلی با این عبارت پیدا نشد.</p>
            )}
            {grouped.map(([folder, items]) => (
              <div key={folder} className="py-2">
                <p className="px-4 py-1 text-[11px] text-ink-subtle font-code">{folder}</p>
                {items.map((file) => {
                  const isActive = activePath === file.path;
                  return (
                    <button
                      key={file.path}
                      type="button"
                      onClick={() => setActivePath(file.path)}
                      className={`w-full text-start px-4 py-2 flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                        isActive ? 'bg-lapis-soft text-lapis font-medium' : 'text-ink hover:bg-canvas'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2 truncate font-code">
                        <FileText className="w-3.5 h-3.5 shrink-0 opacity-70" />
                        <span className="truncate">{file.name}</span>
                      </span>
                      <span className="text-[10px] text-ink-subtle tabular-nums shrink-0">
                        {formatBytes(file.size)}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </aside>

        <div className="lg:col-span-8 flex flex-col min-w-0">
          <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-hairline">
            <span className="font-code text-xs text-ink truncate">{activePath}</span>
            <button
              type="button"
              onClick={handleCopy}
              disabled={!content || loading}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-lapis hover:underline disabled:opacity-40 cursor-pointer whitespace-nowrap"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'کپی شد' : 'کپی محتوا'}</span>
            </button>
          </div>
          {error ? (
            <div className="p-6 text-sm text-red-800">{error}</div>
          ) : loading ? (
            <div className="p-6 space-y-3">
              <div className="h-3 w-2/3 bg-surface-muted animate-pulse" />
              <div className="h-3 w-5/6 bg-surface-muted animate-pulse" />
              <div className="h-3 w-1/2 bg-surface-muted animate-pulse" />
            </div>
          ) : (
            <pre className="p-5 text-xs leading-[1.85] text-ink whitespace-pre-wrap overflow-x-auto max-h-[540px] slim-scroll font-code text-start">
              {content}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
