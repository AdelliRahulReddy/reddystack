// Only fixed action names. No searches, notes, colours, links or account identifiers.
export function builderAction(action:'save_story'|'save_tool'|'save_note'|'lesson_complete'|'challenge_complete'|'wall_post'|'use_utility') {
  if (typeof window.gtag === 'function') window.gtag('event','builder_'+action);
}
