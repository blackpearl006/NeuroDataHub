/**
 * Clipboard copy helper with transient visual checkmark feedback.
 * Used by CLI snippet copy buttons on the NeuroDataHub CLI page.
 */

function showCopyFeedback(event) {
    const button = event?.target?.closest('.copy-btn');
    if (!button) return;

    const originalIcon = button.innerHTML;
    button.innerHTML = '<i class="fas fa-check"></i>';
    button.style.color = '#10b981';

    window.setTimeout(() => {
        button.innerHTML = originalIcon;
        button.style.color = '';
    }, 1000);
}

/**
 * Copy a command string to the system clipboard with fallback for non-HTTPS contexts.
 *
 * @param {string} text Text to copy.
 * @param {Event} [event] Click event from the triggering copy button.
 */
export function copyToClipboard(text, event) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => showCopyFeedback(event));
        return;
    }

    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
        document.execCommand('copy');
        showCopyFeedback(event);
    } catch (err) {
        console.error('Failed to copy text to clipboard:', err);
    } finally {
        textArea.remove();
    }
}
