-- ============================================================
-- Migration 003: Seed data
-- Run in: Supabase Dashboard → SQL Editor
-- ============================================================

insert into public.products (name, category, price, description, sizes, in_stock) values

-- BAGS
('Elegant Leather Tote', 'bags', 450.00,
 'Sophisticated leather tote perfect for work and casual outings. Spacious interior with gold-tone hardware.',
 null, true),

('Classic Crossbody Bag', 'bags', 320.00,
 'Versatile crossbody crafted from premium materials. Adjustable strap and secure zip closure.',
 null, true),

('Mini Bucket Bag', 'bags', 280.00,
 'Chic mini bucket bag with drawstring closure. Compact yet roomy for daily essentials.',
 null, false),

('Structured Satchel', 'bags', 380.00,
 'Timeless satchel with top handle and detachable shoulder strap. Fits a 13" laptop.',
 null, true),

-- DRESSES
('Silk Evening Gown', 'dresses', 680.00,
 'Stunning floor-length silk gown with a flattering silhouette. Ideal for galas and weddings.',
 array['S','M','L'], true),

('Floral Summer Dress', 'dresses', 250.00,
 'Light and breezy floral print dress. A-line cut, perfect for sunny days and garden parties.',
 array['XS','S','M','L'], true),

('Cocktail Midi Dress', 'dresses', 420.00,
 'Elegant midi dress with subtle shimmer. Fitted bodice with flared skirt for cocktail parties.',
 array['S','M','L','XL'], true),

('Linen Wrap Dress', 'dresses', 310.00,
 'Breathable linen wrap dress with adjustable tie waist. Effortlessly chic for brunch dates.',
 array['S','M','L'], true),

-- HYGIENE
('Luxury Hand Cream Set', 'hygiene', 120.00,
 'Trio of beautifully scented hand creams enriched with shea butter and vitamin E.',
 null, true),

('Body Mist Collection', 'hygiene', 95.00,
 'Set of three refreshing body mists in rose, lavender, and vanilla. Long-lasting fragrance.',
 null, true),

('Shea Butter Body Lotion', 'hygiene', 65.00,
 '100% natural shea butter body lotion. Deeply moisturizing, 250ml pump bottle.',
 null, true),

('Activated Charcoal Soap', 'hygiene', 35.00,
 'Deep-cleansing charcoal bar soap. Gentle enough for face and body, 100g bar.',
 null, true)
;
