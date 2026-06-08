import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "How Unsigned Pathway collects, uses and retains personal data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy notice"
      title="How we use your information."
      intro="This draft notice explains how Unsigned Pathway C.I.C. handles information submitted through this website. It should be reviewed and approved by the organisation before production launch."
      sections={[
        ["Who we are", "Unsigned Pathway C.I.C. is a Community Interest Company. Privacy questions and rights requests can be sent to hello@unsignedpathway.com."],
        ["Information we collect", "We collect the information you choose to provide through artist applications, ACCESS enquiries, partnership enquiries, contact messages and newsletter signup. Artist applications can include contact details, age bracket, location, creative information, goals and links to public media."],
        ["Why we use it", "We use application and enquiry data to assess fit, respond, plan delivery, manage opportunities and maintain relevant records. Newsletter addresses are used only when separate marketing consent has been given."],
        ["Our lawful basis", "We generally process applications and enquiries because it is necessary to respond to your request and pursue the legitimate interests of operating our programmes. Email marketing is based on consent, which can be withdrawn at any time."],
        ["Who processes it", "Website forms and submissions are processed using Netlify. Website content and editor accounts may be processed through TinaCMS and GitHub. These providers act under their own security and data-processing terms."],
        ["Retention", "Artist applications and programme, partnership or contact enquiries are retained for up to 12 months, unless an active relationship, legal requirement or safeguarding reason requires a different period. Newsletter records are retained until you unsubscribe or request removal."],
        ["Your rights", "Depending on the circumstances, you may ask for access, correction, deletion, restriction, objection or transfer of your personal data. You may also complain to the UK Information Commissioner’s Office."],
        ["Children and safeguarding", "The direct artist application is for people aged 16 and over. ACCESS enquiries are made by schools or organisations rather than directly by children. Programme-specific safeguarding and consent arrangements are agreed before delivery."],
        ["Marketing", "Newsletter signup is optional and separate from other forms. You can unsubscribe from any marketing email or contact us to request removal."],
        ["Security and external links", "We use reasonable technical and organisational measures to protect submissions. Links to external music and social platforms are governed by those services’ privacy practices."],
      ]}
    />
  );
}
