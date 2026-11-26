import type { AppInfo } from "@/content/types";
import { privacy } from "./privacy";
import { store } from "./store";
import { terms } from "./terms";

/**
 * JAXFAST, our intermittent fasting and habit tracker. Page: /jaxfast/
 *
 * Files in this folder:
 *   index.ts    this file: name, features, links
 *   store.ts    store text (written by hand until the app is on Google Play)
 *   privacy.ts  Privacy Policy, copied word for word from the app's assets/legal/privacy_policy.md
 *   terms.ts    Terms of Use, copied word for word from the app's assets/legal/terms_of_use.md
 *   icon        public/jaxfast/icon.png
 *
 * Not on Google Play yet, so there is no `playStoreUrl`: the page shows
 * "Coming soon to Google Play" and no download buttons. When it goes live,
 * add `playStoreUrl` and run `npm run update:play`.
 *
 * `googleDataUse` explains the optional Google Drive backup on the product
 * page, as Google's OAuth review requires. Keep it in step with privacy.ts.
 */
export const jaxfast: AppInfo = {
  slug: "jaxfast",
  name: "JaxFast",
  tagline: store.shortDescription,
  description: store.intro.join(" "),
  iconSrc: "/jaxfast/icon.png",
  category: "HealthApplication",
  keywords: ["intermittent fasting app", "fasting tracker", "16:8 fasting", "water tracker", "BMI tracker", "step counter", "Habit Garden"],
  features: [
    {
      title: "Live fasting timer",
      icon: "clock",
      text: "A metabolic dial shows your time, the current fasting stage and your progress to the goal.",
    },
    {
      title: "Plans from 12:12 to 20:4",
      icon: "calendar",
      text: "Popular fasting plans with a tailored pick for your goal. Every fast is a water fast.",
    },
    {
      title: "Safe by design",
      icon: "heart",
      text: "A health check before you start, no rewards for longer fasts and no guilt for ending early.",
    },
    {
      title: "Water, weight, BMI and steps",
      icon: "chart",
      text: "Log water and weight, see your BMI and healthy range, and count steps with your phone's own sensor.",
    },
    {
      title: "Habit Garden",
      icon: "spark",
      text: "A living garden grows from your healthy habits, with badges and levels. Nothing is ever taken away.",
    },
    {
      title: "Private and offline",
      icon: "lock",
      text: "No account, no ads and no tracking. Your health data stays on your phone.",
    },
  ],
  googleDataUse: {
    title: "How JaxFast uses your Google account",
    paragraphs: [
      "JaxFast asks you to sign in with Google only when you choose to back up to Google Drive (Settings → Backup & restore → Back up to Google Drive). Signing in is never required to use the app, and offline file backups need no account.",
      "The app requests the \"drive.appdata\" permission, which lets it see and manage only the files JaxFast itself puts in a hidden app folder in your Google Drive. It cannot see your other files, photos or documents. On your phone it remembers the email address of the connected account, only to show \"Connected as …\".",
      "Backups go straight from your phone to your own Drive over an encrypted connection. JaxFast has no servers, and we never receive, store or share your Google data or your backups. The app keeps your newest 5 backups and reads them only when you choose Restore. You can disconnect at any time and delete the backups from Google Drive (Settings → Manage apps → JaxFast → Delete hidden app data).",
      "JaxFast's use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements.",
    ],
  },
  store,
  privacy,
  terms,
};
