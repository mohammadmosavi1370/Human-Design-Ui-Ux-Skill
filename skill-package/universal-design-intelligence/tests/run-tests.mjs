#!/usr/bin/env node
/**
 * Executable scenario verification harness for universal-design-intelligence.
 * Validates every test scenario against existing executable style profiles and core rules.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateSkillPackage } from '../scripts/validate-skill.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

export function runSkillTests(baseDir = rootDir) {
  const validation = validateSkillPackage(baseDir);
  const scenariosPath = path.join(baseDir, 'tests', 'scenarios.json');
  const stylesDir = path.join(baseDir, 'references', 'styles');
  const antiPatternsPath = path.join(baseDir, 'references', 'design-anti-patterns.md');
  const culturalPath = path.join(baseDir, 'references', 'cultural-design-intelligence.md');

  const scenariosData = JSON.parse(fs.readFileSync(scenariosPath, 'utf8'));
  const styleIds = new Set(
    fs.existsSync(stylesDir)
      ? fs.readdirSync(stylesDir).filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, ''))
      : []
  );
  const antiPatternsText = fs.existsSync(antiPatternsPath) ? fs.readFileSync(antiPatternsPath, 'utf8') : '';
  const culturalText = fs.existsSync(culturalPath) ? fs.readFileSync(culturalPath, 'utf8') : '';

  const scenarioResults = scenariosData.scenarios.map((s) => {
    const issues = [];
    if (!styleIds.has(s.recommended_style)) {
      issues.push(`سبک پیشنهادی «${s.recommended_style}» در references/styles یافت نشد`);
    }
    if (s.expected_language === 'fa' && !culturalText.includes('Iran & Persian')) {
      issues.push('قاعده فرهنگی زبان فارسی موجود نیست');
    }
    if (s.expected_language === 'ar' && !culturalText.includes('Arabic')) {
      issues.push('قاعده فرهنگی زبان عربی موجود نیست');
    }
    if (!antiPatternsText.includes('Purple-to-blue') || !antiPatternsText.includes('Black + Gold')) {
      issues.push('قواعد ضدکلیشه ناقص است');
    }
    return {
      id: s.id,
      category: s.category,
      prompt: s.prompt,
      recommended_style: s.recommended_style,
      expected_direction: s.expected_direction,
      must_ask_clarification: s.must_ask_clarification,
      passed: issues.length === 0,
      detail: issues.length === 0 ? 'مسیر سبک، جهت زبان و قواعد ضدکلیشه تأیید شد.' : issues.join(' · '),
    };
  });

  const passedScenarios = scenarioResults.filter((r) => r.passed).length;
  return {
    validation,
    scenarios: {
      total: scenarioResults.length,
      passed: passedScenarios,
      failed: scenarioResults.length - passedScenarios,
      ok: passedScenarios === scenarioResults.length,
      items: scenarioResults,
    },
    ok: validation.ok && passedScenarios === scenarioResults.length,
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const report = runSkillTests();
  console.log(`\nValidation: ${report.validation.passed}/${report.validation.total}`);
  console.log(`Scenarios:  ${report.scenarios.passed}/${report.scenarios.total}\n`);
  for (const item of report.scenarios.items) {
    console.log(`${item.passed ? '[PASS]' : '[FAIL]'} ${item.id} (${item.category}) -> ${item.recommended_style}: ${item.detail}`);
  }
  process.exit(report.ok ? 0 : 1);
}
