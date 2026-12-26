type NavigationPillsViewRoot = Window & typeof globalThis & { NavigationPillsView?: Readonly<{ render(document?: Document | null): void }> };
(function (root: NavigationPillsViewRoot) {
    'use strict';
    function render(document?: Document | null): void {
        const doc = document || root.document;
        if (!doc || typeof doc.querySelectorAll !== 'function') return;
        doc.querySelectorAll<HTMLElement>('.nav-bottom .nav-btn').forEach(button => {
            if (!button || !button.style || !button.classList) return;
            let pill = button.querySelector<HTMLElement>('.nav-pill-content');
            if (!pill) {
                pill = doc.createElement('span');
                pill.className = 'nav-pill-content';
                while (button.firstChild) pill.appendChild(button.firstChild);
                button.appendChild(pill);
            }
            const active = button.classList.contains('active');
            Object.assign(button.style, {
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                minHeight: '44px',
                padding: '0'
            });
            Object.assign(pill.style, {
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '3px',
                width: 'calc(100% - 10px)',
                maxWidth: '104px',
                minHeight: '48px',
                padding: '5px 8px',
                boxSizing: 'border-box',
                borderRadius: '16px',
                background: active ? '#E6F1FB' : 'transparent',
                color: active ? '#004A91' : ''
            });
            const icon = pill.querySelector<SVGElement>('svg');
            if (icon) Object.assign(icon.style, {
                width: '21px',
                height: '21px',
                padding: '0',
                background: 'transparent',
                borderRadius: '0',
                boxSizing: 'border-box',
                color: active ? '#004A91' : '',
                stroke: 'currentColor'
            });
            const label = pill.querySelector<HTMLElement>('span');
            if (label) label.style.lineHeight = '1.1';
        });
    }
    root.NavigationPillsView = Object.freeze({ render });
})(window as NavigationPillsViewRoot);
