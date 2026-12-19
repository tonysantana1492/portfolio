// Analytics events are intentionally disabled. Keep the typed interface for callers
// without collecting query content or shipping a validation library to the browser.
export type Event = {
  name:
    | "copy_npm_command"
    | "copy_code_block"
    | "play_name_pronunciation"
    | "open_command_menu"
    | "command_menu_search"
    | "command_menu_action"
    | "blog_search";
  properties?: Record<string, string | number | boolean | null>;
};
export function trackEvent(_input: Event): void {}
