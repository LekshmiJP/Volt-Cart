const products = [
    {
        id: 1,
        name: "iPhone 15 Pro Max",
        category: "Mobiles",
        brand: "Apple",
        price: 4999,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1709528922644-0a62ebbe93ba?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fGklMjBwaG9uZSUyMDE1JTIwcHJvJTIwbWF4fGVufDB8fDB8fHww",
        description: "Experience the ultimate iPhone with a titanium design, A17 Pro chip, and a pro-level camera system.",
        featured: true,
        specs: {
            display: "6.7-inch Super Retina XDR",
            processor: "A17 Pro Chip",
            camera: "48MP Main | 12MP Ultra Wide | 12MP Telephoto",
            storage: "256GB"
        }
    },
    {
        id: 2,
        name: "Samsung Galaxy S24 Ultra",
        category: "Mobiles",
        brand: "Samsung",
        price: 4599,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1678911820864-e2c567c655d7?auto=format&fit=crop&q=80&w=800",
        description: "The most powerful Galaxy yet, featuring a stunning 200MP camera and the integrated S Pen.",
        featured: true,
        specs: {
            display: "6.8-inch Dynamic AMOLED 2X",
            processor: "Snapdragon 8 Gen 3",
            camera: "200MP Main | 12MP Ultra Wide | 50MP Telephoto",
            storage: "512GB"
        }
    },
    {
        id: 3,
        name: "MacBook Pro 14 M3 Max",
        category: "Laptops",
        brand: "Apple",
        price: 12999,
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=600",
        description: "Take performance to the extreme with the M3 Max chip, designed for pros who demand the most.",
        featured: true,
        specs: {
            display: "14.2-inch Liquid Retina XDR",
            processor: "Apple M3 Max",
            memory: "36GB Unified",
            storage: "1TB SSD"
        }
    },
    {
        id: 4,
        name: "Sony WH-1000XM5",
        category: "Accessories",
        brand: "Sony",
        price: 1399,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=600",
        description: "Leading noise-canceling headphones with exceptional sound quality and 30-hour battery life.",
        featured: false,
        specs: {
            "Battery Life": "Up to 30 Hours",
            "Drivers": "30mm Dynamic",
            "Weight": "250g"
        }
    },
    {
        id: 5,
        name: "LG C3 65-inch OLED TV",
        category: "TVs",
        brand: "LG",
        price: 7499,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=600",
        description: "Infinite contrast, pixel-level dimming, and the latest Alpha 9 AI Processor Gen6.",
        featured: true,
        specs: {
            "Panel": "OLED",
            "Refresh Rate": "120Hz",
            "Dimensions": "65-inch"
        }
    },
    {
        id: 6,
        name: "Asus ROG Zephyrus G14",
        category: "Laptops",
        brand: "Asus",
        price: 6999,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?auto=format&fit=crop&q=80&w=600",
        description: "Compact gaming beast with AMD Ryzen 9 and NVIDIA RTX 40 series power.",
        featured: false,
        specs: {
            display: "14-inch ROG Nebula Display",
            processor: "AMD Ryzen 9 8945HS",
            gpu: "NVIDIA RTX 4070"
        }
    },
    {
        id: 7,
        name: "Oppo Reno 11 Pro 5G",
        category: "Mobiles",
        brand: "Oppo",
        price: 1899,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1592890288564-76628a30a657?auto=format&fit=crop&q=80&w=800",
        description: "The Portrait Expert with a pro-grade 50MP camera and stunning 3D curved display.",
        featured: false,
        specs: {
            display: "6.7-inch OLED 120Hz",
            processor: "MediaTek Dimensity 8200",
            camera: "50MP Main | 32MP Telephoto | 8MP Ultra Wide",
            storage: "256GB"
        }
    },
    {
        id: 8,
        name: "Huawei P60 Pro",
        category: "Mobiles",
        brand: "Huawei",
        price: 3499,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600",
        description: "Unmatched photography with the XMAGE camera system and durable Kunlun Glass.",
        featured: false,
        specs: {
            display: "6.67-inch LTPO OLED",
            processor: "Snapdragon 8+ Gen 1 4G",
            camera: "48MP Ultra Lighting Main | 48MP Telephoto",
            storage: "512GB"
        }
    },
    {
        id: 9,
        name: "Realme 12 Pro+ 5G",
        category: "Mobiles",
        brand: "Realme",
        price: 1599,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=600",
        description: "Luxury watch design meets periscope portrait camera for iconic shots.",
        featured: false,
        specs: {
            display: "6.7-inch Curved Vision Display",
            processor: "Snapdragon 7s Gen 2",
            camera: "64MP Periscope Portrait | 50MP Sony IMX890",
            storage: "256GB"
        }
    },
    {
        id: 10,
        name: "Lenovo Legion Phone Duel 2",
        category: "Mobiles",
        brand: "Lenovo",
        price: 2799,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&q=80&w=600",
        description: "The ultimate gaming phone with dual cooling fans and pop-up side-mounted camera.",
        featured: false,
        specs: {
            display: "6.92-inch AMOLED 144Hz",
            processor: "Snapdragon 888 5G",
            camera: "64MP Main | 16MP Ultra Wide",
            storage: "512GB"
        }
    },
    {
        id: 11,
        name: "Lenovo Yoga 7i Gen 8",
        category: "Laptops",
        brand: "Lenovo",
        price: 3999,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=600",
        description: "Versatile 2-in-1 laptop with Intel Evo certification and a stunning 2.5K display.",
        featured: true,
        specs: {
            display: "14-inch 2.5K Touchscreen",
            processor: "Intel Core i7-1355U",
            memory: "16GB RAM",
            storage: "512GB SSD"
        }
    },
    {
        id: 12,
        name: "HP Spectre x360 14",
        category: "Laptops",
        brand: "HP",
        price: 5499,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=600",
        description: "Exquisite craftsmanship and powerful performance in a premium convertible form factor.",
        featured: true,
        specs: {
            display: "13.5-inch 3K2K OLED Touch",
            processor: "Intel Core i7-1355U",
            memory: "16GB LPDDR5",
            storage: "1TB SSD"
        }
    },
    {
        id: 13,
        name: "Asus Zenbook 14 OLED",
        category: "Laptops",
        brand: "Asus",
        price: 4299,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&q=80&w=600",
        description: "Elegance meets performance with a 120Hz OLED display and powerful Intel Core processors.",
        featured: false,
        specs: {
            display: "14-inch 2.8K 120Hz OLED",
            processor: "Intel Core Ultra 7",
            memory: "16GB LPDDR5X",
            storage: "1TB SSD"
        }
    },
    {
        id: 14,
        name: "Honor MagicBook X16",
        category: "Laptops",
        brand: "Honor",
        price: 2199,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=600",
        description: "Large screen productivity with an ultra-slim metal body and long-lasting battery.",
        featured: false,
        specs: {
            display: "16-inch FullView Display",
            processor: "Intel Core i5-12450H",
            memory: "8GB RAM",
            storage: "512GB SSD"
        }
    },
    {
        id: 15,
        name: "Sony BRAVIA XR A80L OLED",
        category: "TVs",
        brand: "Sony",
        price: 8999,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=600",
        description: "Exceptional contrast and lifelike sound with the Cognitive Processor XR and Acoustic Surface Audio.",
        featured: true,
        specs: {
            panel: "OLED",
            processor: "Cognitive Processor XR",
            audio: "Acoustic Surface Audio+",
            size: "65-inch"
        }
    },
    {
        id: 16,
        name: "Samsung Neo QLED 4K QN90C",
        category: "TVs",
        brand: "Samsung",
        price: 6599,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=800",
        description: "Ultra-fine contrast with Quantum Matrix Tech and Neo Quantum HDR+ for brilliant color.",
        featured: false,
        specs: {
            panel: "Neo QLED",
            refresh: "120Hz",
            hdr: "Neo Quantum HDR+",
            size: "65-inch"
        }
    },
    {
        id: 17,
        name: "TCL Mini LED 4K C845",
        category: "TVs",
        brand: "TCL",
        price: 3499,
        rating: 4.7,
        image: "https://static.vecteezy.com/system/resources/previews/073/529/015/non_2x/contemporary-flat-screen-smart-television-displaying-vibrant-abstract-wave-art-on-a-coral-backdrop-photo.jpeg",
        description: "Superior brightness and local dimming with Mini LED technology and 144Hz VRR.",
        featured: false,
        specs: {
            panel: "Mini LED",
            refresh: "144Hz VRR",
            brightness: "2000 Nits",
            size: "65-inch"
        }
    },
    {
        id: 18,
        name: "Hisense U8H Mini-LED ULED",
        category: "TVs",
        brand: "Hisense",
        price: 3299,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?auto=format&fit=crop&q=80&w=600",
        description: "Revolutionary contrast with Mini-LED and Quantum Dot Color for a true cinematic experience.",
        featured: false,
        specs: {
            panel: "Mini-LED ULED",
            dimming: "500+ Local Dimming Zones",
            size: "65-inch"
        }
    },
    {
        id: 19,
        name: "LG OLED Gallery Edition G3",
        category: "TVs",
        brand: "LG",
        price: 9999,
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&q=80&w=600",
        description: "The peak of OLED performance with Brightness Booster Max and One Wall Design.",
        featured: true,
        specs: {
            panel: "OLED evo",
            processor: "Alpha 11 AI Processor",
            design: "Zero Gap Wall Mount",
            size: "65-inch"
        }
    },
    {
        id: 20,
        name: "Belkin USB-C to USB-C Cable",
        category: "Accessories",
        brand: "Belkin",
        price: 99,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=600",
        description: "Durable braided cable supporting up to 100W Power Delivery and high-speed data transfer.",
        featured: false,
        specs: {
            length: "2 Meters",
            power: "100W PD",
            material: "Braided Nylon"
        }
    },
    {
        id: 21,
        name: "Anker MagGo Wireless Charger",
        category: "Accessories",
        brand: "Anker",
        price: 249,
        rating: 4.6,
        image: "https://static.vecteezy.com/system/resources/previews/037/371/256/non_2x/ai-generated-accessory-smartphone-on-wireless-charging-generative-ai-photo.jpg",
        description: "8-in-1 magnetic charging station with high-speed wireless charging for iPhone.",
        featured: false,
        specs: {
            type: "Magnetic Wireless",
            output: "15W Max",
            ports: "8-in-1 Design"
        }
    },
    {
        id: 22,
        name: "Samsung Galaxy Buds 2 Pro",
        category: "Accessories",
        brand: "Samsung",
        price: 549,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=600",
        description: "Studio-quality sound and intelligent active noise cancellation in a sleek design.",
        featured: false,
        specs: {
            audio: "24-bit Hi-Fi",
            battery: "Up to 18 Hours",
            water: "IPX7 Resistance"
        }
    },
    {
        id: 23,
        name: "Mi 50W Power Bank 20000mAh",
        category: "Accessories",
        brand: "Xiaomi",
        price: 199,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&q=80&w=800",
        description: "High-capacity power bank supporting 50W fast charging for laptops and smartphones.",
        featured: false,
        specs: {
            capacity: "20000mAh",
            output: "50W Max",
            ports: "USB-C + 2x USB-A"
        }
    },
    {
        id: 24,
        name: "WD My Passport 2TB HDD",
        category: "Accessories",
        brand: "Western Digital",
        price: 279,
        rating: 4.6,
        image: "https://static.vecteezy.com/system/resources/previews/010/717/986/large_2x/external-hard-disk-drive-with-cable-on-a-white-background-free-photo.jpg",
        description: "Reliable and portable storage for your digital life, featuring password protection.",
        featured: false,
        specs: {
            capacity: "2TB",
            interface: "USB 3.2 Gen 1",
            security: "256-bit AES Encryption"
        }
    }
];
