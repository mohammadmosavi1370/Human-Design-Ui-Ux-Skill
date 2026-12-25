/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { PackageExplorer } from './components/PackageExplorer';
import { StudioWorkbench } from './components/StudioWorkbench';
import { StyleLibrary } from './components/StyleLibrary';
import { ValidationSuite } from './components/ValidationSuite';
import type { SkillFileItem, StyleProfileSummary } from './types';

type ActiveView = 'studio' | 'styles' | 'files' | 'validation';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('studio');
  const [styles, setStyles] = useState<StyleProfileSummary[]>([]);
  const [files, setFiles] = useState<SkillFileItem[]>([]);

  const loadSkillMetadata = useCallback(async () => {
    try {
      const [stylesRes, treeRes] = await Promise.all([
        fetch('/api/skill/styles'),
        fetch('/api/skill/tree'),
      ]);
      if (stylesRes.ok) {
        const data = await stylesRes.json();
        setStyles(data.styles || []);
      }
      if (treeRes.ok) {
        const data = await treeRes.json();
        setFiles(data.files || []);
      }
    } catch {
      // Errors surface in respective interactive tabs
    }
  }, []);

  useEffect(() => {
    loadSkillMetadata();
  }, [loadSkillMetadata]);

  const navItems: Array<{ id: ActiveView; label: string }> = [
    { id: 'studio', label: 'استودیو' },
    { id: 'styles', label: 'دانشنامه سبک‌ها' },
    { id: 'files', label: 'فایل‌های اسکیل' },
    { id: 'validation', label: 'اعتبارسنجی' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      {/* Strict 1-Row, 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-hairline">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setActiveView('studio')}
            className="font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 cursor-pointer"
          >
            Universal Design Intelligence
          </button>

          <nav aria-label="ناوبری اصلی" className="hidden md:flex items-center gap-7 text-sm">
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveView(item.id)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b ${
                    isActive
                      ? 'text-ink font-medium border-lapis'
                      : 'text-ink-muted border-transparent hover:text-ink hover:border-hairline'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <a
            href="/api/skill/download.zip"
            download="universal-design-intelligence.zip"
            className="inline-flex items-center gap-2 bg-lapis text-white px-4 py-2 text-xs sm:text-sm font-medium hover:bg-lapis-hover transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>دانلود پکیج</span>
          </a>
        </div>

        {/* Mobile navigation row */}
        <nav
          aria-label="ناوبری موبایل"
          className="md:hidden flex items-center justify-around border-t border-hairline bg-surface px-2 py-2 text-xs"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveView(item.id)}
              className={`px-2 py-1 whitespace-nowrap shrink-0 ${
                activeView === item.id ? 'text-lapis font-semibold' : 'text-ink-muted'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-5 sm:px-8 py-10 sm:py-12">
        {activeView === 'studio' && (
          <StudioWorkbench onOpenStyles={() => setActiveView('styles')} />
        )}
        {activeView === 'styles' && (
          <StyleLibrary styles={styles} onRefresh={loadSkillMetadata} />
        )}
        {activeView === 'files' && <PackageExplorer files={files} />}
        {activeView === 'validation' && <ValidationSuite />}
      </main>

      <footer className="border-t border-hairline bg-surface">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-ink-subtle">
          <span>
            Universal Design Intelligence · پکیج استاندارد <span className="font-code text-ink-muted">universal-design-intelligence</span>
          </span>
          <span className="tabular-nums">
            {styles.length} پروفایل سبک · {files.length} فایل قابل دانلود
          </span>
        </div>
      </footer>
    </div>
  );
}
