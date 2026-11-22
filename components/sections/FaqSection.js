"use client";

import Link from "next/link";
import { Collapse } from "antd";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { getPublishedFaqs } from "@/lib/data/faqs";

export default function FaqSection({
  limit,
  faqs: incoming,
  content,
  kicker = "FAQ",
  title = "Common questions",
  showAllLink = true,
}) {
  const source = incoming || getPublishedFaqs();
  const faqs = limit ? source.slice(0, limit) : source;
  const items = faqs.map((faq) => ({
    key: faq.id,
    label: faq.question,
    children: <p className="leading-relaxed text-navy/75">{faq.answer}</p>,
  }));

  if (!items.length) return null;

  const headingKicker = content?.kicker || kicker;
  const headingTitle = content?.title || title;

  return (
    <Section>
      <Container className="max-w-4xl">
        <SectionHeading
          kicker={headingKicker}
          title={headingTitle}
          description={content?.description}
        />
        <div className="mt-8">
          <Collapse accordion ghost items={items} />
        </div>
        {showAllLink && limit ? (
          <p className="mt-8 text-sm">
            <Link href="/faq" className="text-navy underline underline-offset-4">
              See all questions →
            </Link>
          </p>
        ) : null}
      </Container>
    </Section>
  );
}
