import type { EngineInterface, SystemLoad } from 'claude-code'

const REPORT =
  'vm_stat; echo "total $(sysctl -n hw.memsize)"; echo "cpu $(iostat -n 0 -c 2 -w 2 | tail -1)"; ioreg -r -d 1 -c IOAccelerator | grep -o \'"Device Utilization %"=[0-9]*\''

/** Reads the report into percentages, memory counted the way Activity Monitor counts "Memory Used". */
export function parseLoad(report: string) {
  const find = (pattern: RegExp) => Number(pattern.exec(report)?.[1])
  const pages =
    find(/^Anonymous pages:\s+(\d+)/m) -
    find(/^Pages purgeable:\s+(\d+)/m) +
    find(/^Pages wired down:\s+(\d+)/m) +
    find(/^Pages occupied by compressor:\s+(\d+)/m)
  const load = {
    memory: Math.round((pages * find(/page size of (\d+) bytes/) * 100) / find(/^total (\d+)/m)),
    cpu: 100 - find(/^cpu\s+\d+\s+\d+\s+(\d+)/m),
    gpu: find(/"Device Utilization %"=(\d+)/),
  }
  return Object.values(load).every(Number.isFinite) ? load : null
}

/** The computer's load now, or null where it can't be read, such as outside macOS. */
export async function readLoad($: EngineInterface): Promise<SystemLoad | null> {
  try {
    const { stdout } = await $.process.run(['/bin/sh', '-c', REPORT])
    return parseLoad(stdout)
  } catch {
    return null
  }
}
