// ============================================
// MAINTENANCE POPUP CHECKER
// Shows a blocking popup with the reopening date.
// Delete maintenance.js + maintenance.css from HTML to remove it.
// ============================================

(function () {
    // ---- Safe fallbacks ----
    var ENABLED = (typeof MAINTENANCE_ENABLED !== 'undefined') ? MAINTENANCE_ENABLED : true;
    var REOPEN_DATE = (typeof MAINTENANCE_REOPEN_DATE !== 'undefined') ? MAINTENANCE_REOPEN_DATE : 'Coming Soon';
    var PREVIEW_PARAM = (typeof MAINTENANCE_PREVIEW_PARAM !== 'undefined') ? MAINTENANCE_PREVIEW_PARAM : 'preview';

    // ---- Skip if disabled ----
    if (!ENABLED) return;

    // ---- Skip on admin panel ----
    var path = window.location.pathname.toLowerCase();
    if (path.indexOf('admin.html') !== -1) return;

    // ---- Skip if ?preview=1 ----
    var params = new URLSearchParams(window.location.search);
    if (params.get(PREVIEW_PARAM) === '1') {
        console.log('[Maintenance] Preview bypass active');
        return;
    }

    // ---- Show popup ----
    function run() {
        var overlay = document.createElement('div');
        overlay.id = 'maintenanceOverlay';
        overlay.innerHTML =
            '<div class="maintenance-box">' +
                '<div class="maintenance-icon">🚧</div>' +
                '<div class="maintenance-title">Site Under Maintenance</div>' +
                '<div class="maintenance-subtitle">We\'re upgrading things behind the scenes and fixing some severe Bugs! We will be back soon!.</div>' +
                '<div class="maintenance-label">Back on</div>' +
                '<div class="maintenance-reopen-date">' + REOPEN_DATE + '</div>' +
                '<div class="maintenance-footer-note">— CINE SPOT TEAM</div>' +
            '</div>';
        document.body.appendChild(overlay);

        // Lock page scroll
        document.body.style.overflow = 'hidden';
    }

    if (document.body) run();
    else document.addEventListener('DOMContentLoaded', run);
})();
