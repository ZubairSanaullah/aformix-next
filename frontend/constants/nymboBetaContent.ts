export interface BetaCapability {
  id: string;
  title: string;
  iconSrc: string;
  description: string;
}

export interface BetaBenefit {
  id: string;
  title: string;
  description: string;
}

export interface BetaProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface BetaFaqItem {
  id: string;
  question: string;
  answer: string;
  approved: boolean;
}

export const NYMBO_BETA_CONTENT = {
  header: {
    backLink: {
      text: "Back to NYMBO",
      href: "/nymbo",
    },
    endorsement: "An Aformix Product",
    applyButton: {
      text: "Apply",
      href: "#apply",
    },
  },
  hero: {
    eyebrow: "NYMBO PRIVATE BETA · ANDROID",
    headline: "Join the NYMBO private beta",
    tagline: "Your household, in sync.",
    intro:
      "NYMBO helps households organise shared tasks, bills and payments, recurring commitments and renewals, reminders, household members, and documents in one place. We are inviting a first cohort of 10 Android testers to try it before public release.",
    primaryCta: {
      text: "Apply for the beta",
      href: "#apply",
    },
    secondaryLink: {
      text: "How selection works",
      href: "#selection",
    },
    trustLine: "First cohort: 10 testers · Applications reviewed manually · Android only",
    eliaImage: {
      src: "/products/nymbo/beta/elia/elia-beta-hero.png",
      alt: "Elia, the NYMBO illustrated character, resting her chin on her hand and smiling.",
      width: 561,
      height: 701,
    },
  },
  capabilities: {
    sectionId: "what-nymbo-does",
    heading: "What NYMBO helps your household manage",
    items: [
      {
        id: "cap-tasks",
        title: "Shared household tasks",
        iconSrc: "/products/nymbo/beta/icons/checklist-light.png",
        description: "Share who does what around the house.",
      },
      {
        id: "cap-bills",
        title: "Bills and payments",
        iconSrc: "/products/nymbo/beta/icons/receipt-light.png",
        description: "Keep track of what is due.",
      },
      {
        id: "cap-recurring",
        title: "Recurring commitments and renewals",
        iconSrc: "/products/nymbo/beta/icons/repeat-light.png",
        description: "Stay on top of repeating commitments and renewal dates.",
      },
      {
        id: "cap-reminders",
        title: "Reminders",
        iconSrc: "/products/nymbo/beta/icons/bell-light.png",
        description: "Get nudged before things are due.",
      },
      {
        id: "cap-members",
        title: "Household members",
        iconSrc: "/products/nymbo/beta/icons/user-light.png",
        description: "Bring your household into one shared space.",
      },
      {
        id: "cap-documents",
        title: "Documents and attachments",
        iconSrc: "/products/nymbo/beta/icons/paperclip-light.png",
        description: "Keep related files with the commitments they belong to.",
      },
    ] as BetaCapability[],
  },
  benefits: {
    sectionId: "beta-benefits",
    heading: "What beta testers get",
    items: [
      {
        id: "benefit-early-access",
        title: "Early Android access",
        description: "Try NYMBO on your Android device before public release.",
      },
      {
        id: "benefit-free-plus",
        title: "Free NYMBO Plus during the beta",
        description:
          "Plus is free for beta testers. Access is temporary and does not promise permanent Plus access.",
      },
      {
        id: "benefit-voice",
        title: "A voice in the product",
        description: "Your feedback can influence how NYMBO develops.",
      },
    ] as BetaBenefit[],
  },
  process: {
    sectionId: "how-it-works",
    heading: "How the beta works",
    steps: [
      {
        step: 1,
        title: "Apply",
        description: "Complete the application. You will need an Android device.",
      },
      {
        step: 2,
        title: "Manual review",
        description: "We review every application by hand. Applying does not guarantee acceptance.",
      },
      {
        step: 3,
        title: "Selection",
        description:
          "We choose a first cohort of 10 testers from the applications. Selection is not first-come, first-served.",
      },
      {
        step: 4,
        title: "Access",
        description:
          "Selected testers receive the Android test build through restricted Google Drive access, using the Google account email they provided.",
      },
    ] as BetaProcessStep[],
    criteriaHeading: "What we look for",
    criteria: [
      "A genuine household use case",
      "Thoughtful answers",
      "Willingness to report bugs and give constructive feedback",
      "Android device and OS compatibility",
      "A reasonable mix of household sizes and devices",
    ],
  },
  application: {
    sectionId: "apply",
    heading: "Apply for the private beta",
    embedUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSda3ieTSjD06x8W7M1-nEG5Tw21Zc150t9ydc2Dn22GAlowXg/viewform?embedded=true",
    formUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSda3ieTSjD06x8W7M1-nEG5Tw21Zc150t9ydc2Dn22GAlowXg/viewform",
    iframeTitle: "NYMBO private beta application form",
    disclosure: {
      part1:
        "We collect the details you enter in this form (your name, contact email, Google account email, country, household size, Android device and version, and your answers) to review your application. If you are selected, we use your Google account email only to grant access to the test build through restricted Google Drive. Applications are stored in Google Forms and Google Sheets and reviewed manually by the Aformix team. We delete application data when the beta ends. If you are selected, free NYMBO Plus on your account also ends when the beta ends, and the documents and records you add to NYMBO during the beta are deleted. To ask about your data or request deletion sooner, contact ",
      contactEmail: "contact@aformix.com",
      part2: ". See the ",
      privacyPolicyText: "NYMBO Privacy Policy",
      privacyPolicyHref: "/nymbo/privacy-policy",
      part3: ".",
    },
    fallback: {
      linkText: "Having trouble? Open the form in a new tab.",
      note: " (opens Google Forms)",
    },
  },
  faq: {
    sectionId: "frequently-asked-questions",
    heading: "Frequently asked questions",
    items: [
      {
        id: "faq-what-is-nymbo",
        question: "What is NYMBO?",
        answer:
          "NYMBO is an Android app from Aformix that helps households organise shared tasks, bills and payments, recurring commitments and renewals, reminders, household members, and documents. It is not a budgeting or financial management app.",
        approved: true,
      },
      {
        id: "faq-what-manages",
        question: "What does NYMBO help households manage?",
        answer:
          "Shared household tasks, bills and payments, recurring commitments and renewals, reminders, household members, and documents and attachments.",
        approved: true,
      },
      {
        id: "faq-who-can-apply",
        question: "Who can apply for the beta?",
        answer:
          "People with an Android device who have a genuine household organisation use case. The application asks for your country, household size, Android device and Android version so we can build a representative first cohort.",
        approved: true,
      },
      {
        id: "faq-android-available",
        question: "Is the beta available on Android?",
        answer: "Yes. The private beta is for Android devices only.",
        approved: true,
      },
      {
        id: "faq-how-selected",
        question: "How are testers selected?",
        answer:
          "We choose a first cohort of 10 testers based on a genuine household use case, thoughtful answers, willingness to report bugs and give constructive feedback, Android device and OS compatibility, and a reasonable mix of household sizes and devices. Selection is not first-come, first-served. Applications are reviewed manually.",
        approved: true,
      },
      {
        id: "faq-what-included",
        question: "What does beta access include?",
        answer:
          "Early access to the NYMBO Android test build, shared through restricted Google Drive access, and free NYMBO Plus access during the beta.",
        approved: true,
      },
      {
        id: "faq-plus-free",
        question: "Is NYMBO Plus free during the beta?",
        answer:
          "Yes. NYMBO Plus is free for beta testers during the beta. This access is temporary and does not guarantee permanent Plus access or subscription benefits.",
        approved: true,
      },
      {
        id: "faq-permanent-access",
        question: "Is beta access permanent?",
        answer: "No. Beta access and free Plus access are temporary.",
        approved: true,
      },
    ] as BetaFaqItem[],
  },
  footer: {
    title: "NYMBO by Aformix",
    tagline: "Your household, in sync.",
    privacyLink: {
      text: "Privacy Policy",
      href: "/nymbo/privacy-policy",
    },
    termsLink: {
      text: "Terms of Service",
      href: "/nymbo/terms",
    },
    refundLink: {
      text: "Refund Policy",
      href: "/nymbo/refund-policy",
    },
    aformixLink: {
      text: "Aformix",
      href: "/",
    },
    copyright: "© 2026 Aformix.",
  },
} as const;
