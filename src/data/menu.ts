import type { MenuCategory, MenuItem } from "@/types";

export const MENU_CATEGORIES: readonly MenuCategory[] = [
    "Coffee",
    "Non-Coffee",
    "Heavy Meals",
    "Snacks",
] as const;

export const MENU_ITEMS: readonly MenuItem[] = [
    // Coffee (3 items)
    {
        id: "coffee-atap-aren",
        name: "Kopi Susu Atap Aren",
        category: "Coffee",
        price: 28000,
        description:
            "Espresso double shot house blend dengan gula aren Kalimantan dan susu segar creamy yang seimbang.",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
        badge: "Signature",
        notes: ["Caramelized Palm Sugar", "Nutty Espresso", "Silky Milk"],
        isSignature: true,
    },
    {
        id: "coffee-manual-v60",
        name: "Samarinda Morning V60",
        category: "Coffee",
        price: 32000,
        description:
            "Seduhan manual pour-over biji single origin pilihan dengan karakter floral, citrus cerah, dan aftertaste bersih.",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
        notes: ["Bergamot", "Jasmine", "Clean Finish"],
    },
    {
        id: "coffee-cold-brew-tonic",
        name: "Yuzu Cold Brew Tonic",
        category: "Coffee",
        price: 34000,
        description:
            "Cold brew 16 jam dipadukan dengan sparkling tonic dan sirup yuzu segar untuk siang Samarinda yang terik.",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80",
        badge: "Refreshing",
        notes: ["Bright Citrus", "Crisp Carbonation", "Dark Cocoa"],
    },

    // Non-Coffee (3 items)
    {
        id: "noncoffee-uji-matcha",
        name: "Uji Matcha Oat Latte",
        category: "Non-Coffee",
        price: 35000,
        description:
            "Ceremonial grade matcha asal Uji yang dikocok halus bersama susu oat dingin tanpa pemanis berlebih.",
        image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=80",
        badge: "Best Seller",
        notes: ["Umami", "Creamy Oat", "Earthiness"],
        isSignature: true,
    },
    {
        id: "noncoffee-dark-choco",
        name: "Velvet Dark Chocolate",
        category: "Non-Coffee",
        price: 30000,
        description:
            "Cokelat hitam 70% yang dilelehkan perlahan dengan susu hangat atau dingin serta sentuhan sea salt.",
        image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=800&q=80",
        notes: ["70% Cacao", "Sea Salt", "Velvety"],
    },
    {
        id: "noncoffee-hibiscus-tea",
        name: "Senja Hibiscus Berry Tea",
        category: "Non-Coffee",
        price: 27000,
        description:
            "Infusi bunga rosella dan buah beri merah dengan sentuhan mint segar, cocok dinikmati saat sore menjelang malam.",
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80",
        notes: ["Tart Berry", "Floral", "Minty"],
    },

    // Heavy Meals (3 items)
    {
        id: "meal-nasi-ayam-atap",
        name: "Nasi Ayam Sambal Atap",
        category: "Heavy Meals",
        price: 42000,
        description:
            "Ayam panggang bumbu rempah khas dengan nasi daun jeruk, lalapan segar, dan sambal matah racikan dapur.",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
        badge: "Chef Pick",
        notes: ["Nasi Daun Jeruk", "Sambal Matah", "Smoky Chicken"],
        isSignature: true,
    },
    {
        id: "meal-beef-gyudon",
        name: "Truffle Beef Bowl",
        category: "Heavy Meals",
        price: 48000,
        description:
            "Irisan daging sapi panggang saus tare manis gurih di atas nasi hangat dengan telur onsen dan aroma truffle.",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
        notes: ["US Shortplate", "Onsen Egg", "Truffle Oil"],
    },
    {
        id: "meal-aglio-olio",
        name: "Smoked Duck Aglio Olio",
        category: "Heavy Meals",
        price: 45000,
        description:
            "Spaghetti al dente ditumis dengan bawang putih panggang, cabai kering, minyak zaitun, dan bebek asap.",
        image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80",
        notes: ["Al Dente", "Smoked Duck", "Garlic Herb"],
    },

    // Snacks (3 items)
    {
        id: "snack-butter-croissant",
        name: "Artisan Butter Croissant",
        category: "Snacks",
        price: 25000,
        description:
            "Pastry berlapis renyah dengan mentega Prancis yang dipanggang segar setiap pagi, lembut di bagian dalam.",
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
        badge: "Freshly Baked",
        notes: ["French Butter", "Flaky Layers", "Warm Serve"],
    },
    {
        id: "snack-truffle-fries",
        name: "Parmesan Truffle Fries",
        category: "Snacks",
        price: 29000,
        description:
            "Kentang goreng renyah bertabur keju parmesan parut, peterseli, dan saus garlic aioli buatan sendiri.",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80",
        notes: ["Crispy Cut", "Aged Parmesan", "Garlic Aioli"],
    },
    {
        id: "snack-burnt-cheesecake",
        name: "Basque Burnt Cheesecake",
        category: "Snacks",
        price: 36000,
        description:
            "Kue keju panggang karamel di bagian luar dengan tekstur lumer lembut di tengah, teman setia espresso.",
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80",
        badge: "Favorite",
        notes: ["Creamy Center", "Caramelized Crust", "Rich Cheese"],
    },
] as const;
