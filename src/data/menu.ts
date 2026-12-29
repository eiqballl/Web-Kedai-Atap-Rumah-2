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
            "Espresso double shot, gula aren cair, dan susu segar dengan rasa manis karamel yang seimbang.",
        temperatureOptions: ["Panas", "Dingin"],
        allergens: ["Susu"],
        isExample: true,
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: "coffee-manual-v60",
        name: "Manual Brew V60",
        category: "Coffee",
        price: 32000,
        description:
            "Seduhan saring kertas dengan karakter rasa buah segar, keasaman ringan, dan akhir rasa bersih.",
        temperatureOptions: ["Panas", "Dingin"],
        allergens: [],
        isExample: true,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: "coffee-cold-brew-tonic",
        name: "Yuzu Cold Brew Tonic",
        category: "Coffee",
        price: 34000,
        description:
            "Kopi seduh dingin dipadukan dengan air tonik berkarbonasi dan sirup jeruk yuzu yang asam segar.",
        temperatureOptions: ["Dingin"],
        allergens: [],
        isExample: true,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80",
    },

    // Non-Coffee (3 items)
    {
        id: "noncoffee-uji-matcha",
        name: "Matcha Oat Latte",
        category: "Non-Coffee",
        price: 35000,
        description:
            "Bubuk teh hijau matcha yang dikocok dengan susu oat, menghasilkan rasa gurih umami dan sedikit manis.",
        temperatureOptions: ["Panas", "Dingin"],
        allergens: ["Oat"],
        isExample: true,
        image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: "noncoffee-dark-choco",
        name: "Cokelat Hitam Garam Laut",
        category: "Non-Coffee",
        price: 30000,
        description:
            "Cokelat hitam leleh dicampur susu dan sejumput garam laut untuk rasa pahit-manis yang pekat.",
        temperatureOptions: ["Panas", "Dingin"],
        allergens: ["Susu"],
        isExample: true,
        image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: "noncoffee-hibiscus-tea",
        name: "Teh Rosella Beri",
        category: "Non-Coffee",
        price: 27000,
        description:
            "Seduhan kelopak bunga rosella dengan sari buah beri merah dan daun mint, terasa asam segar.",
        temperatureOptions: ["Dingin"],
        allergens: [],
        isExample: true,
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80",
    },

    // Heavy Meals (3 items)
    {
        id: "meal-nasi-ayam-atap",
        name: "Nasi Ayam Sambal Matah",
        category: "Heavy Meals",
        price: 42000,
        description:
            "Nasi daun jeruk dengan ayam panggang berbumbu rempah, lalapan segar, dan sambal matah bawang merah.",
        allergens: ["Bawang"],
        isExample: true,
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: "meal-beef-gyudon",
        name: "Nasi Daging Sapi Saus Tare",
        category: "Heavy Meals",
        price: 48000,
        description:
            "Irisan tipis daging sapi tumis saus kecap manis gurih di atas nasi hangat dengan telur setengah matang.",
        allergens: ["Telur", "Kedelai"],
        isExample: true,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: "meal-aglio-olio",
        name: "Spaghetti Aglio Olio Bebek Asap",
        category: "Heavy Meals",
        price: 45000,
        description:
            "Pasta spaghetti ditumis dengan minyak zaitun, bawang putih, cabai kering, dan irisan daging bebek asap.",
        allergens: ["Gluten (Gandum)"],
        isExample: true,
        image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80",
    },

    // Snacks (3 items)
    {
        id: "snack-butter-croissant",
        name: "Butter Croissant",
        category: "Snacks",
        price: 25000,
        description:
            "Pastry panggang berlapis dengan mentega, bertekstur renyah di luar dan lembut di dalam.",
        allergens: ["Gluten (Gandum)", "Susu", "Telur"],
        isExample: true,
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: "snack-truffle-fries",
        name: "Kentang Goreng Parmesan",
        category: "Snacks",
        price: 29000,
        description:
            "Kentang goreng renyah dengan taburan keju parmesan parut, peterseli, dan saus bawang putih.",
        allergens: ["Susu", "Telur"],
        isExample: true,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: "snack-burnt-cheesecake",
        name: "Burnt Cheesecake",
        category: "Snacks",
        price: 36000,
        description:
            "Kue keju panggang dengan bagian atas terkaramelisasi dan tekstur lembut creamy di tengah.",
        allergens: ["Susu", "Telur"],
        isExample: true,
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80",
    },
] as const;
