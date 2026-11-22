export const testimonials = [
  {
    id: "1",
    customer_name: "Amelia K.",
    review:
      "They protected every surface, kept the hallway clear, and the trim work looks sharp. Easy to coordinate with and the suite was left tidy.",
    rating: 5,
    project_type: "Condo Interior",
    location: "Toronto",
    is_featured: true,
    is_published: true,
  },
  {
    id: "2",
    customer_name: "Daniel R.",
    review:
      "Our exterior needed more prep than we expected. They explained the process clearly and the finish held through a wet fall.",
    rating: 5,
    project_type: "Residential Exterior",
    location: "Toronto",
    is_featured: true,
    is_published: true,
  },
  {
    id: "3",
    customer_name: "Sofia M.",
    review:
      "Cabinet painting transformed the kitchen without a renovation. Smooth finish, careful hardware work, and on the timeline we agreed.",
    rating: 5,
    project_type: "Cabinet Painting",
    location: "Toronto",
    is_featured: true,
    is_published: true,
  },
];

export function getFeaturedTestimonials() {
  return testimonials.filter((item) => item.is_featured && item.is_published);
}
