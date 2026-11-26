import { p, ul, type LegalDocument } from "@/content/types";

/**
 * JaxFast's Privacy Policy, copied word for word from the app's
 * `assets/legal/privacy_policy.md` (D:\JaxFast\mobile-app). The app's table in
 * section 2 is written here as a list ("information: why it's kept"). Keep the
 * two in step and update the date together.
 */
export const privacy: LegalDocument = {
  title: "Privacy Policy",
  effectiveDate: "12 November 2026",
  intro:
    'This Privacy Policy explains how JaxFast (the "App"), published by Jaxen Labs ("we", "us", "our"), looks after your information. The App\'s package identifier is com.jaxenlabs.jaxfit.',
  sections: [
    {
      heading: "The short version",
      blocks: [
        p("JaxFast works offline. Your fasting, water, weight and profile data stay on your phone, unless you back them up to a file or to your own Google Drive. We don't run servers that receive it, and there's no advertising or tracking. Crash reports (which you can switch off) and News & tips (only if you say yes) use Google Firebase, and they never include your health data (see section 5)."),
      ],
    },
    {
      heading: "1. Who we are",
      blocks: [p("Jaxen Labs makes and publishes JaxFast. You can reach us any time at jaxenlabs.dev@gmail.com.")],
    },
    {
      heading: "2. What the App keeps, on your device only",
      blocks: [
        p("To do its job, the App saves a few things in a private database inside its own storage on your device:"),
        ul(
          "**Fasting sessions (start time, end time, plan, notes):** to run the timer and show your history.",
          "**Water intake entries:** to show your hydration log.",
          "**Weight entries, height, units and goals:** to show your trends and work out your BMI for the health check.",
          '**Health check results (for example "longer fasts locked" or "adult confirmed") and the time you continued past a health note:** to keep the right fasting options in place for you.',
          '**Food allergies you choose to tell us (for example "peanuts"):** to only suggest recipes that are safe for you.',
          "**App preferences (for example reminders, theme, units):** to remember your settings.",
        ),
        p("**Your health check answers are never saved.** The App only keeps the result (such as whether longer fasts are locked), not the medical answers you ticked or the reason behind them."),
        p("**None of this is sent to us or anyone else.** It stays on your device unless you choose to make a backup, as a file or in your own Google Drive (see section 4). The technical information in section 5 (crash reports, app-speed data and push notifications) never includes any of it."),
      ],
    },
    {
      heading: "3. What we don't collect",
      blocks: [
        ul(
          'No advertising, tracking or "attribution" software. No Google Analytics, and no use of your device\'s advertising ID.',
          "Crash reports and app-speed data are limited to the technical details in section 5, and you can switch them off.",
          "No JaxFast account, email address, name or password needed. (Signing in to Google is only needed if you choose Cloud backup, see section 4.)",
          "No location, contacts, photos or device identifiers for tracking.",
          "We don't sell, rent or share your personal information.",
          "No in-app purchases or subscriptions, so there's no payment service in the App.",
        ),
      ],
    },
    {
      heading: "4. Backups you create",
      blocks: [
        p("A backup is only made when you ask for one, in **Settings → Backup & restore**. Backups hold your health and wellness data and are not protected by a password, so keep them somewhere safe. There are two kinds:"),
        p('**Offline backup (a .jaxfast file).** "Save file" lets you choose where the file goes (for example your device\'s storage or a USB stick) using your device\'s normal save screen. Once saved, the file is handled by wherever you put it, under that service\'s own privacy policy.'),
        p('**Cloud backup (your own Google Drive).** If you tap "Back up to Google Drive", Google asks you to sign in and to allow JaxFast to use a private app folder in your Google Drive. The backup then goes **directly from your device to your own Google Drive** over an encrypted connection. It is never sent to us, and we have no access to your Google Drive or your backups. JaxFast asks only for Google\'s drive.appdata permission, which lets it see and manage **only the files JaxFast itself put in that hidden folder** — not your other files, photos or documents. The App keeps your newest 5 backups there and deletes older ones; it reads them back only when you choose "Restore". On your device, the App remembers the email address of the Google account you used, only to show "Connected as …"; Google keeps the sign-in itself. **Disconnect** (or **Delete All Data**) signs your device out; the backups already in your Drive stay there until you delete them (Google Drive settings → Manage apps → JaxFast → Delete hidden app data). Google stores them under Google\'s privacy policy (https://policies.google.com/privacy).'),
        p("JaxFast's use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy (https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements. That information is used only to save and restore your backups, is never used for advertising, and is never sold or shared."),
        p("Restoring a backup (from a file or from Google Drive) reads the backup you pick and replaces the data currently in the App."),
      ],
    },
    {
      heading: "5. Notifications, crash reports and app-speed data (Google Firebase)",
      blocks: [
        p("**Notification permission.** The first time you reach the Today screen after setup, your device asks whether JaxFast may show notifications. This is one permission for the whole App, and you can say no: the App works fully without notifications. You can change your answer any time in your device's settings, or from **Settings → Notifications** in the App."),
        p("**Fasting reminders.** If notifications are allowed, the App schedules reminders during a fast (for example when you reach a new stage or your goal) and, on Android, shows an ongoing timer notification. Your device's own operating system creates and delivers these, and their content never goes over the internet. To stop them, turn off JaxFast's notifications in your device's settings (Android also lets you turn off each kind separately)."),
        p('**News & tips (push notifications), only if you opt in.** News & tips is **off** until you choose to receive it. After you allow notifications, the App asks you once whether you\'d like occasional fasting tips, new guides and app news from Jaxen Labs; it stays off if you choose "No thanks". You can also turn it on or off at any time in **Settings → Notifications → News & tips**. If you opt in, messages are sent through **Firebase Cloud Messaging**, a Google service, and your device is registered with Firebase using an app-instance identifier created by Firebase (not your name, email or phone number). We don\'t keep a list of devices or people, and messages go to everyone who opted in, not to you personally. Turning News & tips off (or using **Delete All Data**) unregisters your device, and no more messages arrive. Fasting reminders and the App\'s features never depend on News & tips.'),
        p("**Crash reports and app-speed data.** To find and fix problems, the App uses **Firebase Crashlytics** and **Firebase Performance Monitoring**, both Google services. If the App crashes or hits an unexpected error, it sends a report with the type of error, a cleaned-up error message (numbers, typed text, email addresses, links and file paths are removed first), where in the App's code it happened, and technical device details such as device model, operating system version, App version, language and a Firebase installation identifier. App-speed data records how long things take (for example starting the App or creating a backup) and how smoothly screens draw. **These never include your fasting, water, weight, health check or profile data, or anything you type.** You can switch both off any time in **Settings → Privacy & security → Share crash reports & speed data**, and any report still waiting on your device is then deleted."),
        p("Crash reports and app-speed data are on when you first install the App; News & tips is off until you opt in. Google processes this information on our behalf; see Google's privacy policy (https://policies.google.com/privacy) and Firebase privacy information (https://firebase.google.com/support/privacy). Firebase keeps crash reports for 90 days."),
        p("You can turn News & tips off in the App, and all of JaxFast's notifications off in your device settings, at any time."),
      ],
    },
    {
      heading: "6. How long information is kept",
      blocks: [
        p("Your information stays on your device until you delete it. You can remove it any time by:"),
        ul(
          "using **Settings → Delete All Data** in the App, which permanently erases all fasting, water, weight, profile and preference data the App stores on that device; or",
          "uninstalling the App, which removes its private storage from your device.",
        ),
        p("Deleted data can't be recovered unless you made a backup first. Crash reports held by Firebase are deleted after 90 days (see section 5)."),
      ],
    },
    {
      heading: "7. Your rights and choices",
      blocks: [
        p("Your health data lives on your device (and in any backups you make), so you're in full control: you can view it in the App, back it up and delete it whenever you like. Depending on where you live, you may also have rights under local law (for example to access, correct or erase personal information, or to object to processing). For information held by Google Firebase (section 5), contact us at jaxenlabs.dev@gmail.com and we'll help where we can."),
      ],
    },
    {
      heading: "8. Security",
      blocks: [
        p("Your data is kept in the App's private storage, which other apps can't normally read, and the App writes data carefully to protect it from corruption. No storage is perfectly secure, so please use a screen lock on your device and keep backup files safe."),
      ],
    },
    {
      heading: "9. Children",
      blocks: [
        p("JaxFast is only for people aged 16 and over. The App asks for your birth year and only offers years that make you 16 or over (the year itself is not saved). We don't knowingly collect information from children, and because the App doesn't send personal information to us, we don't hold any."),
      ],
    },
    {
      heading: "10. International users",
      blocks: [
        p("The App doesn't transfer your health data anywhere. The technical information processed by Google Firebase (section 5) may be processed in other countries under Google's safeguards."),
      ],
    },
    {
      heading: "11. Changes to this policy",
      blocks: [
        p("We may update this Privacy Policy from time to time, for example when the App gets new features. The new version will come with the App and show a new effective date. If a change makes a real difference to how your information is handled, we'll let you know in the App before it takes effect."),
      ],
    },
    {
      heading: "12. Contact",
      blocks: [p("Questions about privacy? We'd love to hear from you at jaxenlabs.dev@gmail.com.")],
    },
  ],
};
