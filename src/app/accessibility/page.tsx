import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description:
    "Unsigned Pathway's approach to accessible website content and interactions.",
  alternates: { canonical: "/accessibility" },
};

export default function AccessibilityPage() {
  return (
    <LegalPage
      eyebrow="Accessibility"
      title="A website designed to be used."
      intro="Unsigned Pathway aims to make this website accessible to as many people as possible, including people using keyboards, screen readers, zoom, voice input or reduced-motion settings."
      sections={[
        ["Our target", "The site is designed against WCAG 2.2 Level AA principles, with semantic page structure, visible keyboard focus, sufficient colour contrast, accessible form labels and reduced-motion support."],
        ["Using the site", "You should be able to navigate with a keyboard, zoom text and content, understand pages from their headings, complete forms with clear labels and error states, and pause unnecessary motion through your operating-system preference."],
        ["Known limitations", "CMS editors must provide meaningful alternative text when replacing imagery and keep headings in a logical order. Generated or uploaded documents may require separate accessibility review."],
        ["Feedback", "If you cannot access information or complete an action, email hello@unsignedpathway.com. Include the page, the problem and any assistive technology you were using if you are comfortable doing so."],
        ["Review", "This statement should be reviewed after deployment testing and whenever significant new functionality or third-party content is introduced."],
      ]}
    />
  );
}
