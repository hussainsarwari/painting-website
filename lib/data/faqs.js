export const faqs = [
  {
    id: "1",
    question: "How much does it cost to paint a house in Toronto?",
    answer:
      "Cost depends on the trade, access, and condition of the space. A small repair is priced differently from a full interior paint. We provide a free, detailed estimate — the number on the quote is the number you pay.",
    category: "Quotes",
    sort_order: 1,
    is_published: true,
  },
  {
    id: "2",
    question: "Are you licensed and insured in Ontario?",
    answer:
      "Yes. Aria is licensed and insured in Ontario. Certificates of insurance are available on request for property managers, condo boards, and landlords.",
    category: "Company",
    sort_order: 2,
    is_published: true,
  },
  {
    id: "3",
    question: "Do you paint condos in Toronto?",
    answer:
      "Yes. We paint individual suites and coordinate elevator bookings, floor protection, and building rules. Share your building requirements when you request an estimate.",
    category: "Services",
    sort_order: 3,
    is_published: true,
  },
  {
    id: "4",
    question: "Do you paint brick?",
    answer:
      "Yes. Brick painting and staining is a common exterior request. We prep and prime for masonry and use products formulated for Ontario’s freeze-thaw climate.",
    category: "Services",
    sort_order: 4,
    is_published: true,
  },
  {
    id: "5",
    question: "How long does a typical project take?",
    answer:
      "A single room may take a day. A full suite or house often spans several days. Timeline depends on prep, colour changes, and drying. We confirm a schedule before work starts and do not trade quality for speed.",
    category: "Process",
    sort_order: 5,
    is_published: true,
  },
  {
    id: "6",
    question: "Do I need to move furniture?",
    answer:
      "Please clear smaller personal items. Larger furniture can often stay in place and be covered. We outline expectations before the start date.",
    category: "Process",
    sort_order: 6,
    is_published: true,
  },
  {
    id: "7",
    question: "Which areas do you serve?",
    answer:
      "Toronto neighbourhoods across the core, Midtown, East and West Ends, North York, Scarborough, and Etobicoke, plus select GTA cities including Mississauga and Oakville. Send your address and we will confirm.",
    category: "Service Areas",
    sort_order: 7,
    is_published: true,
  },
  {
    id: "8",
    question: "Can you work evenings for commercial spaces?",
    answer:
      "Often yes. Commercial projects are frequently phased after hours or on weekends. Share operating hours when you request an estimate.",
    category: "Commercial",
    sort_order: 8,
    is_published: true,
  },
];

export function getPublishedFaqs() {
  return faqs
    .filter((faq) => faq.is_published)
    .sort((a, b) => a.sort_order - b.sort_order);
}

export function getFaqsByIds(ids = []) {
  const published = getPublishedFaqs();
  return ids
    .map((id) => published.find((faq) => faq.id === id))
    .filter(Boolean);
}
