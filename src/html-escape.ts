type HtmlEscapeApi = Readonly<{ escapeHtml(value: unknown): string }>;
type HtmlEscapeRoot = typeof globalThis & { HtmlEscape?: HtmlEscapeApi };
(function (root: HtmlEscapeRoot) {
    'use strict';
    function escapeHtml(value: unknown): string {
        return String(value == null ? '' : value).replace(/[&<>"']/g, character => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
        } as Record<string, string>)[character]);
    }
    root.HtmlEscape = Object.freeze({ escapeHtml });
})(typeof window !== 'undefined' ? window as HtmlEscapeRoot : globalThis);
