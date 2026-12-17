/** With `www`: the bare domain and vidadejogador.com both redirect here. */
export const SITE_URL = "https://www.playerlife.gg";

/**
 * The game is in closed testing, so its listing isn't public and the link would
 * open an error page. At launch:
 * `https://play.google.com/store/apps/details?id=com.playerlifegames.football`.
 * Until then the button reads "coming soon".
 */
export const PLAY_STORE_URL: string | null = null;

/**
 * The App Store link needs the app's numeric id (`https://apps.apple.com/app/id<number>`),
 * which exists once the app is created in App Store Connect. Until then the
 * button reads "coming soon".
 */
export const APP_STORE_URL: string | null = null;

/** Where privacy requests go. */
export const CONTACT_EMAIL = "contato@vidadejogador.com";

export const DEVELOPER_NAME = "PC Pocket Games";

/** The privacy policy's "last updated" date. */
export const PRIVACY_UPDATED = "2026-12-16";
