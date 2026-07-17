function showTime() {
	document.getElementById('currentTime').innerHTML = new Date().toUTCString();
}
// ==========================================
// CYBERSECURITY DEFENSE: XSS ELIMINATOR
// This function manually encodes all dangerous HTML characters.
// Even if an attacker injects code into the checkbox values, 
// it will safely render as plain text on the screen instead of executing.
// ==========================================
function sanitizeString(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')   // Escapes &
        .replace(/</g, '&lt;')    // Escapes <
        .replace(/>/g, '&gt;')    // Escapes >
        .replace(/"/g, '&quot;')  // Escapes " (prevents attribute breakouts)
        .replace(/'/g, '&#39;');  // Escapes ' (prevents attribute breakouts)
}


showTime();
setInterval(function () {
	showTime();
}, 1000);
