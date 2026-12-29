(function (root) {
    'use strict';
    function render(documentRef, message) {
        const notice = documentRef.getElementById('unitPathNotice');
        if (!notice)
            return;
        notice.textContent = message;
        notice.hidden = false;
    }
    function hide(documentRef) {
        const notice = documentRef.getElementById('unitPathNotice');
        if (notice)
            notice.hidden = true;
    }
    root.UnitPathNoticeView = Object.freeze({ render, hide });
})(window);
