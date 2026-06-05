'use client';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, params);
  }
}

export function trackToolUsed(toolName: string, inputValue: number, resultValue: number) {
  trackEvent('tool_used', { tool_name: toolName, input_value: inputValue, result_value: resultValue });
}

export function trackLanguageSwitched(fromLang: string, toLang: string) {
  trackEvent('language_switched', { from_language: fromLang, to_language: toLang });
}

export function trackCalculatorResult(toolName: string, resultValue: number) {
  trackEvent('calculator_result', { tool_name: toolName, result_value: resultValue });
}

export function trackAiQuery(query: string, lang: string) {
  trackEvent('ai_assistant_query', { query_length: query.length, language: lang });
}

export function trackArticleView(articleSlug: string, category: string) {
  trackEvent('article_view', { article_slug: articleSlug, category });
}
