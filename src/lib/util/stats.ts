/**
 * Statistics utilities.
 *
 * Analytics and telemetry are intentionally disabled.
 * No external tracking services are initialized.
 */

export let plausible: undefined = undefined;

/**
 * Analytics initialization is disabled.
 */
export const initAnalytics = async (): Promise<void> => {
  return;
};

/**
 * Retained for compatibility with existing imports.
 */
export const getAnalyticsSafeUrl = (): string => {
  const { origin, pathname, search } = window.location;
  return origin + pathname + search;
};

/**
 * Count lines in Mermaid source.
 */
export const countLines = (code: string): number => {
  return (code.match(/\n/g)?.length ?? 0) + 1;
};

/**
 * Statistics collection is disabled.
 */
export const saveStatistics = ({
  code,
  renderTime,
  isRough,
  diagramType
}: {
  code: string;
  renderTime: number;
  isRough: boolean;
  diagramType?: string;
}): void => {
  // Intentionally disabled.
};

/**
 * Preserve analytics event names for compatibility.
 */
const delaysPerEvent = {
  bannerClick: 0,
  bannerClose: 0,
  chooseEditor: 0,
  contextMenu: 0,
  copyClipboard: 0,
  copyMarkdown: 0,
  download: 0,
  history: 0,
  loadFile: 0,
  loadGist: 0,
  loadSampleDiagram: 0,
  mermaidChartClick: 0,
  migration: 0,
  mobileViewToggle: 0,
  pwaInstalled: 0,
  render: 0,
  renderDiagram: 0,
  themeChange: 0,
  version: 0
} as const;

export type AnalyticsEvent = keyof typeof delaysPerEvent;

/**
 * Event tracking is disabled.
 */
export const logEvent = (
  name: AnalyticsEvent,
  data?: Record<string, string | number | boolean>
): void => {
  // Intentionally disabled.
};

/**
 * Mermaid Chart tracking is disabled.
 */
export const logMermaidChartClick = (source: string): void => {
  // Intentionally disabled.
};
