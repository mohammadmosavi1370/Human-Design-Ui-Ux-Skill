import { useState } from 'react';
import { ArrowLeft, Check, Copy, RotateCcw, Send } from 'lucide-react';
import type {
  AnalyzeStepResponse,
  CulturalScopeChoice,
  DesignBriefResult,
  OutputLanguageChoice,
} from '../types';
import { getContrastRatio, getWcagLabel } from '../utils/contrast';

const EXAMPLE_PROMPTS = [
  'Create a luxury perfume campaign poster.',
  'Design a modern SaaS analytics dashboard for B2B teams.',
  'Create a product launch page for a Japanese ceramic brand.',
  'Entwirf ein klares Dashboard für ein Ingenieurbüro.',
  'یه پوستر لوکس برای عطر بساز.',
  'صمم هوية بصرية معاصرة لمنصة مالية عربية.',
];

const COUNTRY_PRESETS: Array<{
  id: string;
  countryLabel: string;
  languageHint: string;
  scope: CulturalScopeChoice;
  language: OutputLanguageChoice;
  countryName: string;
}> = [
  { id: 'global', countryLabel: 'Global / International', languageHint: 'Continues in English (LTR)', scope: 'international', language: 'en', countryName: 'International' },
  { id: 'germany', countryLabel: 'Germany', languageHint: 'Continues in Deutsch (LTR)', scope: 'country-specific', language: 'auto-country', countryName: 'Germany' },
  { id: 'japan', countryLabel: 'Japan', languageHint: 'Continues in 日本語 (LTR)', scope: 'country-specific', language: 'auto-country', countryName: 'Japan' },
  { id: 'france', countryLabel: 'France', languageHint: 'Continues in Français (LTR)', scope: 'country-specific', language: 'auto-country', countryName: 'France' },
  { id: 'turkey', countryLabel: 'Turkey', languageHint: 'Continues in Türkçe (LTR)', scope: 'country-specific', language: 'auto-country', countryName: 'Turkey' },
  { id: 'mena', countryLabel: 'UAE / Arab World', languageHint: 'Continues in العربية (RTL)', scope: 'arabic-local', language: 'ar', countryName: 'UAE' },
  { id: 'iran', countryLabel: 'Iran', languageHint: 'Continues in فارسی (RTL)', scope: 'iran-local', language: 'fa', countryName: 'Iran' },
  { id: 'other', countryLabel: 'Other country...', languageHint: 'Type any country below', scope: 'country-specific', language: 'auto-country', countryName: '' },
];

const DESIGN_SCOPE_OPTIONS: Array<{ id: 'local' | 'international' | 'hybrid'; label: string; hint: string }> = [
  { id: 'local', label: 'Local to my country', hint: 'Native language, market cues & typography' },
  { id: 'international', label: 'International / Global', hint: 'Cross-cultural clarity, global standard' },
  { id: 'hybrid', label: 'Hybrid (Local + Global)', hint: 'Cultural roots with global polish' },
];

const LANGUAGE_OVERRIDE_OPTIONS: Array<{ id: OutputLanguageChoice; label: string }> = [
  { id: 'auto-country', label: "Country's language" },
  { id: 'fa', label: 'فارسی' },
  { id: 'en', label: 'English' },
  { id: 'ar', label: 'العربية' },
  { id: 'bilingual', label: 'Bilingual' },
];

interface StudioWorkbenchProps {
  onOpenStyles: () => void;
}

export function StudioWorkbench({ onOpenStyles }: StudioWorkbenchProps) {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stage, setStage] = useState<'input' | 'direction' | 'questions' | 'brief'>('input');
  const [selectedPresetId, setSelectedPresetId] = useState<string>('global');
  const [selectedLanguage, setSelectedLanguage] = useState<OutputLanguageChoice>('en');
  const [selectedScopeMode, setSelectedScopeMode] = useState<'local' | 'international' | 'hybrid'>('international');
  const [targetCountry, setTargetCountry] = useState('International');
  const [stepData, setStepData] = useState<AnalyzeStepResponse | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [brief, setBrief] = useState<DesignBriefResult | null>(null);
  const [activePromptTab, setActivePromptTab] = useState<'universal' | 'claude' | 'image'>('universal');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  function computeCulturalScope(): CulturalScopeChoice {
    if (selectedScopeMode === 'international') return 'international';
    if (selectedScopeMode === 'hybrid') return 'hybrid';
    if (selectedPresetId === 'iran' || /^iran|ایران$/i.test(targetCountry.trim())) return 'iran-local';
    if (selectedPresetId === 'mena') return 'arabic-local';
    if (selectedPresetId === 'global') return 'international';
    return 'country-specific';
  }

  function handleSelectPreset(presetId: string) {
    setSelectedPresetId(presetId);
    const preset = COUNTRY_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setTargetCountry(preset.countryName);
    setSelectedLanguage(preset.language);
    setSelectedScopeMode(preset.id === 'global' ? 'international' : 'local');
  }

  function handleStartDirection(e?: React.FormEvent) {
    if (e) e.preventDefault();
    const trimmed = prompt.trim();
    if (!trimmed) return;
    setError(null);
    setStepData(null);
    setBrief(null);
    setSelectedAnswers({});
    setStage('direction');
  }

  async function handleConfirmDirection() {
    if (!targetCountry.trim() && selectedScopeMode !== 'international') {
      setError('Please enter your country name to continue in its language.');
      return;
    }
    setLoading(true);
    setError(null);
    setStepData(null);
    setSelectedAnswers({});

    try {
      const res = await fetch('/api/design/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: prompt.trim(),
          mode: 'clarify',
          direction: {
            language: selectedLanguage,
            culturalScope: computeCulturalScope(),
            targetCountry: targetCountry.trim() || 'International',
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'خطا در تحلیل درخواست');
      }
      setStepData(data);
      const defaults: Record<string, string> = {};
      for (const q of data.questions || []) {
        const rec = q.options.find((o: { recommended?: boolean }) => o.recommended) || q.options[0];
        if (rec) defaults[q.id] = rec.label;
      }
      setSelectedAnswers(defaults);
      setStage('questions');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ارتباط با سرور برقرار نشد.');
    } finally {
      setLoading(false);
    }
  }

  async function handleFinalize(useDefaultsOnly = false) {
    setLoading(true);
    setError(null);
    try {
      const payloadAnswers: Record<string, string> = {};
      if (stepData?.questions) {
        for (const q of stepData.questions) {
          if (useDefaultsOnly) {
            const rec = q.options.find((o) => o.recommended) || q.options[0];
            if (rec) payloadAnswers[q.question] = `${rec.label} (پیشنهاد هوشمند سیستم)`;
          } else if (selectedAnswers[q.id]) {
            payloadAnswers[q.question] = selectedAnswers[q.id];
          }
        }
      }

      const res = await fetch('/api/design/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: prompt.trim(),
          mode: 'finalize',
          direction: {
            language: selectedLanguage,
            culturalScope: computeCulturalScope(),
            targetCountry: targetCountry.trim() || 'International',
          },
          answers: payloadAnswers,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'خطا در تولید Design Brief');
      }
      if (data.brief) {
        setBrief(data.brief);
        setStage('brief');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تولید مشخصات طراحی با خطا مواجه شد.');
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setPrompt('');
    setStage('input');
    setStepData(null);
    setBrief(null);
    setSelectedPresetId('global');
    setSelectedLanguage('en');
    setSelectedScopeMode('international');
    setTargetCountry('International');
    setSelectedAnswers({});
    setError(null);
  }

  async function copyText(key: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setError('کپی در حافظه انجام نشد؛ لطفاً متن را دستی انتخاب کنید.');
    }
  }

  const activePromptContent = brief
    ? activePromptTab === 'universal'
      ? brief.prompts.universalPrompt
      : activePromptTab === 'claude'
        ? brief.prompts.claudeCodePrompt
        : brief.prompts.imagePrompt15Part
    : '';

  const inkOnCanvasRatio = brief ? getContrastRatio(brief.palette.ink, brief.palette.canvas) : null;
  const mutedOnCanvasRatio = brief ? getContrastRatio(brief.palette.muted, brief.palette.canvas) : null;
  const isRtlCountry =
    selectedLanguage === 'fa' ||
    selectedLanguage === 'ar' ||
    selectedLanguage === 'bilingual' ||
    (selectedLanguage === 'auto-country' &&
      /iran|ایران|uae|saudi|qatar|kuwait|oman|bahrain|egypt|iraq|jordan|lebanon|syria|morocco|tunisia|algeria|arab|afghanistan/i.test(
        targetCountry
      ));
  const followUpDir = isRtlCountry ? 'rtl' : 'ltr';

  return (
    <div className="space-y-12">
      {/* Editorial Hero + Prompt Composer */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start border-b border-hairline pb-12">
        <div className="lg:col-span-5 space-y-5">
          <p className="text-xs text-ink-subtle">
            هوش طراحی ماژولار · سازگار با Claude Code و تمامی هوش‌های مصنوعی
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold leading-[1.3] text-ink" style={{ textWrap: 'balance' }}>
            یک درخواست ساده را به تصمیم دقیق، بومی و غیرکلیشه‌ای تبدیل کنید
          </h1>
          <p className="text-[15px] leading-[1.85] text-ink-muted max-w-[60ch]">
            اسکیل <span className="font-code text-ink text-sm">universal-design-intelligence</span> برای <strong>تمام کاربران بین‌المللی</strong> طراحی شده است؛ ابتدا به انگلیسی کشور شما را می‌پرسد و سپس ادامهٔ سؤالات، زبان، جهت نوشتار و قواعد طراحی را دقیقاً متناسب با همان کشور یا با رویکرد کاملاً جهانی پیش می‌برد.
          </p>
          <div className="flex flex-wrap items-center gap-6 pt-2 text-sm text-ink-muted">
            <button
              type="button"
              onClick={onOpenStyles}
              className="inline-flex items-center gap-1.5 text-ink hover:text-lapis transition-colors border-b border-hairline hover:border-lapis pb-0.5 cursor-pointer whitespace-nowrap"
            >
              <span>مرور ۱۲ سبک اجرایی</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="text-xs text-ink-subtle">بدون نیاز به دانستن اصطلاحات تخصصی</span>
          </div>
        </div>

        <div className="lg:col-span-7 bg-surface border border-hairline p-6 sm:p-8 space-y-5">
          <form onSubmit={handleStartDirection} className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <label htmlFor="design-prompt" className="text-sm font-medium text-ink">
                شروع پروژه طراحی جدید
              </label>
              {stage !== 'input' && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-ink cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>درخواست جدید</span>
                </button>
              )}
            </div>

            <textarea
              id="design-prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={3}
              placeholder="مثلاً: برای فروش عطر یک پوستر لوکس بساز..."
              className="w-full resize-none bg-canvas border border-hairline px-4 py-3 text-[15px] leading-[1.75] text-ink placeholder:text-ink-subtle focus:border-lapis focus:outline-none transition-colors"
            />

            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-ink-subtle">
                گام ۱: انتخاب زبان و رویکرد فرهنگی · گام ۲: سؤالات اختصاصی · گام ۳: Design Brief
              </p>
              <button
                type="submit"
                disabled={loading || !prompt.trim()}
                className="inline-flex items-center gap-2 bg-lapis text-white px-5 py-2.5 text-sm font-medium hover:bg-lapis-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Send className="w-4 h-4 rotate-180" />
                <span>شروع و انتخاب زبان و سبک</span>
              </button>
            </div>
          </form>

          <div className="pt-4 border-t border-hairline space-y-2.5">
            <p className="text-xs text-ink-subtle">نمونه درخواست‌های آماده برای آزمایش:</p>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {EXAMPLE_PROMPTS.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => setPrompt(example)}
                  className="text-xs text-ink-muted hover:text-lapis underline-offset-4 hover:underline transition-colors cursor-pointer text-start"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Real Error Feedback */}
      {error && (
        <div role="alert" className="bg-surface border border-red-300 px-5 py-4 text-sm text-red-800 flex items-center justify-between gap-4">
          <span>{error}</span>
          <button
            type="button"
            onClick={() => setError(null)}
            className="text-xs underline whitespace-nowrap cursor-pointer"
          >
            بستن
          </button>
        </div>
      )}

      {/* Stage 1: Mandatory FIRST Question — ALWAYS in English asking which country */}
      {!loading && stage === 'direction' && (
        <section
          dir="ltr"
          lang="en"
          className="bg-surface border border-hairline p-6 sm:p-8 space-y-8 font-[var(--font-latin)] text-start"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-hairline pb-4">
            <div>
              <p className="text-xs text-ink-subtle mb-1">01. First Question (English)</p>
              <h2 className="text-2xl font-semibold text-ink">
                Which country are you from?
              </h2>
              <p className="text-sm text-ink-muted mt-1">
                I will switch immediately to your country&apos;s language and tailor all follow-up questions and design rules to your choice.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-medium text-ink">Select your country</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {COUNTRY_PRESETS.map((preset) => {
                const active = selectedPresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset.id)}
                    className={`text-left p-4 border transition-colors cursor-pointer ${
                      active
                        ? 'border-lapis bg-lapis-soft/50 text-ink'
                        : 'border-hairline bg-surface hover:border-ink-subtle text-ink'
                    }`}
                  >
                    <p className="text-sm font-semibold">{preset.countryLabel}</p>
                    <p className="text-xs text-ink-subtle mt-1">{preset.languageHint}</p>
                  </button>
                );
              })}
            </div>

            {selectedPresetId === 'other' && (
              <div className="pt-2 max-w-md space-y-1.5">
                <label htmlFor="target-country" className="text-xs font-medium text-ink block">
                  Enter your country name
                </label>
                <input
                  id="target-country"
                  type="text"
                  value={targetCountry}
                  onChange={(e) => setTargetCountry(e.target.value)}
                  placeholder="e.g. Italy, South Korea, Brazil, Spain, Canada..."
                  className="w-full bg-canvas border border-hairline px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-lapis focus:outline-none"
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2 border-t border-hairline">
            <div className="lg:col-span-7 space-y-3 pt-4">
              <h3 className="text-sm font-medium text-ink">Design style approach</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {DESIGN_SCOPE_OPTIONS.map((opt) => {
                  const active = selectedScopeMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedScopeMode(opt.id)}
                      className={`text-left p-3.5 border transition-colors cursor-pointer ${
                        active
                          ? 'border-lapis bg-lapis-soft/50 text-ink'
                          : 'border-hairline bg-surface hover:border-ink-subtle text-ink'
                      }`}
                    >
                      <p className="text-xs font-semibold">{opt.label}</p>
                      <p className="text-[11px] leading-[1.5] text-ink-muted mt-1">{opt.hint}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3 pt-4">
              <h3 className="text-sm font-medium text-ink">Continue conversation in</h3>
              <div className="flex flex-wrap gap-1.5 bg-surface-muted p-1">
                {LANGUAGE_OVERRIDE_OPTIONS.map((lang) => (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => setSelectedLanguage(lang.id)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      selectedLanguage === lang.id
                        ? 'bg-surface text-ink'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-hairline">
            <button
              type="button"
              onClick={() => setStage('input')}
              className="text-xs text-ink-muted hover:text-ink cursor-pointer"
            >
              Edit prompt
            </button>
            <button
              type="button"
              onClick={handleConfirmDirection}
              className="inline-flex items-center gap-2 bg-lapis text-white px-6 py-2.5 text-sm font-medium hover:bg-lapis-hover transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Continue in selected language</span>
              <ArrowLeft className="w-4 h-4 rotate-180" />
            </button>
          </div>
        </section>
      )}

      {/* Loading Skeleton */}
      {loading && (
        <div className="bg-surface border border-hairline p-8 space-y-4" aria-live="polite">
          <div className="h-4 w-48 bg-surface-muted animate-pulse" />
          <div className="h-6 w-3/4 bg-surface-muted animate-pulse" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="h-24 bg-surface-muted animate-pulse" />
            <div className="h-24 bg-surface-muted animate-pulse" />
            <div className="h-24 bg-surface-muted animate-pulse" />
          </div>
        </div>
      )}

      {/* Stage 2: Tailored Follow-Up Questions (in chosen language & cultural scope) */}
      {!loading && stage === 'questions' && stepData && !brief && (
        <section className="space-y-8" dir={followUpDir}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-5">
              <div>
                <p className="text-xs text-ink-subtle mb-1">01. نتیجه تشخیص اولیه</p>
                <h2 className="text-xl font-semibold text-ink">
                  تحلیل درخواست و شواهد
                </h2>
              </div>
              <p className="text-sm leading-[1.8] text-ink-muted">
                {stepData.reasoningSummary}
              </p>

              <dl className="border-t border-hairline divide-y divide-hairline text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-ink-subtle">زبان و جهت</dt>
                  <dd className="text-ink font-medium">{stepData.detectedLanguage} · {stepData.detectedDirection.toUpperCase()}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-ink-subtle">بازار احتمالی</dt>
                  <dd className="text-ink font-medium">{stepData.detectedRegion}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-ink-subtle">حوزه طراحی</dt>
                  <dd className="text-ink font-medium">{stepData.primaryDiscipline}</dd>
                </div>
              </dl>

              {stepData.evidence && (
                <div className="space-y-3 pt-2 text-xs leading-[1.7]">
                  {stepData.evidence.explicit.length > 0 && (
                    <div>
                      <span className="font-medium text-ink">صریح (Explicit): </span>
                      <span className="text-ink-muted">{stepData.evidence.explicit.join(' · ')}</span>
                    </div>
                  )}
                  {stepData.evidence.inferred.length > 0 && (
                    <div>
                      <span className="font-medium text-ink">استنباط‌شده (Inferred): </span>
                      <span className="text-ink-muted">{stepData.evidence.inferred.join(' · ')}</span>
                    </div>
                  )}
                  {stepData.evidence.unknown.length > 0 && (
                    <div>
                      <span className="font-medium text-ink">نامشخص (Unknown): </span>
                      <span className="text-ink-muted">{stepData.evidence.unknown.join(' · ')}</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="lg:col-span-8 bg-surface border border-hairline p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-hairline pb-4">
                <div>
                  <p className="text-xs text-ink-subtle mb-1">02. شفاف‌سازی کوتاه قبل از طراحی</p>
                  <h2 className="text-xl font-semibold text-ink">
                    {selectedLanguage === 'en'
                      ? 'Tailored Visual & Technical Questions'
                      : selectedLanguage === 'ar'
                        ? 'أسئلة بصرية وتنفيذية مخصّصة'
                        : 'سؤالات اختصاصی سبک و اجرای پروژه'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => handleFinalize(true)}
                  className="text-xs text-lapis hover:underline cursor-pointer whitespace-nowrap"
                >
                  {selectedLanguage === 'en'
                    ? 'Continue with recommended defaults'
                    : selectedLanguage === 'ar'
                      ? 'المتابعة بالإعدادات المقترحة'
                      : 'با پیشنهاد هوشمند خود سیستم ادامه بده'}
                </button>
              </div>

              <div className="space-y-7">
                {(stepData.questions || []).map((q, idx) => (
                  <div key={q.id} className="space-y-3">
                    <div className="flex items-baseline gap-2">
                      <span className="font-code text-xs text-ink-subtle tabular-nums">0{idx + 1}.</span>
                      <h3 className="text-[15px] font-medium text-ink">{q.question}</h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {q.options.map((opt) => {
                        const selected = selectedAnswers[q.id] === opt.label;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setSelectedAnswers((prev) => ({ ...prev, [q.id]: opt.label }))}
                            className={`text-start p-4 border transition-colors cursor-pointer flex flex-col gap-1.5 ${
                              selected
                                ? 'border-lapis bg-lapis-soft/50 text-ink'
                                : 'border-hairline bg-surface hover:border-ink-subtle text-ink'
                            }`}
                          >
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-sm font-medium">{opt.label}</span>
                              {opt.recommended && (
                                <span className="text-[11px] text-lapis shrink-0">
                                  {selectedLanguage === 'en' ? 'Recommended' : selectedLanguage === 'ar' ? 'مقترح' : 'پیشنهادی'}
                                </span>
                              )}
                            </div>
                            {opt.description && (
                              <span className="text-xs leading-[1.6] text-ink-muted">
                                {opt.description}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-hairline">
                <button
                  type="button"
                  onClick={() => setStage('direction')}
                  className="text-xs text-ink-muted hover:text-ink cursor-pointer"
                >
                  {selectedLanguage === 'en'
                    ? 'Change language / country'
                    : selectedLanguage === 'ar'
                      ? 'تغيير اللغة أو الدولة'
                      : 'تغییر زبان یا سبک فرهنگی'}
                </button>
                <button
                  type="button"
                  onClick={() => handleFinalize(false)}
                  className="inline-flex items-center gap-2 bg-lapis text-white px-6 py-2.5 text-sm font-medium hover:bg-lapis-hover transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>
                    {selectedLanguage === 'en'
                      ? 'Generate Design Brief & Prompts'
                      : selectedLanguage === 'ar'
                        ? 'إنشاء الموجز والأوامر التنفيذية'
                        : 'تولید Design Brief و پرامپت‌های اجرایی'}
                  </span>
                  <ArrowLeft className={`w-4 h-4 ${selectedLanguage === 'en' ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Stage 3: Complete Executable Design Brief Output */}
      {!loading && stage === 'brief' && brief && (
        <section className="space-y-10" dir={followUpDir}>
          {/* Header summary */}
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-hairline pb-6">
            <div className="space-y-2">
              <p className="text-xs text-ink-subtle">
                {brief.primaryDiscipline} · {brief.marketScope} · {brief.languageAndDirection}
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-ink">
                {brief.projectTitle}
              </h2>
              <p className="text-sm text-ink-muted max-w-[68ch] leading-[1.8]">
                {brief.commercialObjective}
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="border border-hairline bg-surface px-4 py-2 text-sm text-ink hover:border-ink transition-colors cursor-pointer whitespace-nowrap"
            >
              شروع پروژه جدید
            </button>
          </div>

          {/* Style Decision + Color System */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-surface border border-hairline p-6 space-y-5">
              <div>
                <p className="text-xs text-ink-subtle mb-1">01. تصمیم سبک و هوش فرهنگی</p>
                <h3 className="text-lg font-semibold text-ink">
                  {brief.primaryStyle.nameFa}{' '}
                  <span className="font-editorial text-xl font-normal text-ink-muted ltr-isolate">
                    / {brief.primaryStyle.nameEn}
                  </span>
                </h3>
              </div>
              <p className="text-sm leading-[1.8] text-ink-muted">{brief.primaryStyle.rationale}</p>

              <dl className="border-t border-hairline divide-y divide-hairline text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-ink-subtle">لایه مکمل ({brief.secondaryStyle.role})</dt>
                  <dd className="text-ink font-medium">{brief.secondaryStyle.name}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-ink-subtle">تایپوگرافی عنوان</dt>
                  <dd className="text-ink font-code text-xs">{brief.typography.displayFont}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-ink-subtle">تایپوگرافی متن</dt>
                  <dd className="text-ink font-code text-xs">{brief.typography.bodyFont}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-ink-subtle">فونت داده/کد</dt>
                  <dd className="text-ink font-code text-xs">{brief.typography.monoFont}</dd>
                </div>
              </dl>

              <p className="text-xs leading-[1.75] text-ink-muted">{brief.typography.scaleAndRtlRules}</p>

              <div className="pt-3 border-t border-hairline space-y-2">
                <p className="text-xs font-medium text-ink">کلیشه‌های حذف‌شده در این طراحی:</p>
                <ul className="space-y-1 text-xs text-ink-muted leading-[1.7]">
                  {brief.avoidedCliches.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7 bg-surface border border-hairline p-6 space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="text-xs text-ink-subtle mb-1">02. سیستم رنگ ۶۰-۳۰-۱۰ و کنتراست واقعی</p>
                  <h3 className="text-lg font-semibold text-ink">توکن‌های رنگی پروژه</h3>
                </div>
                {inkOnCanvasRatio !== null && (
                  <span className="text-xs text-ink-muted tabular-nums">
                    متن اصلی روی بوم: {inkOnCanvasRatio.toFixed(1)}:1 ({getWcagLabel(inkOnCanvasRatio)})
                    {mutedOnCanvasRatio !== null && ` · متن ثانویه: ${mutedOnCanvasRatio.toFixed(1)}:1 (${getWcagLabel(mutedOnCanvasRatio)})`}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {[
                  { key: 'canvas', label: 'بوم ۶۰٪', hex: brief.palette.canvas },
                  { key: 'surface', label: 'سطح ۳۰٪', hex: brief.palette.surface },
                  { key: 'ink', label: 'متن اصلی', hex: brief.palette.ink },
                  { key: 'muted', label: 'متن ثانویه', hex: brief.palette.muted },
                  { key: 'border', label: 'خط جداکننده', hex: brief.palette.border },
                  { key: 'accent', label: 'رنگ تأکید ۱۰٪', hex: brief.palette.accent },
                ].map((swatch) => (
                  <button
                    key={swatch.key}
                    type="button"
                    onClick={() => copyText(swatch.key, swatch.hex)}
                    className="text-start border border-hairline hover:border-ink transition-colors cursor-pointer group"
                    title="کپی کد HEX"
                  >
                    <div className="h-16 w-full border-b border-hairline" style={{ backgroundColor: swatch.hex }} />
                    <div className="p-3 flex items-center justify-between gap-2">
                      <div>
                        <p className="text-xs text-ink-subtle">{swatch.label}</p>
                        <p className="text-xs font-code text-ink mt-0.5">{swatch.hex}</p>
                      </div>
                      {copiedKey === swatch.key ? (
                        <Check className="w-3.5 h-3.5 text-lapis shrink-0" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-ink-subtle opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                      )}
                    </div>
                  </button>
                ))}
              </div>

              <p className="text-xs leading-[1.75] text-ink-muted">{brief.palette.notes}</p>

              {/* Live preview strip using the generated palette */}
              <div
                className="p-5 border"
                style={{
                  backgroundColor: brief.palette.canvas,
                  borderColor: brief.palette.border,
                  color: brief.palette.ink,
                }}
              >
                <p className="text-xs mb-1" style={{ color: brief.palette.muted }}>
                  پیش‌نمایش زنده سلسله‌مراتب رنگ و کنتراست
                </p>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <p className="text-base font-semibold">{brief.projectTitle}</p>
                  <span
                    className="px-4 py-1.5 text-xs font-medium"
                    style={{
                      backgroundColor: brief.palette.accent,
                      color: (getContrastRatio('#FFFFFF', brief.palette.accent) ?? 0) >= 3.5 ? '#FFFFFF' : '#111113',
                    }}
                  >
                    دکمه اقدام اصلی
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Executable Prompts Workbench */}
          <div className="bg-surface border border-hairline">
            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-hairline">
              <div className="flex items-center gap-1 bg-surface-muted p-1">
                {[
                  { id: 'universal', label: 'پرامپت جامع (همه هوش‌های مصنوعی)' },
                  { id: 'claude', label: 'دستور اجرایی Claude Code' },
                  { id: 'image', label: 'پرامپت تصویر ۱۵ بخشی' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActivePromptTab(tab.id as 'universal' | 'claude' | 'image')}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      activePromptTab === tab.id
                        ? 'bg-surface text-ink'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => copyText('active-prompt', activePromptContent)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-lapis hover:underline cursor-pointer whitespace-nowrap"
              >
                {copiedKey === 'active-prompt' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'active-prompt' ? 'کپی شد' : 'کپی پرامپت'}</span>
              </button>
            </div>
            <pre className="p-6 text-sm leading-[1.85] text-ink whitespace-pre-wrap font-sans overflow-x-auto max-h-[420px] slim-scroll">
              {activePromptContent}
            </pre>
          </div>

          {/* Layout, Localization, Evidence & QA */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-2">
            <div className="space-y-3 border-t border-hairline pt-4">
              <h3 className="text-sm font-semibold text-ink">قواعد ترکیب‌بندی و بومی‌سازی</h3>
              <ul className="space-y-2 text-xs leading-[1.75] text-ink-muted">
                {[...brief.localizationNotes, ...brief.layoutRules].slice(0, 7).map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 border-t border-hairline pt-4">
              <h3 className="text-sm font-semibold text-ink">دفتر شواهد و فرضیات</h3>
              <div className="space-y-2.5 text-xs leading-[1.7] text-ink-muted">
                <p><strong className="text-ink">صریح:</strong> {brief.evidenceLedger.explicit.join(' · ') || 'ثبت نشده'}</p>
                <p><strong className="text-ink">فرضی (Assumed):</strong> {brief.evidenceLedger.assumed.join(' · ') || 'ندارد'}</p>
                <p><strong className="text-ink">نامشخص (جعل‌نشده):</strong> {brief.evidenceLedger.unknown.join(' · ') || 'ندارد'}</p>
              </div>
            </div>

            <div className="space-y-3 border-t border-hairline pt-4">
              <h3 className="text-sm font-semibold text-ink">چک‌لیست کنترل کیفیت و محدودیت‌ها</h3>
              <ul className="space-y-2 text-xs leading-[1.75] text-ink-muted">
                {brief.qaChecklist.slice(0, 5).map((q) => (
                  <li key={q.check}>
                    <strong className="text-ink">{q.check}</strong> ({q.priority}) — {q.action}
                  </li>
                ))}
              </ul>
              {brief.limitations.length > 0 && (
                <p className="text-[11px] text-ink-subtle pt-1">
                  محدودیت‌ها: {brief.limitations.join(' · ')}
                </p>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
