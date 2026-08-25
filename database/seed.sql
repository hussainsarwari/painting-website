-- Optional seed data for Hassan Painting Co.
-- Apply after schema.sql when using a live PostgreSQL database.

INSERT INTO services (name, slug, description, image_url, is_active, sort_order) VALUES
('Residential Painting', 'residential-painting', 'Interior and exterior painting for houses, condos, and townhomes.', 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80', TRUE, 1),
('Commercial Painting', 'commercial-painting', 'Offices, retail, and light commercial spaces painted with minimal disruption.', 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80', TRUE, 2),
('Interior Painting', 'interior-painting', 'Walls, ceilings, trim, and doors finished with precision.', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80', TRUE, 3),
('Exterior Painting', 'exterior-painting', 'Weather-ready exterior finishes prepared for Toronto seasons.', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80', TRUE, 4),
('Cabinet Painting', 'cabinet-painting', 'Kitchen and bath cabinetry refinished with durable coatings.', 'https://images.unsplash.com/photo-1556912173-46c336c7fd55?auto=format&fit=crop&w=1600&q=80', TRUE, 5),
('Surface Preparation', 'surface-preparation', 'Patching, sanding, priming, and repair work under the finish.', 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1600&q=80', TRUE, 6)
ON CONFLICT (slug) DO NOTHING;
