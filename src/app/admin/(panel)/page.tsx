import { connection } from "next/server";

// Admin pages always render fresh from the database, so they block prerendering.
export const instant = false;

import { ActionForm } from "@/app/admin/ActionForm";
import { saveProfile } from "@/app/admin/actions";
import { Field, Section } from "@/app/admin/fields";
import { readContent } from "@/lib/contentStore";
import { listAssets } from "@/lib/assetStore";
import { PortraitField } from "./PortraitField";
import { PortfolioPdfField } from "./PortfolioPdfField";

const IMAGE_RE = /\.(png|jpe?g|gif|webp|svg)$/i;
const PDF_RE = /\.pdf$/i;

export default async function ProfilePage() {
  await connection();
  const [{ brand: b }, assets] = await Promise.all([readContent(), listAssets()]);
  const availableImages = assets
    .filter((a) => IMAGE_RE.test(a.name))
    .map((a) => ({ name: a.name, url: a.url }));
  const availablePdfs = assets
    .filter((a) => PDF_RE.test(a.name))
    .map((a) => ({ name: a.name, url: a.url }));

  return (
    <main className="admin-main">
      <div className="admin-page-header">
        <h1>Profile</h1>
        <p className="admin-note">
          Changes save to Postgres and publish immediately to the live portfolio.
        </p>
      </div>

      <ActionForm action={saveProfile} submitLabel="Save profile" stickyFooter>
        <Section title="Identity">
          <div className="admin-grid-2">
            <Field label="Name" name="name" defaultValue={b.name} />
            <Field label="Short name" name="shortName" defaultValue={b.shortName} />
            <Field label="Monogram" name="monogram" defaultValue={b.monogram} />
            <Field
              label="Pronunciation"
              name="pronunciation"
              defaultValue={b.pronunciation}
              hint="Optional"
            />
            <Field label="Role" name="role" defaultValue={b.role} />
            <Field label="Subtitle" name="subtitle" defaultValue={b.subtitle} hint="Optional" />
          </div>
        </Section>

        <Section
          title="Portrait"
          description="Image shown on the About book cover spread. Leave empty to use the built-in artwork."
        >
          <PortraitField initialUrl={b.portraitUrl ?? ""} availableImages={availableImages} />
        </Section>

        <Section
          title="Portfolio PDF"
          description="Uploaded PDF offered as a Download portfolio button in the contact modal."
        >
          <PortfolioPdfField initialUrl={b.portfolioUrl ?? ""} availablePdfs={availablePdfs} />
        </Section>

        <Section title="Hero">
          <div className="admin-grid-2">
            <Field
              label="Headline line 1"
              name="heroHeadlineLine1"
              defaultValue={b.heroHeadlineLine1}
            />
            <Field
              label="Headline line 2"
              name="heroHeadlineLine2"
              defaultValue={b.heroHeadlineLine2}
            />
          </div>
          <Field label="Short bio" name="shortBio" defaultValue={b.shortBio} textarea rows={3} />
        </Section>

        <Section title="Bio">
          <Field
            label="Bio paragraphs"
            name="bioParagraphs"
            defaultValue={b.bioParagraphs.join("\n\n")}
            textarea
            rows={10}
            hint="Separate paragraphs with a blank line."
          />
        </Section>

        <Section title="Availability & contact">
          <div className="admin-grid-2">
            <Field
              label="Availability title"
              name="availabilityTitle"
              defaultValue={b.availabilityTitle}
            />
            <Field
              label="Availability subtitle"
              name="availabilitySubtitle"
              defaultValue={b.availabilitySubtitle}
              hint="Optional"
            />
            <Field
              label="Contact card status"
              name="contactStatusMessage"
              defaultValue={b.contactStatusMessage ?? ""}
              placeholder="Available round the clock"
              hint="Optional. Replaces the live Open/Closed status in the contact card. Leave empty to use studio hours."
            />
            <Field label="Rate line 1" name="rateLine1" defaultValue={b.rateLine1} hint="Optional" />
            <Field label="Rate line 2" name="rateLine2" defaultValue={b.rateLine2} hint="Optional" />
          </div>
          <Field
            label="Engagement terms"
            name="engagementTerms"
            defaultValue={b.engagementTerms}
            hint="Optional (shown below bio links)"
          />
          <div className="admin-grid-2">
            <Field
              label="WhatsApp number"
              name="whatsappNumber"
              defaultValue={b.whatsappNumber ?? ""}
              placeholder="2348012345678"
              hint="Include country code, e.g. +234 801 234 5678. Powers Chat on WhatsApp."
            />
            <Field label="Email" name="email" type="email" defaultValue={b.email} />
            <Field label="Social label" name="socialLabel" defaultValue={b.socialLabel} />
            <Field label="Social URL" name="socialUrl" defaultValue={b.socialUrl} />
          </div>
        </Section>

        <Section title="Location & hours">
          <div className="admin-grid-2">
            <Field label="City" name="city" defaultValue={b.city} />
            <Field label="Location" name="location" defaultValue={b.location} />
            <Field
              label="Timezone (IANA)"
              name="timezone"
              defaultValue={b.timezone}
              hint="e.g. Africa/Lagos, Europe/Helsinki"
            />
            <Field label="Timezone label" name="timezoneLabel" defaultValue={b.timezoneLabel} />
            <Field
              label="Opening hour (0–23)"
              name="openHour"
              type="number"
              defaultValue={b.studioHours.openHour}
            />
            <Field
              label="Closing hour (0–24)"
              name="closeHour"
              type="number"
              defaultValue={b.studioHours.closeHour}
            />
          </div>
        </Section>
      </ActionForm>
    </main>
  );
}
