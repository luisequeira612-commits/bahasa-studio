type UnitPathNoticeViewApi = Readonly<{ render(documentRef: Document, message: string): void; hide(documentRef: Document): void }>;
type UnitPathNoticeViewRoot = typeof globalThis & { UnitPathNoticeView?: UnitPathNoticeViewApi };
(function (root: UnitPathNoticeViewRoot): void {
    'use strict';
    function render(documentRef: Document, message: string): void {
        const notice = documentRef.getElementById('unitPathNotice');
        if (!notice) return;
        notice.textContent = message;
        notice.hidden = false;
    }
    function hide(documentRef: Document): void {
        const notice = documentRef.getElementById('unitPathNotice');
        if (notice) notice.hidden = true;
    }
    root.UnitPathNoticeView = Object.freeze({ render, hide });
})(window as unknown as UnitPathNoticeViewRoot);
