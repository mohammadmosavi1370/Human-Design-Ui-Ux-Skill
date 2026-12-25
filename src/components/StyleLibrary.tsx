import { useMemo, useState } from 'react';
import { Plus, X } from 'lucide-react';
import type { StyleProfileSummary } from '../types';
import { getContrastRatio, getWcagLabel } from '../utils/contrast';

interface StyleLibraryProps {
  styles: StyleProfileSummary[];
  onRefresh: () => Promise<void>;
}

export function StyleLibrary({ styles, onRefresh }: StyleLibraryProps) {
  const [familyFilter, setFamilyFilter] = useState('All');
  const [selected, setSelected] = useState<StyleProfileSummary | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [form, setForm] = useState({
    id: '',
    name_fa: '',
    name_en: '',
    family: 'Minimal',
    cultural_scope: 'International',
    direction: 'bidi',
    mood: 'calm, crisp',
    best_for: 'web-ui, poster',
    definition: '',
    canvas: '#F8F7F4',
    surface: '#FFFFFF',
    ink: '#161614',
    muted: '#59554E',
    border: '#E4E0D8',
    accent: '#23423D',
    antiPattern: '',
  });

  const families = useMemo(() => {
    const set = new Set(styles.map((s) => s.family));
    return ['All', ...Array.from(set).sort()];
  }, [styles]);

  const filtered = useMemo(
    () => (familyFilter === 'All' ? styles : styles.filter((s) => s.family === familyFilter)),
    [styles, familyFilter]
  );

  async function handleCreateStyle(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFormError(null);
    try {
      const res = await fetch('/api/skill/styles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'خطا در ثبت سبک جدید');
      }
      await onRefresh();
      setShowCreate(false);
      setSelected(data.style);
      setForm({
        ...form,
        id: '',
        name_fa: '',
        name_en: '',
        definition: '',
        antiPattern: '',
      });
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'ثبت سبک انجام نشد.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-6">
        <div className="space-y-1.5">
          <p className="text-xs text-ink-subtle tabular-nums">{styles.length} پروفایل اجرایی با ساختار کامل A تا P</p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-ink">دانشنامه سبک‌های طراحی</h1>
          <p className="text-sm text-ink-muted max-w-[65ch]">
            هر سبک یک فایل مستقل و قابل ویرایش در <span className="font-code text-xs text-ink">references/styles/</span> است و بلافاصله در موتور هوش مصنوعی و فایل ZIP نهایی قرار می‌گیرد.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreate(true)}
          className="inline-flex items-center gap-2 bg-lapis text-white px-4 py-2 text-sm font-medium hover:bg-lapis-hover transition-colors cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          <span>افزودن سبک جدید</span>
        </button>
      </div>

      {/* Interactive Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1 bg-surface-muted p-1 w-fit">
        {families.map((fam) => (
          <button
            key={fam}
            type="button"
            onClick={() => setFamilyFilter(fam)}
            className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              familyFilter === fam ? 'bg-surface text-ink' : 'text-ink-muted hover:text-ink'
            }`}
          >
            {fam === 'All' ? `همه (${styles.length})` : fam}
          </button>
        ))}
      </div>

      {/* Style Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((style) => {
          const ratio = getContrastRatio(style.palette.ink, style.palette.canvas);
          return (
            <button
              key={style.id}
              type="button"
              onClick={() => setSelected(style)}
              className="text-start bg-surface border border-hairline hover:border-ink transition-colors flex flex-col cursor-pointer group"
            >
              {/* 60-30-10 Live Color Strip */}
              <div className="grid grid-cols-12 h-16 border-b border-hairline w-full">
                <div className="col-span-6" style={{ backgroundColor: style.palette.canvas }} />
                <div className="col-span-3" style={{ backgroundColor: style.palette.surface }} />
                <div className="col-span-2" style={{ backgroundColor: style.palette.ink }} />
                <div className="col-span-1" style={{ backgroundColor: style.palette.accent }} />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4 w-full">
                <div className="space-y-2">
                  <p className="text-[11px] text-ink-subtle">
                    {style.family} · {style.cultural_scope} · {style.direction.toUpperCase()}
                  </p>
                  <h2 className="text-base font-semibold text-ink group-hover:text-lapis transition-colors">
                    {style.name_fa}
                  </h2>
                  <p className="font-editorial text-lg leading-none text-ink-muted ltr-isolate text-start">
                    {style.name_en}
                  </p>
                  <p className="text-xs leading-[1.7] text-ink-muted line-clamp-2 pt-1">
                    {style.definition}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-hairline text-[11px] text-ink-subtle tabular-nums">
                  <span className="font-code">{style.palette.accent}</span>
                  <span>کنتراست {ratio ? `${ratio.toFixed(1)}:1 · ${getWcagLabel(ratio)}` : '—'}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Style Detail Drawer/Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selected.name_fa}
        >
          <div className="bg-surface border border-hairline w-full max-w-4xl max-h-[88vh] flex flex-col">
            <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-hairline">
              <div>
                <p className="text-xs text-ink-subtle">
                  {selected.id} · {selected.family} · {selected.cultural_scope}
                </p>
                <h2 className="text-xl font-semibold text-ink mt-1">
                  {selected.name_fa} — <span className="font-editorial font-normal text-2xl">{selected.name_en}</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-2 text-ink-muted hover:text-ink cursor-pointer"
                aria-label="بستن"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 space-y-6 slim-scroll">
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {Object.entries(selected.palette).map(([key, hex]) => (
                  <div key={key} className="border border-hairline">
                    <div className="h-12 border-b border-hairline" style={{ backgroundColor: hex }} />
                    <div className="p-2">
                      <p className="text-[10px] text-ink-subtle">{key}</p>
                      <p className="text-[11px] font-code text-ink">{hex}</p>
                    </div>
                  </div>
                ))}
              </div>

              <pre className="bg-canvas border border-hairline p-5 text-xs leading-[1.85] text-ink whitespace-pre-wrap font-code overflow-x-auto">
                {selected.rawMarkdown}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* Add Custom Style Modal */}
      {showCreate && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="افزودن سبک جدید"
        >
          <form
            onSubmit={handleCreateStyle}
            className="bg-surface border border-hairline w-full max-w-2xl max-h-[90vh] flex flex-col"
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-hairline">
              <h2 className="text-lg font-semibold text-ink">ساخت پروفایل سبک اجرایی جدید (A–P)</h2>
              <button
                type="button"
                onClick={() => setShowCreate(false)}
                className="p-2 text-ink-muted hover:text-ink cursor-pointer"
                aria-label="بستن"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 space-y-4 slim-scroll text-sm">
              {formError && (
                <div className="border border-red-300 bg-red-50/50 px-4 py-2.5 text-xs text-red-800">
                  {formError}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1 block">
                  <span className="text-xs text-ink-muted">شناسه انگلیسی (kebab-case)</span>
                  <input
                    required
                    value={form.id}
                    onChange={(e) => setForm({ ...form, id: e.target.value })}
                    placeholder="tehran-architectural"
                    className="w-full border border-hairline bg-canvas px-3 py-2 font-code text-xs"
                  />
                </label>
                <label className="space-y-1 block">
                  <span className="text-xs text-ink-muted">نام فارسی</span>
                  <input
                    required
                    value={form.name_fa}
                    onChange={(e) => setForm({ ...form, name_fa: e.target.value })}
                    placeholder="معماری معاصر تهران"
                    className="w-full border border-hairline bg-canvas px-3 py-2 text-sm"
                  />
                </label>
                <label className="space-y-1 block">
                  <span className="text-xs text-ink-muted">نام انگلیسی</span>
                  <input
                    required
                    value={form.name_en}
                    onChange={(e) => setForm({ ...form, name_en: e.target.value })}
                    placeholder="Tehran Architectural"
                    className="w-full border border-hairline bg-canvas px-3 py-2 text-sm ltr-isolate"
                  />
                </label>
                <label className="space-y-1 block">
                  <span className="text-xs text-ink-muted">خانواده سبک</span>
                  <select
                    value={form.family}
                    onChange={(e) => setForm({ ...form, family: e.target.value })}
                    className="w-full border border-hairline bg-canvas px-3 py-2 text-sm"
                  >
                    <option value="Minimal">Minimal</option>
                    <option value="Luxury">Luxury</option>
                    <option value="Cultural">Cultural</option>
                    <option value="Experimental">Experimental</option>
                    <option value="Natural">Natural</option>
                    <option value="Historical">Historical</option>
                    <option value="Cinematic">Cinematic</option>
                    <option value="Tech">Tech</option>
                  </select>
                </label>
                <label className="space-y-1 block">
                  <span className="text-xs text-ink-muted">حوزه فرهنگی</span>
                  <input
                    value={form.cultural_scope}
                    onChange={(e) => setForm({ ...form, cultural_scope: e.target.value })}
                    className="w-full border border-hairline bg-canvas px-3 py-2 text-sm"
                  />
                </label>
                <label className="space-y-1 block">
                  <span className="text-xs text-ink-muted">جهت نوشتار</span>
                  <select
                    value={form.direction}
                    onChange={(e) => setForm({ ...form, direction: e.target.value })}
                    className="w-full border border-hairline bg-canvas px-3 py-2 text-sm"
                  >
                    <option value="rtl">RTL</option>
                    <option value="bidi">Bidi (دوزبانه)</option>
                    <option value="ltr">LTR</option>
                  </select>
                </label>
              </div>

              <label className="space-y-1 block">
                <span className="text-xs text-ink-muted">تعریف و فلسفه سبک</span>
                <textarea
                  required
                  rows={2}
                  value={form.definition}
                  onChange={(e) => setForm({ ...form, definition: e.target.value })}
                  placeholder="توضیح مختصر درباره ساختار بصری و دلیل تمایز این سبک..."
                  className="w-full border border-hairline bg-canvas px-3 py-2 text-sm"
                />
              </label>

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {(['canvas', 'surface', 'ink', 'muted', 'border', 'accent'] as const).map((key) => (
                  <label key={key} className="space-y-1 block">
                    <span className="text-[11px] text-ink-muted">{key}</span>
                    <input
                      value={form[key]}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                      className="w-full border border-hairline bg-canvas px-2 py-1.5 font-code text-[11px]"
                    />
                  </label>
                ))}
              </div>

              <label className="space-y-1 block">
                <span className="text-xs text-ink-muted">ضدالگوهای کلیدی (Anti-Patterns)</span>
                <input
                  value={form.antiPattern}
                  onChange={(e) => setForm({ ...form, antiPattern: e.target.value })}
                  placeholder="مثلاً: پرهیز از کاشی‌کاری تزئینی اجباری و سایه‌های سنگین"
                  className="w-full border border-hairline bg-canvas px-3 py-2 text-sm"
                />
              </label>
            </div>

            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-hairline">
              <button
                type="button"
                onClick={() => setShowCreate(false)}
                className="px-4 py-2 text-sm text-ink-muted hover:text-ink cursor-pointer"
              >
                انصراف
              </button>
              <button
                type="submit"
                disabled={saving}
                className="bg-lapis text-white px-5 py-2 text-sm font-medium hover:bg-lapis-hover disabled:opacity-50 cursor-pointer"
              >
                {saving ? 'در حال ذخیره...' : 'ذخیره در پکیج اسکیل'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
