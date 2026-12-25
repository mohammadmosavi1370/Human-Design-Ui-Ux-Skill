import { useEffect, useState } from 'react';
import { Check, RefreshCw, X } from 'lucide-react';
import type { SkillValidationReport } from '../types';

export function ValidationSuite() {
  const [report, setReport] = useState<SkillValidationReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState('all');

  async function runChecks() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/skill/validate');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'خطا در اجرای اعتبارسنجی');
      setReport(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'اجرای آزمون‌ها ناموفق بود.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    runChecks();
  }, []);

  const filteredScenarios = report
    ? report.scenarios.items.filter((i) => categoryFilter === 'all' || i.category === categoryFilter)
    : [];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-6">
        <div className="space-y-1.5">
          <p className="text-xs text-ink-subtle">اجرای واقعی scripts/validate-skill.mjs و tests/run-tests.mjs روی فایل‌های دیسک</p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-ink">اعتبارسنجی و آزمون‌های اسکیل</h1>
          <p className="text-sm text-ink-muted max-w-[65ch]">
            تمام نتایج زیر مستقیماً از بررسی فایل‌های واقعی داخل پکیج محاسبه می‌شوند (Frontmatter، مسیرهای مرجع، الگوی A تا P، کدهای HEX و سناریوهای فرهنگی/مبهم).
          </p>
        </div>

        <button
          type="button"
          onClick={runChecks}
          disabled={loading}
          className="inline-flex items-center gap-2 bg-lapis text-white px-4 py-2 text-sm font-medium hover:bg-lapis-hover disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          <span>اجرای مجدد آزمون‌ها</span>
        </button>
      </div>

      {error && (
        <div className="border border-red-300 bg-surface px-5 py-4 text-sm text-red-800">{error}</div>
      )}

      {loading && !report && (
        <div className="bg-surface border border-hairline p-8 space-y-3">
          <div className="h-4 w-48 bg-surface-muted animate-pulse" />
          <div className="h-4 w-full bg-surface-muted animate-pulse" />
          <div className="h-4 w-5/6 bg-surface-muted animate-pulse" />
        </div>
      )}

      {report && (
        <div className="space-y-10">
          {/* Summary Metrics Row (real computed counts) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border border-hairline bg-surface divide-x divide-x-reverse divide-hairline">
            <div className="p-5">
              <p className="text-xs text-ink-subtle">آزمون‌های ساختاری</p>
              <p className="text-2xl font-semibold text-ink mt-1 tabular-nums">
                {report.validation.passed} / {report.validation.total}
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs text-ink-subtle">سناریوهای طراحی</p>
              <p className="text-2xl font-semibold text-ink mt-1 tabular-nums">
                {report.scenarios.passed} / {report.scenarios.total}
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs text-ink-subtle">وضعیت کلی پکیج</p>
              <p className={`text-lg font-semibold mt-2 ${report.ok ? 'text-emerald-800' : 'text-red-800'}`}>
                {report.ok ? 'تأییدشده' : 'نیازمند اصلاح'}
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs text-ink-subtle">خطاهای باقی‌مانده</p>
              <p className="text-2xl font-semibold text-ink mt-1 tabular-nums">
                {report.validation.failed + report.scenarios.failed}
              </p>
            </div>
          </div>

          {/* Structural Validation Checks */}
          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-ink">01. بررسی ساختاری و استاندارد Claude Code</h2>
            <div className="border border-hairline bg-surface divide-y divide-hairline">
              {report.validation.checks.map((c) => (
                <div key={c.id} className="px-5 py-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-ink">{c.label}</p>
                    <p className="text-xs text-ink-muted">{c.detail}</p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap ${
                      c.passed ? 'text-emerald-800' : 'text-red-800'
                    }`}
                  >
                    {c.passed ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                    <span>{c.passed ? 'موفق' : 'خطا'}</span>
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Scenario Test Matrix */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-lg font-semibold text-ink">02. ماتریس آزمون سناریوهای ساده، مبهم و فرهنگی</h2>
              <div className="flex items-center gap-1 bg-surface-muted p-1">
                {[
                  { id: 'all', label: 'همه' },
                  { id: 'simple', label: 'ساده' },
                  { id: 'cultural', label: 'فرهنگی' },
                  { id: 'ambiguous', label: 'مبهم' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCategoryFilter(tab.id)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      categoryFilter === tab.id ? 'bg-surface text-ink' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto border border-hairline bg-surface">
              <table className="w-full text-sm text-start border-collapse">
                <thead>
                  <tr className="border-b border-hairline bg-canvas text-xs text-ink-subtle font-medium">
                    <th className="py-3 px-4 text-start whitespace-nowrap">شناسه</th>
                    <th className="py-3 px-4 text-start">درخواست آزمایشی</th>
                    <th className="py-3 px-4 text-start whitespace-nowrap">سبک پیشنهادی</th>
                    <th className="py-3 px-4 text-start whitespace-nowrap">جهت</th>
                    <th className="py-3 px-4 text-start whitespace-nowrap">سؤال شفاف‌سازی</th>
                    <th className="py-3 px-4 text-start whitespace-nowrap">نتیجه</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline text-xs">
                  {filteredScenarios.map((item) => (
                    <tr key={item.id} className="hover:bg-canvas/70 transition-colors">
                      <td className="py-3 px-4 font-code text-ink-muted tabular-nums whitespace-nowrap">{item.id}</td>
                      <td className="py-3 px-4 text-ink max-w-md">{item.prompt}</td>
                      <td className="py-3 px-4 font-code text-ink whitespace-nowrap">{item.recommended_style}</td>
                      <td className="py-3 px-4 text-ink-muted uppercase whitespace-nowrap">{item.expected_direction}</td>
                      <td className="py-3 px-4 text-ink-muted whitespace-nowrap">
                        {item.must_ask_clarification ? 'فعال' : 'مستقیم'}
                      </td>
                      <td className={`py-3 px-4 font-medium whitespace-nowrap ${item.passed ? 'text-emerald-800' : 'text-red-800'}`}>
                        {item.passed ? 'موفق' : 'خطا'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
