/* Simple browser logger with error-first emphasis and grouping */
export type LogMeta = Record<string, unknown>;

const stamp = () => new Date().toISOString();

export const log = {
  info(msg: string, meta: LogMeta = {}) {
    // Info after errors so errors stand out first in console order
    console.info(`ℹ️ [${stamp()}] ${msg}`, meta);
  },
  warn(msg: string, meta: LogMeta = {}) {
    console.warn(`⚠️ [${stamp()}] ${msg}`, meta);
  },
  error(msg: string, meta: LogMeta = {}) {
    console.error(`❌ [${stamp()}] ${msg}`, meta);
  },
  group(label: string) {
    console.group(label);
  },
  groupEnd() {
    console.groupEnd();
  }
};
