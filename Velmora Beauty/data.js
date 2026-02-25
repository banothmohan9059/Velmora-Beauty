/**
 * Mock Product Data for Velmora Beauty
 * Integrates with localStorage to allow the Admin Panel to add new products.
 */
const defaultProducts = [
    {
        id: '1',
        slug: 'lumina-rose-serum',
        title: 'Lumina Rose Gold Face Serum',
        shortDescription: 'A luminous, lightweight serum infused with actual rose gold flakes.',
        description: 'Transform your daily skincare routine with this intensely hydrating serum that delivers a lit-from-within glow. The Lumina Rose Gold Face Serum helps restore elasticity, diminish fine lines, and perfectly preps your skin for flawless makeup application.',
        category: 'Skincare',
        price: '$85.00',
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
        price: '$220.00',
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
        price: '$45.00',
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
        price: '$110.00',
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
        category: 'Makeup Tools',
        price: '$32.00',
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
        price: '$28.00',
        imageUrl: 'gua_sha.png',
        benefits: ['Promotes lymphatic drainage', 'Reduces puffiness', 'Relieves facial muscle tension'],
        whoIsItFor: 'Beauty enthusiasts looking to incorporate holistic practices into their routine.',
        pros: ['100% genuine rose quartz', 'Cooling sensation', 'Easy to use'],
        affiliateLink: 'https://amazon.com',
        featured: true,
        trending: false
    }
];

// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyANK5aiWhbz24TZb6bLSOJnYbrgTog4DdI",
    authDomain: "velmora-beauty.firebaseapp.com",
    projectId: "velmora-beauty",
    storageBucket: "velmora-beauty.firebasestorage.app",
    messagingSenderId: "624372159508",
    appId: "1:624372159508:web:ac3e1bddf02548bee78301",
    measurementId: "G-0R8V40XV96"
};

// Initialize Firebase using Compat SDK
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Provide to global window object
window.velmoraData = {
    products: [],
    messages: [],
    getFeatured: () => window.velmoraData.products.filter(p => p.featured),
    getTrending: () => window.velmoraData.products.filter(p => p.trending),
    getByCategory: (cat) => window.velmoraData.products.filter(p => p.category.toLowerCase().replace(/\s+/g, '-') === cat.toLowerCase()),
    getBySlug: (slug) => window.velmoraData.products.find(p => p.slug === slug),

    // Firestore async helpers
    addProduct: async (product) => {
        window.velmoraData.products.push(product);
        await db.collection('products').doc(product.id).set(product);
    },
    updateProduct: async (id, updatedProduct) => {
        const index = window.velmoraData.products.findIndex(p => p.id === id);
        if (index !== -1) {
            window.velmoraData.products[index] = updatedProduct;
        }
        await db.collection('products').doc(id).set(updatedProduct, { merge: true });
    },
    removeProduct: async (id) => {
        window.velmoraData.products = window.velmoraData.products.filter(p => p.id !== id);
        await db.collection('products').doc(id).delete();
    },
    addMessage: async (msg) => {
        const fullMsg = {
            id: Date.now().toString(),
            date: new Date().toISOString(),
            replied: false,
            ...msg
        };
        window.velmoraData.messages.push(fullMsg);
        await db.collection('messages').doc(fullMsg.id).set(fullMsg);
    },
    removeMessage: async (id) => {
        window.velmoraData.messages = window.velmoraData.messages.filter(m => m.id !== id);
        await db.collection('messages').doc(id).delete();
    },
    markMessageAsReplied: async (id) => {
        const msg = window.velmoraData.messages.find(m => m.id === id);
        if (msg) {
            msg.replied = true;
            await db.collection('messages').doc(id).update({ replied: true });
        }
    },

    ready: async () => {
        try {
            // Fetch products
            const productSnapshot = await db.collection('products').get();
            if (productSnapshot.empty) {
                console.log('No products found in Firestore. Seeding default products...');
                const batch = db.batch();
                defaultProducts.forEach(p => {
                    const docRef = db.collection('products').doc(p.id);
                    batch.set(docRef, p);
                });
                await batch.commit();
                window.velmoraData.products = [...defaultProducts];
            } else {
                window.velmoraData.products = productSnapshot.docs.map(doc => doc.data());
            }

            // Fetch messages
            const messageSnapshot = await db.collection('messages').get();
            if (!messageSnapshot.empty) {
                window.velmoraData.messages = messageSnapshot.docs.map(doc => doc.data());
            }
        } catch (error) {
            console.error('Error fetching from Firestore:', error);
            window.velmoraData.products = [...defaultProducts]; // Fallback if network blocked
        }
    }
};
