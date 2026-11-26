import { p, ul, type LegalDocument } from "@/content/types";

/**
 * JaxFast's Terms of Use, copied word for word from the app's
 * `assets/legal/terms_of_use.md` (D:\JaxFast\mobile-app). Keep the two in step
 * and update the date together.
 */
export const terms: LegalDocument = {
  title: "Terms of Use",
  effectiveDate: "12 November 2026",
  intro:
    'These Terms of Use (the "Terms") are an agreement between you and Jaxen Labs ("we", "us", "our") about your use of the JaxFast mobile app (the "App", package identifier com.jaxenlabs.jaxfit). By downloading or using the App, you agree to these Terms. If you don\'t agree, please don\'t use the App.',
  sections: [
    {
      heading: "1. Medical disclaimer",
      blocks: [
        p("**JaxFast is an educational habit tracker for general wellness and cellular longevity. It does not provide medical diagnoses or clinical advice. Consult a healthcare provider before fasting.**"),
      ],
    },
    {
      heading: "2. A wellness guide, not medical advice",
      blocks: [
        ul(
          "JaxFast is a general wellness and learning tool. It isn't a medical device, and it isn't meant to diagnose, treat, cure or prevent any disease or condition.",
          "The information in the App, including the metabolic stage insights, is educational. It describes what research suggests and isn't a promise of any result. Everyone responds to fasting differently.",
          "Fasting is not suitable for everyone. You **should not fast without your doctor's approval** if you are pregnant, trying to conceive or breastfeeding; are underweight (a BMI below 18.5); have, or have had, an eating disorder; have type 1 diabetes; or take insulin or other medicine that lowers blood sugar. Please also talk to a healthcare provider before you start fasting if you have any other health condition or take regular medication.",
          "JaxFast is built for fasts where you keep drinking water. If you feel dizzy, faint or unwell, stop your fast, eat and drink, and get medical help if you need it. The App is never a reason to ignore or put off advice from a medical professional.",
          "In an emergency, call your local emergency services.",
        ),
        p("**Your choices and your risk.** Changes to how and when you eat, including fasting, carry risks, which may include the risk of illness, bodily injury or, in rare cases, death. You decide whether, when and how long to fast, and you use the App and follow any information in it **at your own risk**. By using the App, you confirm that you understand these risks and accept them, to the extent the law allows."),
      ],
    },
    {
      heading: "3. Who can use the App",
      blocks: [
        p("You must be **at least 16 years old** to use the App. If you are under 16, please don't use it. When you set up the App it asks for your birth year and only offers years that make you 16 or over. If you are 16 or 17, we suggest starting with gentle fasts and having a quick chat with a parent or doctor."),
        p("During setup, the App also asks a few health questions. If any apply to you, it shows a short note you must acknowledge and keeps fasts longer than 24 hours locked. That note does not mean fasting is safe for you; section 2 still applies. You agree to answer these questions honestly."),
      ],
    },
    {
      heading: "4. Licence",
      blocks: [
        p("We give you a personal, non-exclusive, non-transferable, revocable licence to install and use the App on devices you own or control, for your own non-commercial use, in line with these Terms and the rules of the store you downloaded it from. You may not copy, modify, distribute, sell, reverse engineer or create derivative works from the App, except where the law expressly allows it."),
      ],
    },
    {
      heading: "5. Your data",
      blocks: [
        p("The App stores your data on your device. How we handle information is explained in the **Privacy Policy**, which forms part of these Terms. You're responsible for your device, for keeping backups if you want them, and for any backup files you export. **Delete All Data** in Settings permanently erases the App's data on that device."),
      ],
    },
    {
      heading: "6. Fair use",
      blocks: [
        p("Please don't misuse the App. That includes trying to get around its health settings (such as the lock on longer fasts), interfering with how it works, or using it in a way that breaks the law."),
      ],
    },
    {
      heading: "7. Content and intellectual property",
      blocks: [
        p("The App, including its design, text, graphics, stage insights and recipes, belongs to Jaxen Labs or its licensors and is protected by intellectual-property laws. Research references in the App belong to their authors and publishers and are cited for educational purposes."),
      ],
    },
    {
      heading: "8. Third-party services",
      blocks: [
        p("The App has no in-app purchases. Crash reports and app-speed data (which you can switch off) and News & tips push notifications (only if you opt in) use Google Firebase, as described in the Privacy Policy, and Google's own terms apply to that service. If you downloaded the App from the Apple App Store, you also agree to Apple's Licensed Application End User License Agreement, and Apple is not responsible for the App or its support."),
      ],
    },
    {
      heading: "9. Disclaimer of warranties",
      blocks: [
        p('To the fullest extent permitted by law, the App is provided **"as is" and "as available"**, without warranties of any kind, whether express or implied, including warranties of merchantability, fitness for a particular purpose, accuracy and non-infringement. We don\'t promise that the App will always be available or error-free, or that you\'ll reach any particular health or wellness outcome.'),
      ],
    },
    {
      heading: "10. Limitation of liability",
      blocks: [
        p("To the fullest extent permitted by law, Jaxen Labs and its team will **not be liable** for any indirect, incidental, special, consequential or punitive damages, or for any loss of data, health outcome, profits or goodwill, arising from or related to your use of, or inability to use, the App — including any decision you make about fasting, eating or exercise based on the App. Our total liability for any claim relating to the App is limited to the amount you paid for the App in the twelve (12) months before the claim."),
        p("Nothing in these Terms limits liability that can't be limited by law, such as liability for death or personal injury caused by negligence, or for fraud, and nothing affects your statutory rights as a consumer."),
      ],
    },
    {
      heading: "11. Ending these Terms",
      blocks: [
        p("You can stop using the App at any time by uninstalling it. We may suspend or end your licence if you seriously breach these Terms. Sections 1, 2, 7, 9, 10 and 13 continue to apply after these Terms end."),
      ],
    },
    {
      heading: "12. Changes to these Terms",
      blocks: [
        p("We may update these Terms from time to time. The new version will come with the App and show a new effective date. If a change is material, we'll let you know in the App before it takes effect. If you keep using the App after that, you accept the updated Terms."),
      ],
    },
    {
      heading: "13. Governing law",
      blocks: [
        p("These Terms are governed by the laws of the place where Jaxen Labs is established, unless the law of your country of residence gives you mandatory consumer protections, which continue to apply."),
      ],
    },
    {
      heading: "14. Contact",
      blocks: [p("Questions about these Terms? Get in touch at jaxenlabs.dev@gmail.com.")],
    },
  ],
};
