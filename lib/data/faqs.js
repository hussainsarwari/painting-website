export const faqs = [
  {
    id: "1",
    question: "How do I get a quote?",
    answer:
      "Share a few details through our quote form — property type, service needed, address, and timing. We review your request and follow up to confirm scope, often with a site visit when needed for an accurate estimate.",
    category: "Quotes",
    sort_order: 1,
    is_published: true,
  },
  {
    id: "2",
    question: "Do you paint condos in Toronto?",
    answer:
      "Yes. We regularly paint condo suites and coordinate elevator bookings, floor protection, and building rules. Mention your building requirements when you request a quote.",
    category: "Services",
    sort_order: 2,
    is_published: true,
  },
  {
    id: "3",
    question: "How long does a typical interior project take?",
    answer:
      "A single room may take a day or two depending on prep. A full suite or house often spans several days. Timeline depends on surface condition, colour changes, and drying between coats — we confirm a schedule before work starts.",
    category: "Process",
    sort_order: 3,
    is_published: true,
  },
  {
    id: "4",
    question: "Do I need to move furniture?",
    answer:
      "We ask that smaller personal items are cleared. Larger furniture can often stay in place and be carefully covered. We’ll outline expectations before the start date.",
    category: "Process",
    sort_order: 4,
    is_published: true,
  },
  {
    id: "5",
    question: "What kind of prep do you include?",
    answer:
      "Standard scopes include cleaning, light patching, sanding as needed, and priming problem areas. Heavier repair or extensive skim work is scoped separately so pricing stays transparent.",
    category: "Process",
    sort_order: 5,
    is_published: true,
  },
  {
    id: "6",
    question: "Can you work evenings or weekends for commercial spaces?",
    answer:
      "Often yes. Commercial projects are frequently phased after hours or on weekends to reduce disruption. Share your operating hours when you request a quote.",
    category: "Commercial",
    sort_order: 6,
    is_published: true,
  },
  {
    id: "7",
    question: "Which areas do you serve?",
    answer:
      "We serve Toronto and select GTA locations including Midtown, the East and West Ends, North York, Scarborough, and Etobicoke. If you’re nearby, send your address and we’ll confirm availability.",
    category: "Service Areas",
    sort_order: 7,
    is_published: true,
  },
  {
    id: "8",
    question: "Who supplies the paint?",
    answer:
      "We can supply professional-grade coatings suited to the surface and use, or work with a product you’ve already selected. We’ll advise on sheen and durability for each area.",
    category: "Materials",
    sort_order: 8,
    is_published: true,
  },
];

export function getPublishedFaqs() {
  return faqs
    .filter((faq) => faq.is_published)
    .sort((a, b) => a.sort_order - b.sort_order);
}
