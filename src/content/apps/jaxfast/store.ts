// WRITTEN BY HAND until JaxFast is live on Google Play. Once it is, add
// `playStoreUrl` in index.ts and run `npm run update:play`: that replaces this
// file with the real listing, word for word.
import { p, ul, type StoreListing } from "@/content/types";

/** JaxFast's store text, taken from the app's own description (D:\JaxFast\mobile-app\app_description.md). */
export const store: StoreListing = {
  title: "JaxFast: Intermittent Fasting Tracker",
  shortDescription: "Calm, private intermittent fasting tracker with water, weight, BMI and steps.",
  developer: "Jaxen Labs",
  downloads: "0",
  intro: [
    "JaxFast is an offline-first intermittent fasting and habit tracker. A fasting timer with a live metabolic stage dial, hydration, weight, BMI and step tracking, break-fast recipes and a Habit Garden that grows from healthy habits, all in one calm app.",
    "It's private by design, with no account and your data kept on your phone, and safe by design, with a health check before you start, no rewards for longer fasts and no guilt for ending early.",
  ],
  sections: [
    {
      heading: "Fasting, made calm and safe",
      blocks: [
        ul(
          "**Metabolic dial:** see elapsed time or time left, the current stage in its own colour and your progress to the goal.",
          "**Six metabolic stages:** from fed and digesting to ketosis, the autophagy research window and deep renewal, described with \"research suggests\" wording and references.",
          "**Fasting plans:** 12:12, 13:11, 14:10, 16:8, 18:6, 20:4 and more, with a tailored plan for your goal. Every fast is a water fast; dry fasting is never offered.",
          "**Health safety check:** a short screening before you start, which locks longer fasts when they aren't right for you.",
          "**Not feeling well?** One tap ends a fast early, with a supportive message.",
          "**Inside your body:** a live body diagram shows what research suggests is happening at each stage.",
        ),
      ],
    },
    {
      heading: "Track the habits that matter",
      blocks: [
        ul(
          "**Water:** quick-add glasses, a daily goal in ml or fl oz and a weekly chart.",
          "**Weight and BMI:** log your weight, see a smoothed trend line, your BMI with WHO ranges and the healthy weight range for your height.",
          "**Step tracker:** uses your phone's own low-power step counter, with daily goals and week, month and year charts. Nothing goes online.",
          "**Recipes and meal plans:** gentle break-your-fast recipes and simple meal plans.",
          "**Reminders:** stage check-ins and a goal alert from your phone's own notification system.",
        ),
      ],
    },
    {
      heading: "The Habit Garden",
      blocks: [
        p("A living landscape that grows from your healthy habits: fasts become plants, water fills the pond and weigh-ins mark your progress path. Nothing ever dies or is taken away, and there are badges and levels to collect along the way."),
      ],
    },
    {
      heading: "Private by design",
      blocks: [
        ul(
          "No account, no ads and no tracking.",
          "Your fasting, water, weight and profile data stay on your phone, unless you back them up to a file or your own Google Drive.",
          "Export a backup whenever you like, or delete everything with one tap.",
          "Works offline. For people aged 16 and over.",
        ),
      ],
    },
  ],
};
