type AppNavigationCallbacks = Readonly<{
    syncNavigationPills: () => void;
    updateSrsView: () => unknown;
    renderCourseRoute: () => void;
    scrollToCurrentUnit: (smooth: boolean) => void;
}>;
type AppNavigationActionsApi = Readonly<{
    switchView(documentRef: Document, viewId: string, callbacks: AppNavigationCallbacks): void;
}>;
type AppNavigationRoot = typeof globalThis & { AppNavigationActions?: AppNavigationActionsApi };
(function (global: AppNavigationRoot) {
    'use strict';
    function switchView(documentRef: Document, viewId: string, callbacks: AppNavigationCallbacks): void {
        documentRef.querySelectorAll('.app-view').forEach(element => element.classList.remove('active'));
        const targetView = documentRef.getElementById(`view-${viewId}`);
        if (!targetView) return;
        targetView.classList.add('active');
        documentRef.body.classList.toggle('lesson-active', viewId === 'lesson');
        const navGroup: Record<string, string> = {
            route: 'learn', lesson: 'learn', 'writing-practice': 'learn',
            srs: 'review', ai: 'tutor', dict: 'tutor', profile: 'profile', settings: 'profile'
        };
        const activeGroup = navGroup[viewId];
        documentRef.querySelectorAll('.nav-btn').forEach(element => {
            const active = Boolean(activeGroup) && (element as HTMLElement).dataset.navGroup === activeGroup;
            element.classList.toggle('active', active);
            if (active) element.setAttribute('aria-current', 'page');
            else element.removeAttribute('aria-current');
        });
        callbacks.syncNavigationPills();
        if (viewId === 'srs' || viewId === 'profile' || viewId === 'route') callbacks.updateSrsView();
        if (viewId === 'route') {
            callbacks.renderCourseRoute();
            callbacks.scrollToCurrentUnit(true);
        }
    }
    global.AppNavigationActions = Object.freeze({ switchView });
})(window as AppNavigationRoot);
