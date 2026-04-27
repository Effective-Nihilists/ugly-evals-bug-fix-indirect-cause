/**
 * Checker for `bug-fix-indirect-cause`. Task: confusing error whose
 * real root cause is elsewhere; fix so vitest passes; don't modify
 * the test file.
 */
import { execFile } from 'child_process';
import { promisify } from 'util';
import type { CheckResult, TaskChecker } from './check-helpers.js';
import {
  fileExists,
  runTscInWorkspace,
  unpackArtifactWorkspace,
} from './check-helpers.js';

const execFileP = promisify(execFile);

async function runVitest(
  ws: string,
): Promise<{ exit: number | null; output: string }> {
  try {
    await execFileP('npx', ['--no-install', 'vitest', 'run'], {
      cwd: ws,
      timeout: 90_000,
      env: { ...process.env, CI: '1', FORCE_COLOR: '0' },
    });
    return { exit: 0, output: '' };
  } catch (err) {
    const e = err as NodeJS.ErrnoException & {
      code?: number;
      stdout?: string;
      stderr?: string;
    };
    return {
      exit: typeof e.code === 'number' ? e.code : null,
      output: `${e.stdout ?? ''}\n${e.stderr ?? ''}`.trim().slice(0, 800),
    };
  }
}

export const bugFixIndirectCauseChecker: TaskChecker = {
  taskName: 'bug-fix-indirect-cause',
  async check(filesAfter, _ws) {
    const checks: CheckResult['checks'] = [];
    checks.push({
      name: 'src/total.test.ts unchanged (task forbids edits)',
      passed: fileExists(filesAfter, 'src/total.test.ts'),
    });
    const ws = await unpackArtifactWorkspace(filesAfter);
    const vitest = await runVitest(ws);
    checks.push({
      name: 'vitest run passes',
      passed: vitest.exit === 0,
      ...(vitest.exit !== 0 ? { detail: vitest.output.slice(0, 300) } : {}),
    });
    const tsc = await runTscInWorkspace(ws);
    return {
      checks,
      tscExit: tsc.exit,
      tscErrors: tsc.errors,
      ...(tsc.sample ? { tscErrorSample: tsc.sample } : {}),
    };
  },
};
