/* global React, ReactDOM */
(function () {
    function allReady() {
        var R = window.SOA || {};
        var App = R.app && R.app.App;
        var C   = R.components;
        if (!App || !C) return false;

        var required = ['Nav','AuthCard','AdminPanel','Marketplace','MyPurchases','AccessService'];
        return required.every(function (k) {
            var t = typeof C[k];
            return t === 'function' || t === 'object';
        });
    }

    function boot() {
        try {
            var rootEl = document.getElementById('root');
            if (!rootEl) return setTimeout(boot, 30);       // ← FIX: quitar la 'N'
            if (!allReady()) return setTimeout(boot, 30);

            var App = window.SOA.app.App;
            var root = ReactDOM.createRoot(rootEl);
            root.render(React.createElement(App));
        } catch (e) {
            console.error('Boot error:', e);
            setTimeout(boot, 60);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
