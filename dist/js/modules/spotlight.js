/**
 * Real-time Spotlight Cursor Glow Module (ES Module)
 * Leverages high-performance event delegation to support both static and dynamic cards.
 */

export function initSpotlights() {
  document.addEventListener("mousemove", (e) => {
    // Dynamically match any card under the cursor (supports dynamic cards)
    const card = e.target.closest(".spotlight-card");
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Set custom CSS coordinates
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  });
}
