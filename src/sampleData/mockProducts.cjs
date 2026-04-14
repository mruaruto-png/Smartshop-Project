const mock = [
  {
    id: 1,
    title: "Samsung Galaxy A53 128GB",
    platform: "Daraz",
    price: 74999,
    originalPrice: 89999,
    rating: 4.2,
    thumbnail: "https://via.placeholder.com/1200x900.png?text=Samsung+A53",
    description: "Samsung Galaxy A53 5G with 128GB storage, 6.5-inch Super AMOLED display, 64MP quad camera",
    category: "Phones",
    priceHistory: [
      { date: "2025-09-01", price: 79999 },
      { date: "2025-09-05", price: 78999 },
      { date: "2025-09-10", price: 74999 }
    ],
    reviews: [
      { text: "Great phone for the price. Battery lasts long.", rating: 5 },
      { text: "Very satisfied. Camera is good.", rating: 4 },
      { text: "Excellent value.", rating: 5 }
    ]
  },
  {
    id: 2,
    title: "Apple iPhone 13 128GB",
    platform: "OLX",
    price: 159999,
    originalPrice: 199999,
    rating: 4.6,
    thumbnail: "https://via.placeholder.com/1200x900.png?text=iPhone+13",
    description: "Apple iPhone 13 with A15 Bionic chip, 6.1-inch Super Retina XDR display, Dual camera system",
    category: "Phones",
    priceHistory: [
      { date: "2025-08-20", price: 169999 },
      { date: "2025-08-30", price: 164999 },
      { date: "2025-09-10", price: 159999 }
    ],
    reviews: [
      { text: "Genuine seller, phone in good condition.", rating: 5 },
      { text: "Great camera and performance.", rating: 5 }
    ]
  },
  {
    id: 3,
    title: "Xiaomi Mi 11 Ultra 256GB",
    platform: "Daraz",
    price: 129999,
    originalPrice: 149999,
    rating: 4.4,
    thumbnail: "https://via.placeholder.com/1200x900.png?text=Xiaomi+Mi+11+Ultra",
    description: "Xiaomi Mi 11 Ultra with 6.81-inch AMOLED display, 50MP triple camera, 5000mAh battery",
    category: "Phones",
    priceHistory: [
      { date: "2025-09-01", price: 139999 },
      { date: "2025-09-08", price: 134999 },
      { date: "2025-09-15", price: 129999 }
    ],
    reviews: [
      { text: "Amazing camera quality!", rating: 5 },
      { text: "Battery life could be better", rating: 4 },
      { text: "Great value for money", rating: 4 }
    ]
  },
  {
    id: 4,
    title: "OnePlus 10 Pro 256GB",
    platform: "Daraz",
    price: 119999,
    originalPrice: 139999,
    rating: 4.5,
    thumbnail: "https://via.placeholder.com/1200x900.png?text=OnePlus+10+Pro",
    description: "OnePlus 10 Pro with Snapdragon 8 Gen 1, 6.7-inch Fluid AMOLED display, Hasselblad camera",
    category: "Phones",
    priceHistory: [
      { date: "2025-08-15", price: 129999 },
      { date: "2025-09-01", price: 124999 },
      { date: "2025-09-15", price: 119999 }
    ],
    reviews: [
      { text: "Fastest phone I've used", rating: 5 },
      { text: "Camera is great with Hasselblad tuning", rating: 4 },
      { text: "Charging speed is incredible", rating: 5 }
    ]
  },
  {
    id: 5,
    title: "Google Pixel 6 Pro",
    platform: "OLX",
    price: 109999,
    originalPrice: 129999,
    rating: 4.3,
    thumbnail: "https://via.placeholder.com/1200x900.png?text=Pixel+6+Pro",
    description: "Google Pixel 6 Pro with Google Tensor chip, 6.7-inch LTPO AMOLED display, 50MP camera",
    category: "Phones",
    priceHistory: [
      { date: "2025-08-10", price: 119999 },
      { date: "2025-08-25", price: 114999 },
      { date: "2025-09-10", price: 109999 }
    ],
    reviews: [
      { text: "Best camera on any phone", rating: 5 },
      { text: "Pure Android experience", rating: 5 },
      { text: "Battery could be better", rating: 4 }
    ]
  },
  {
    id: 6,
    title: "Dell XPS 15 Laptop",
    platform: "Daraz",
    price: 289999,
    originalPrice: 329999,
    rating: 4.7,
    thumbnail: "https://via.placeholder.com/1200x900.png?text=Dell+XPS+15",
    description: "Dell XPS 15 with Intel i7, 16GB RAM, 512GB SSD, NVIDIA GTX 1650 Ti",
    category: "Laptops",
    priceHistory: [
      { date: "2025-08-15", price: 309999 },
      { date: "2025-09-01", price: 299999 },
      { date: "2025-09-15", price: 289999 }
    ],
    reviews: [
      { text: "Perfect for programming and design work", rating: 5 },
      { text: "Build quality is excellent", rating: 5 },
      { text: "Bit expensive but worth it", rating: 4 }
    ]
  },
  {
    id: 7,
    title: "MacBook Pro 14 M2",
    platform: "OLX",
    price: 349999,
    originalPrice: 399999,
    rating: 4.9,
    thumbnail: "https://via.placeholder.com/1200x900.png?text=MacBook+Pro+14",
    description: "Apple MacBook Pro 14 with M2 Pro chip, 16GB RAM, 512GB SSD",
    category: "Laptops",
    priceHistory: [
      { date: "2025-08-01", price: 379999 },
      { date: "2025-08-20", price: 364999 },
      { date: "2025-09-10", price: 349999 }
    ],
    reviews: [
      { text: "Best laptop I've ever owned", rating: 5 },
      { text: "Battery lasts all day", rating: 5 },
      { text: "Worth every penny", rating: 5 }
    ]
  },
  {
    id: 8,
    title: "HP Spectre x360",
    platform: "Daraz",
    price: 229999,
    originalPrice: 259999,
    rating: 4.5,
    thumbnail: "https://via.placeholder.com/1200x900.png?text=HP+Spectre",
    description: "HP Spectre x360 2-in-1 laptop with Intel i7, 16GB RAM, 512GB SSD, OLED display",
    category: "Laptops",
    priceHistory: [
      { date: "2025-08-10", price: 249999 },
      { date: "2025-08-25", price: 239999 },
      { date: "2025-09-10", price: 229999 }
    ],
    reviews: [
      { text: "Beautiful design and display", rating: 5 },
      { text: "Great as laptop and tablet", rating: 4 },
      { text: "Battery life is good", rating: 4 }
    ]
  },
  {
    id: 9,
    title: "Lenovo ThinkPad X1 Carbon",
    platform: "OLX",
    price: 199999,
    originalPrice: 229999,
    rating: 4.6,
    thumbnail: "https://via.placeholder.com/1200x900.png?text=ThinkPad+X1",
    description: "Lenovo ThinkPad X1 Carbon Gen 10 with Intel i7, 16GB RAM, 512GB SSD",
    category: "Laptops",
    priceHistory: [
      { date: "2025-08-05", price: 219999 },
      { date: "2025-08-20", price: 209999 },
      { date: "2025-09-05", price: 199999 }
    ],
    reviews: [
      { text: "Best keyboard on any laptop", rating: 5 },
      { text: "Lightweight and durable", rating: 5 },
      { text: "Business class performance", rating: 5 }
    ]
  },
  {
    id: 10,
    title: "Sony WH-1000XM4 Headphones",
    platform: "Daraz",
    price: 34999,
    originalPrice: 44999,
    rating: 4.8,
    thumbnail: "https://via.placeholder.com/1200x900.png?text=Sony+Headphones",
    description: "Sony WH-1000XM4 wireless noise-canceling headphones with 30hr battery",
    category: "Audio",
    priceHistory: [
      { date: "2025-09-01", price: 39999 },
      { date: "2025-09-10", price: 37499 },
      { date: "2025-09-20", price: 34999 }
    ],
    reviews: [
      { text: "Best noise cancellation in the market", rating: 5 },
      { text: "Super comfortable for long use", rating: 5 },
      { text: "Sound quality is amazing", rating: 5 }
    ]
  },
  {
    id: 11,
    title: "Apple AirPods Pro 2",
    platform: "OLX",
    price: 44999,
    originalPrice: 54999,
    rating: 4.7,
    thumbnail: "https://via.placeholder.com/1200x900.png?text=AirPods+Pro",
    description: "Apple AirPods Pro 2 with active noise cancellation and MagSafe charging case",
    category: "Audio",
    priceHistory: [
      { date: "2025-08-15", price: 49999 },
      { date: "2025-09-01", price: 47499 },
      { date: "2025-09-15", price: 44999 }
    ],
    reviews: [
      { text: "Perfect integration with Apple devices", rating: 5 },
      { text: "Noise cancellation is impressive", rating: 5 },
      { text: "Sound quality is excellent", rating: 5 }
    ]
  },
  {
    id: 12,
    title: "Bose SoundLink Revolve+",
    platform: "OLX",
    price: 24999,
    originalPrice: 29999,
    rating: 4.6,
    thumbnail: "https://via.placeholder.com/1200x900.png?text=Bose+Speaker",
    description: "Bose SoundLink Revolve+ portable Bluetooth speaker with 360-degree sound",
    category: "Audio",
    priceHistory: [
      { date: "2025-09-01", price: 27999 },
      { date: "2025-09-10", price: 26499 },
      { date: "2025-09-20", price: 24999 }
    ],
    reviews: [
      { text: "Sound quality is incredible for size", rating: 5 },
      { text: "Battery lasts all day", rating: 4 },
      { text: "Build quality is excellent", rating: 5 }
    ]
  },
  {
    id: 13,
    title: "Apple Watch Series 7",
    platform: "OLX",
    price: 89999,
    originalPrice: 109999,
    rating: 4.6,
    thumbnail: "https://via.placeholder.com/1200x900.png?text=Apple+Watch",
    description: "Apple Watch Series 7 with always-on display, ECG app, and fitness tracking",
    category: "Wearables",
    priceHistory: [
      { date: "2025-08-15", price: 99999 },
      { date: "2025-09-01", price: 94999 },
      { date: "2025-09-15", price: 89999 }
    ],
    reviews: [
      { text: "Great fitness tracker", rating: 4 },
      { text: "Battery lasts 2 days", rating: 4 },
      { text: "Love the always-on display", rating: 5 }
    ]
  },
  {
    id: 14,
    title: "Samsung Galaxy Watch 5",
    platform: "Daraz",
    price: 54999,
    originalPrice: 64999,
    rating: 4.4,
    thumbnail: "https://via.placeholder.com/1200x900.png?text=Galaxy+Watch",
    description: "Samsung Galaxy Watch 5 with body temperature sensor and improved battery life",
    category: "Wearables",
    priceHistory: [
      { date: "2025-08-10", price: 59999 },
      { date: "2025-08-25", price: 57499 },
      { date: "2025-09-10", price: 54999 }
    ],
    reviews: [
      { text: "Great Android companion", rating: 4 },
      { text: "Accurate health tracking", rating: 5 },
      { text: "Battery improvement is noticeable", rating: 4 }
    ]
  },
  {
    id: 15,
    title: "Fitbit Charge 5",
    platform: "OLX",
    price: 19999,
    originalPrice: 24999,
    rating: 4.3,
    thumbnail: "https://via.placeholder.com/1200x900.png?text=Fitbit+Charge",
    description: "Fitbit Charge 5 fitness tracker with ECG app and daily readiness score",
    category: "Wearables",
    priceHistory: [
      { date: "2025-08-20", price: 22999 },
      { date: "2025-09-05", price: 21499 },
      { date: "2025-09-15", price: 19999 }
    ],
    reviews: [
      { text: "Excellent fitness tracking", rating: 5 },
      { text: "Battery lasts a week", rating: 5 },
      { text: "Sleep tracking is accurate", rating: 4 }
    ]
  },
  {
    id: 16,
    title: "Samsung 65\" 4K Smart TV",
    platform: "Daraz",
    price: 189999,
    originalPrice: 229999,
    rating: 4.5,
    thumbnail: "https://via.placeholder.com/1200x900.png?text=Samsung+TV",
    description: "Samsung 65-inch 4K UHD Smart TV with HDR and built-in streaming apps",
    category: "TVs",
    priceHistory: [
      { date: "2025-08-01", price: 209999 },
      { date: "2025-08-20", price: 199999 },
      { date: "2025-09-10", price: 189999 }
    ],
    reviews: [
      { text: "Picture quality is incredible", rating: 5 },
      { text: "Smart features work well", rating: 4 },
      { text: "Great value for size", rating: 4 }
    ]
  },
  {
    id: 17,
    title: "LG OLED 55\" C1",
    platform: "OLX",
    price: 219999,
    originalPrice: 259999,
    rating: 4.8,
    thumbnail: "https://via.placeholder.com/1200x900.png?text=LG+OLED",
    description: "LG OLED 55-inch C1 series with perfect blacks and Dolby Vision",
    category: "TVs",
    priceHistory: [
      { date: "2025-08-05", price: 239999 },
      { date: "2025-08-20", price: 229999 },
      { date: "2025-09-05", price: 219999 }
    ],
    reviews: [
      { text: "OLED blacks are amazing", rating: 5 },
      { text: "Great for movies and gaming", rating: 5 },
      { text: "WebOS is user-friendly", rating: 4 }
    ]
  },
  {
    id: 18,
    title: "Sony Bravia 55\" X90J",
    platform: "Daraz",
    price: 169999,
    originalPrice: 199999,
    rating: 4.6,
    thumbnail: "https://via.placeholder.com/1200x900.png?text=Sony+Bravia",
    description: "Sony Bravia 55-inch 4K TV with Cognitive Processor XR and Google TV",
    category: "TVs",
    priceHistory: [
      { date: "2025-08-10", price: 189999 },
      { date: "2025-08-25", price: 179999 },
      { date: "2025-09-10", price: 169999 }
    ],
    reviews: [
      { text: "Sony processing is the best", rating: 5 },
      { text: "Great upscaling of HD content", rating: 5 },
      { text: "Sound is impressive for built-in", rating: 4 }
    ]
  },
  {
    id: 19,
    title: "Nintendo Switch OLED",
    platform: "Daraz",
    price: 109999,
    originalPrice: 119999,
    rating: 4.7,
    thumbnail: "https://via.placeholder.com/1200x900.png?text=Nintendo+Switch",
    description: "Nintendo Switch OLED model with 7-inch OLED screen and enhanced audio",
    category: "Gaming",
    priceHistory: [
      { date: "2025-09-01", price: 114999 },
      { date: "2025-09-10", price: 112999 },
      { date: "2025-09-20", price: 109999 }
    ],
    reviews: [
      { text: "Screen is a huge upgrade", rating: 5 },
      { text: "Perfect for gaming on the go", rating: 5 },
      { text: "Great library of games", rating: 5 }
    ]
  },
  {
    id: 20,
    title: "PS5 Digital Edition",
    platform: "OLX",
    price: 169999,
    originalPrice: 179999,
    rating: 4.9,
    thumbnail: "https://via.placeholder.com/1200x900.png?text=PS5",
    description: "PlayStation 5 Digital Edition with ultra-fast SSD and immersive controller",
    category: "Gaming",
    priceHistory: [
      { date: "2025-08-01", price: 179999 },
      { date: "2025-08-15", price: 174999 },
      { date: "2025-09-01", price: 169999 }
    ],
    reviews: [
      { text: "Next-gen gaming at its best", rating: 5 },
      { text: "Controller is revolutionary", rating: 5 },
      { text: "Loading times are non-existent", rating: 5 }
    ]
  },
  {
    id: 21,
    title: "Xbox Series X",
    platform: "Daraz",
    price: 164999,
    originalPrice: 174999,
    rating: 4.8,
    thumbnail: "https://via.placeholder.com/1200x900.png?text=Xbox+Series+X",
    description: "Xbox Series X with 12 teraflops of power and Quick Resume feature",
    category: "Gaming",
    priceHistory: [
      { date: "2025-08-05", price: 174999 },
      { date: "2025-08-20", price: 169999 },
      { date: "2025-09-05", price: 164999 }
    ],
    reviews: [
      { text: "Game Pass is incredible value", rating: 5 },
      { text: "Powerful console", rating: 5 },
      { text: "Quick Resume is a game-changer", rating: 5 }
    ]
  },
  {
    id: 22,
    title: "Canon EOS R6 Camera",
    platform: "OLX",
    price: 349999,
    originalPrice: 389999,
    rating: 4.8,
    thumbnail: "https://via.placeholder.com/1200x900.png?text=Canon+R6",
    description: "Canon EOS R6 mirrorless camera with 20MP sensor and 4K video",
    category: "Cameras",
    priceHistory: [
      { date: "2025-08-01", price: 369999 },
      { date: "2025-08-20", price: 359999 },
      { date: "2025-09-10", price: 349999 }
    ],
    reviews: [
      { text: "Amazing autofocus system", rating: 5 },
      { text: "Great low-light performance", rating: 5 },
      { text: "Video quality is professional grade", rating: 5 }
    ]
  },
  {
    id: 23,
    title: "Sony A7 III",
    platform: "Daraz",
    price: 299999,
    originalPrice: 329999,
    rating: 4.7,
    thumbnail: "https://via.placeholder.com/1200x900.png?text=Sony+A7III",
    description: "Sony A7 III full-frame mirrorless camera with 24.2MP sensor and 4K video",
    category: "Cameras",
    priceHistory: [
      { date: "2025-08-10", price: 319999 },
      { date: "2025-08-25", price: 309999 },
      { date: "2025-09-10", price: 299999 }
    ],
    reviews: [
      { text: "Best all-around camera", rating: 5 },
      { text: "Battery life is excellent", rating: 5 },
      { text: "Great for both photo and video", rating: 5 }
    ]
  },
  {
    id: 24,
    title: "iPad Pro 12.9 M2",
    platform: "Daraz",
    price: 189999,
    originalPrice: 219999,
    rating: 4.9,
    thumbnail: "https://via.placeholder.com/1200x900.png?text=iPad+Pro",
    description: "iPad Pro 12.9-inch with M2 chip, Liquid Retina XDR display, 128GB",
    category: "Tablets",
    priceHistory: [
      { date: "2025-08-15", price: 209999 },
      { date: "2025-09-01", price: 199999 },
      { date: "2025-09-15", price: 189999 }
    ],
    reviews: [
      { text: "Perfect for artists and designers", rating: 5 },
      { text: "Screen is absolutely stunning", rating: 5 },
      { text: "M2 chip is overkill but amazing", rating: 5 }
    ]
  }
];

module.exports = mock;