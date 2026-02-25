export interface Product {
    id: string;
    slug: string;
    title: string;
    shortDescription: string;
    description: string;
    category: 'Skincare' | 'Tools' | 'Hair Care' | 'Makeup' | 'Viral Finds';
    imageUrl: string;
    benefits: string[];
    whoIsItFor: string;
    pros: string[];
    affiliateLink: string;
    featured: boolean;
    trending: boolean;
}

export const products: Product[] = [
    {
        id: '1',
        slug: 'lumina-rose-serum',
        title: 'Lumina Rose Gold Face Serum',
        shortDescription: 'A luminous, lightweight serum infused with actual rose gold flakes.',
        description: 'Transform your daily skincare routine with this intensely hydrating serum that delivers a lit-from-within glow. The Lumina Rose Gold Face Serum helps restore elasticity, diminish fine lines, and perfectly preps your skin for flawless makeup application.',
        category: 'Skincare',
        imageUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        benefits: ['Deeply hydrates', 'Improves skin elasticity', 'Leaves a radiant glow'],
        whoIsItFor: 'Perfect for all skin types looking for a boost in radiance and an even skin tone.',
        pros: ['Lightweight texture', 'No greasy residue', 'Visible results in 2 weeks'],
        affiliateLink: 'https://amazon.com',
        featured: true,
        trending: true
    },
    {
        id: '2',
        slug: 'sculpt-pro-microcurrent',
        title: 'Sculpt & Lift Microcurrent Pro',
        shortDescription: 'Professional-grade microcurrent device for facial toning and contouring.',
        description: 'Experience professional anti-aging results at home. The Sculpt & Lift Microcurrent Pro gently stimulates the larger surface areas of your face and neck to help improve facial contour, tone, and the appearance of fine lines and wrinkles.',
        category: 'Tools',
        imageUrl: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        benefits: ['Tones facial muscles', 'Reduces appearance of wrinkles', 'Improves circulation'],
        whoIsItFor: 'Anyone showing early signs of aging or looking for a non-invasive facelift effect.',
        pros: ['Pain-free', 'Quick 5-minute daily treatment', 'FDA-cleared'],
        affiliateLink: 'https://amazon.com',
        featured: true,
        trending: false
    },
    {
        id: '3',
        slug: 'silk-repair-hair-mask',
        title: 'Botanical Silk Repair Hair Mask',
        shortDescription: 'Intensive restorative treatment for damaged, dull, or dry hair.',
        description: 'Breathe life back into over-processed hair. Our Botanical Silk Repair Hair Mask uses plant-based keratin, argan oil, and crushed pearl to deeply nourish and repair each strand from the inside out.',
        category: 'Hair Care',
        imageUrl: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        benefits: ['Repairs split ends', 'Enhances shine', 'Strengthens hair shaft'],
        whoIsItFor: 'Ideal for color-treated, heat-damaged, or naturally dry hair.',
        pros: ['Sulfate-free', 'Intoxicating floral scent', 'Results after one use'],
        affiliateLink: 'https://amazon.com',
        featured: false,
        trending: true
    },
    {
        id: '4',
        slug: 'midnight-recovery-oil',
        title: 'Midnight Recovery Elixir Oil',
        shortDescription: 'A nighttime facial oil that visibly restores the appearance of skin.',
        description: 'Wake up to younger-looking skin. This botanical and essential oil blend works overnight—when skin is most receptive to repairing itself—to visibly restore radiance for a smoother, healthier appearance by morning.',
        category: 'Skincare',
        imageUrl: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        benefits: ['Replenishes skin overnight', 'Boosts essential moisture', 'Calms the senses'],
        whoIsItFor: 'Those with uneven texture, dullness, or dry skin.',
        pros: ['99.8% naturally derived', 'Paraben-free', 'Recyclable packaging'],
        affiliateLink: 'https://amazon.com',
        featured: true,
        trending: true
    },
    {
        id: '5',
        slug: 'velvet-matte-lip',
        title: 'Velvet Matte Lip Soufflé',
        shortDescription: 'Weightless lip cream with a soft-matte finish and rich pigment.',
        description: 'A whipped, velvety lip cream that glides on effortlessly, providing intense color payoff without the drying effect typical of matte lipsticks. The formula hydrates your lips while maintaining a perfectly diffused finish.',
        category: 'Makeup',
        imageUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        benefits: ['Long-lasting wear', 'Non-drying formula', 'Soft-focus finish'],
        whoIsItFor: 'Makeup lovers looking for an elegant, comfortable matte lip.',
        pros: ['Vitamin E infused', 'Smudge-resistant', 'Cruelty-free'],
        affiliateLink: 'https://amazon.com',
        featured: false,
        trending: true
    },
    {
        id: '6',
        slug: 'crystal-gua-sha',
        title: 'Premium Rose Quartz Gua Sha',
        shortDescription: 'Traditional Chinese medicine tool for facial massage and lymphatic drainage.',
        description: 'Elevate your skincare ritual with our Premium Rose Quartz Gua Sha. Hand-carved from natural stone, this tool helps relieve tension, reduce puffiness, and promote a healthy, sculpted glow when used with your favorite facial oil.',
        category: 'Tools',
        imageUrl: 'https://images.unsplash.com/photo-1615397323675-9ab477484dd0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        benefits: ['Promotes lymphatic drainage', 'Reduces puffiness', 'Relieves facial muscle tension'],
        whoIsItFor: 'Beauty enthusiasts looking to incorporate holistic practices into their routine.',
        pros: ['100% genuine rose quartz', 'Cooling sensation', 'Easy to use'],
        affiliateLink: 'https://amazon.com',
        featured: true,
        trending: false
    }
];

export function getProductBySlug(slug: string): Product | undefined {
    return products.find(p => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
    return products.filter(p => p.featured);
}

export function getTrendingProducts(): Product[] {
    return products.filter(p => p.trending);
}

export function getProductsByCategory(category: string): Product[] {
    return products.filter(p => p.category.toLowerCase().replace(/\s+/g, '-') === category.toLowerCase());
}
