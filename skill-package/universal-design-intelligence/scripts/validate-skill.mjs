#!/usr/bin/env node
/**
 * Real structural validator for the universal-design-intelligence skill package.
 * Verifies SKILL.md frontmatter, required A-P style profile sections, valid HEX codes,
 * and broken relative file references.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const REQUIRED_SECTIONS = [
  '## A. Identity',
  '## B. Design Intent',
  '## C. Appropriate Use',
  '## D. Color System',
  '## E. Typography System',
  '## F. Layout System',
  '## G. Geometry and Shape',
  '## H. Photography and Image Direction',
  '## I. Materials and Effects',
  '## J. Icons and Decorative Elements',
  '## K. Digital Interface Rules',
  '## L. Motion Rules',
  '## M. Cultural Adaptation',
  '## N. Anti-Patterns',
  '## O. Quality Criteria',
  '## P. Reference and Evidence',
];

const HEX_RE = /^#[0-9A-Fa-f]{6}$/;

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const raw = match[1];
  const data = {};
  let section = null;
  for (const line of raw.split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const indent = line.match(/^\s*/)[0].length;
    const kv = line.trim().match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (!kv) continue;
    const [, key, val] = kv;
    if (indent === 0) {
      if (val === '' || val === '>' || val === '|') {
        section = key;
        data[key] = {};
      } else {
        section = null;
        data[key] = val.replace(/^["']|["']$/g, '');
      }
    } else if (section && typeof data[section] === 'object') {
      data[section][key] = val.replace(/^["']|["']$/g, '');
    }
  }
  return data;
}

export function validateSkillPackage(baseDir = rootDir) {
  const checks = [];
  const addCheck = (id, label, passed, detail) => {
    checks.push({ id, label, passed, detail });
  };

  // 1. Check SKILL.md existence & Claude Code frontmatter compliance
  const skillPath = path.join(baseDir, 'SKILL.md');
  if (!fs.existsSync(skillPath)) {
    addCheck('skill-md', 'وجود فایل مرکزی SKILL.md', false, 'فایل SKILL.md یافت نشد.');
  } else {
    const content = fs.readFileSync(skillPath, 'utf8');
    const fm = parseFrontmatter(content);
    const validName = fm && typeof fm.name === 'string' && /^[a-z0-9-]{1,64}$/.test(fm.name);
    const hasDesc = fm && (typeof fm.description === 'string' || (typeof fm.description === 'object' && content.includes('description:')));
    addCheck(
      'skill-md-frontmatter',
      'اعتبار Frontmatter استاندارد Claude Code',
      Boolean(validName && hasDesc),
      validName && hasDesc
        ? `name="${fm.name}" معتبر است و description تعریف شده.`
        : 'Frontmatter باید شامل name (حروف کوچک و خط تیره) و description باشد.'
    );

    // 2. Check referenced paths in SKILL.md (excluding wildcards and <placeholder> templates)
    const refMatches = [...content.matchAll(/`(references\/[^`*<>]+\.md)`/g)].map((m) => m[1]);
    const uniqueRefs = [...new Set(refMatches)];
    const missingRefs = uniqueRefs.filter((rel) => !fs.existsSync(path.join(baseDir, rel)));
    addCheck(
      'skill-md-links',
      'سلامت مسیر فایل‌های مرجع در SKILL.md',
      missingRefs.length === 0,
      missingRefs.length === 0
        ? `${uniqueRefs.length} ارجاع بررسی شد؛ هیچ ارجاع شکسته‌ای وجود ندارد.`
        : `ارجاع‌های نامعتبر: ${missingRefs.join(', ')}`
    );
  }

  // 3. Check Universal AI Adapters
  const adapters = [
    'adapters/universal-system-prompt.md',
    'adapters/cursor-rule.mdc',
    'adapters/AGENTS.md',
  ];
  const missingAdapters = adapters.filter((a) => !fs.existsSync(path.join(baseDir, a)));
  addCheck(
    'adapters',
    'آداپترهای سازگاری با سایر هوش‌های مصنوعی (Cursor / ChatGPT / Gemini / Codex)',
    missingAdapters.length === 0,
    missingAdapters.length === 0
      ? `هر ${adapters.length} آداپتر آماده استفاده هستند.`
      : `فایل‌های گمشده: ${missingAdapters.join(', ')}`
  );

  // 4. Validate all executable style profiles against A-P schema + HEX codes
  const stylesDir = path.join(baseDir, 'references', 'styles');
  if (!fs.existsSync(stylesDir)) {
    addCheck('styles-dir', 'وجود پوشه پروفایل سبک‌ها', false, 'references/styles یافت نشد.');
  } else {
    const files = fs.readdirSync(stylesDir).filter((f) => f.endsWith('.md')).sort();
    const profileIssues = [];
    const seenIds = new Set();

    for (const file of files) {
      const content = fs.readFileSync(path.join(stylesDir, file), 'utf8');
      const fm = parseFrontmatter(content);
      if (!fm || !fm.id || !fm.name_en || !fm.name_fa) {
        profileIssues.push(`${file}: فیلدهای پایه frontmatter ناقص است`);
        continue;
      }
      if (seenIds.has(fm.id)) {
        profileIssues.push(`${file}: شناسه تکراری ${fm.id}`);
      }
      seenIds.add(fm.id);

      const palette = fm.palette && typeof fm.palette === 'object' ? fm.palette : {};
      for (const slot of ['canvas', 'surface', 'ink', 'muted', 'border', 'accent']) {
        if (!HEX_RE.test(palette[slot] || '')) {
          profileIssues.push(`${file}: رنگ نامعتبر برای ${slot} (${palette[slot] || 'خالی'})`);
        }
      }

      const missingSec = REQUIRED_SECTIONS.filter((sec) => !content.includes(sec));
      if (missingSec.length > 0) {
        profileIssues.push(`${file}: ${missingSec.length} بخش از الگوی A تا P غایب است (${missingSec[0]})`);
      }
    }

    addCheck(
      'style-profiles-schema',
      'اعتبارسنجی الگوی A تا P و کدهای HEX پروفایل‌های سبک',
      files.length > 0 && profileIssues.length === 0,
      profileIssues.length === 0
        ? `${files.length} پروفایل سبک اجرایی بدون خطا اعتبارسنجی شدند.`
        : profileIssues.join(' | ')
    );
  }

  // 5. Check anti-patterns & cultural docs
  const coreDocs = [
    'references/request-understanding.md',
    'references/design-brief-schema.md',
    'references/style-taxonomy.md',
    'references/style-profile-schema.md',
    'references/style-selection-engine.md',
    'references/cultural-design-intelligence.md',
    'references/color-typography-layout.md',
    'references/photography-design-systems.md',
    'references/human-craft-protocol.md',
    'references/design-anti-patterns.md',
    'references/design-quality-assurance.md',
    'references/output-specs-and-sources.md',
  ];
  const missingCore = coreDocs.filter((rel) => !fs.existsSync(path.join(baseDir, rel)));
  addCheck(
    'core-references',
    'کامل بودن فایل‌های موتورهای اصلی در references/',
    missingCore.length === 0,
    missingCore.length === 0
      ? `هر ${coreDocs.length} مرجع اصلی موجود هستند.`
      : `مراجع گمشده: ${missingCore.join(', ')}`
  );

  // 6. Check domain playbooks
  const domainsDir = path.join(baseDir, 'references', 'domains');
  const domainFiles = fs.existsSync(domainsDir)
    ? fs.readdirSync(domainsDir).filter((f) => f.endsWith('.md'))
    : [];
  addCheck(
    'domain-playbooks',
    'دفترچه‌های اجرایی حوزه‌های طراحی',
    domainFiles.length >= 4,
    `${domainFiles.length} دفترچه حوزه در references/domains/ موجود است.`
  );

  const passedCount = checks.filter((c) => c.passed).length;
  return {
    total: checks.length,
    passed: passedCount,
    failed: checks.length - passedCount,
    ok: passedCount === checks.length,
    checks,
  };
}

// Run directly via CLI
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = validateSkillPackage();
  console.log(`\nUniversal Design Intelligence Validator — ${result.passed}/${result.total} checks passed\n`);
  for (const c of result.checks) {
    console.log(`${c.passed ? '[PASS]' : '[FAIL]'} ${c.label}: ${c.detail}`);
  }
  process.exit(result.ok ? 0 : 1);
}
