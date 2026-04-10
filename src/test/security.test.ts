import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

describe('Security Audits', () => {
  it('should not expose GEMINI_API_KEY in vite.config.ts', () => {
    const configPath = path.resolve(__dirname, '../../vite.config.ts');
    const content = fs.readFileSync(configPath, 'utf8');
    expect(content).not.toContain('process.env.GEMINI_API_KEY');
    expect(content).not.toContain('loadEnv');
  });

  it('should use a proxy for geminiService', () => {
    const servicePath = path.resolve(__dirname, '../services/gemini.ts');
    const content = fs.readFileSync(servicePath, 'utf8');
    expect(content).toContain("fetch('/api/determine-apps'");
    expect(content).toContain("fetch('/api/generate-speech'");
    expect(content).not.toContain('@google/genai');
  });
});
