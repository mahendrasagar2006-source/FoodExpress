const foodItems =[
    // ===== PIZZA (15 items) =====
    { id: 1, name: "Margherita Pizza", price: 249, category: "pizza", img: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=600&q=80" },
    { id: 2, name: "Spicy Pepperoni", price: 299, category: "pizza", img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80" },
    { id: 3, name: "BBQ Chicken Pizza", price: 329, category: "pizza", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80" },
    { id: 13, name: "Four Cheese Pizza", price: 289, category: "pizza", img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80" },
    { id: 14, name: "Classic Pizza Slice", price: 99, category: "pizza", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80" },
    { id: 15, name: "Veggie Supreme Pizza", price: 269, category: "pizza", img: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=600&q=80" },
    { id: 16, name: "Hawaiian Pizza", price: 259, category: "pizza", img: "https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?auto=format&fit=crop&w=600&q=80" },
    { id: 17, name: "Meat Lovers Pizza", price: 399, category: "pizza", img: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=600&q=80" },
    { id: 18, name: "White Garlic Pizza", price: 299, category: "pizza", img: "https://images.unsplash.com/photo-1600028068383-ea11a7a101f3?auto=format&fit=crop&w=600&q=80" },
    { id: 19, name: "Pesto Chicken Pizza", price: 339, category: "pizza", img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80" },
    { id: 20, name: "Mushroom Truffle Pizza", price: 379, category: "pizza", img: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=600&q=80" },
    { id: 21, name: "Fresh Mozzarella Pizza", price: 269, category: "pizza", img: "https://images.unsplash.com/photo-1579740561498-3be6c2395d5e?auto=format&fit=crop&w=600&q=80" },
    { id: 22, name: "Wood-Fired Pizza", price: 329, category: "pizza", img: "https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?auto=format&fit=crop&w=600&q=80" },
    { id: 23, name: "Thin Crust Capricciosa", price: 299, category: "pizza", img: "https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?auto=format&fit=crop&w=600&q=80" },
    { id: 24, name: "Buffalo Chicken Pizza", price: 339, category: "pizza", img: "https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?auto=format&fit=crop&w=600&q=80" },

    // ===== BURGER (15 items) =====
    { id: 4, name: "Cheeseburger Deluxe", price: 199, category: "burger", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80" },
    { id: 5, name: "Bacon Avocado Burger", price: 249, category: "burger", img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=600&q=80" },
    { id: 6, name: "Crispy Veggie Burger", price: 219, category: "burger", img: "https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?auto=format&fit=crop&w=600&q=80" },
    { id: 25, name: "Classic American Burger", price: 229, category: "burger", img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80" },
    { id: 26, name: "Double Stack Burger", price: 299, category: "burger", img: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=600&q=80" },
    { id: 27, name: "Gourmet Truffle Burger", price: 349, category: "burger", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80" },
    { id: 28, name: "Smash Burger", price: 239, category: "burger", img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=600&q=80" },
    { id: 29, name: "Premium Wagyu Burger", price: 449, category: "burger", img: "https://images.unsplash.com/photo-1608767221051-2b9d18f35a2f?auto=format&fit=crop&w=600&q=80" },
    { id: 30, name: "Loaded BBQ Burger", price: 279, category: "burger", img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=600&q=80" },
    { id: 31, name: "Burger & Fries Combo", price: 269, category: "burger", img: "https://images.unsplash.com/photo-1585325701165-351af55de738?auto=format&fit=crop&w=600&q=80" },
    { id: 32, name: "Turkey Burger", price: 239, category: "burger", img: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=600&q=80" },
    { id: 33, name: "Crispy Chicken Burger", price: 229, category: "burger", img: "https://images.unsplash.com/photo-1572448862527-b950a8bffe65?auto=format&fit=crop&w=600&q=80" },
    { id: 34, name: "Spicy Jalapeño Burger", price: 269, category: "burger", img: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=600&q=80" },
    { id: 35, name: "Blue Cheese Burger", price: 289, category: "burger", img: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=600&q=80" },
    { id: 36, name: "Mushroom Swiss Burger", price: 299, category: "burger", img: "https://images.unsplash.com/photo-1615297929060-379bdba6a9a8?auto=format&fit=crop&w=600&q=80" },

    // ===== PASTA (12 items) =====
    { id: 7, name: "Penne Arrabbiata", price: 269, category: "pasta", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaaiOnwdMPgQv9VkTpzKWHCPvaegf3GIv78PoHUrNGTg&s=10" },
    { id: 8, name: "Creamy Fettuccine", price: 319, category: "pasta", img: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=600&q=80" },
    { id: 9, name: "Basil Pesto Pasta", price: 289, category: "pasta", img: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=600&q=80" },
    { id: 37, name: "Spaghetti Carbonara", price: 339, category: "pasta", img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80" },
    { id: 38, name: "Classic Bolognese", price: 309, category: "pasta", img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=600&q=80" },
    { id: 39, name: "Homemade Lasagna", price: 349, category: "pasta", img: "https://images.unsplash.com/photo-1595295333158-4742f28fbd85?auto=format&fit=crop&w=600&q=80" },
    { id: 40, name: "Cheese Ravioli", price: 319, category: "pasta", img: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=600&q=80" },
    { id: 41, name: "Potato Gnocchi", price: 299, category: "pasta", img: "https://images.unsplash.com/photo-1587740908075-9e2456709b23?auto=format&fit=crop&w=600&q=80" },
    { id: 42, name: "Seafood Linguine", price: 449, category: "pasta", img: "https://images.unsplash.com/photo-1611270629569-8b357cb88da9?auto=format&fit=crop&w=600&q=80" },
    { id: 43, name: "Truffle Mac & Cheese", price: 289, category: "pasta", img: "https://images.unsplash.com/photo-1556761223-4c4282c73f77?auto=format&fit=crop&w=600&q=80" },
    { id: 44, name: "Baked Ziti", price: 309, category: "pasta", img: "https://images.unsplash.com/photo-1596560548464-f010549b84d7?auto=format&fit=crop&w=600&q=80" },
    { id: 45, name: "Farfalle Alfredo", price: 299, category: "pasta", img: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=600&q=80" },

    // ===== DESSERT (15 items) =====
    { id: 10, name: "Chocolate Lava Cake", price: 179, category: "dessert", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80" },
    { id: 11, name: "Strawberry Cheesecake", price: 199, category: "dessert", img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80" },
    { id: 12, name: "Warm Apple Crisp", price: 149, category: "dessert", img: "https://images.unsplash.com/photo-1639588473831-dd9d014646ae?auto=format&fit=crop&w=600&q=80" },
    { id: 46, name: "Classic Tiramisu", price: 219, category: "dessert", img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=600&q=80" },
    { id: 47, name: "Gelato Trio", price: 139, category: "dessert", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80" },
    { id: 48, name: "Rainbow Cupcakes", price: 129, category: "dessert", img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80" },
    { id: 49, name: "Fudge Brownies", price: 119, category: "dessert", img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80" },
    { id: 50, name: "Glazed Donuts", price: 99, category: "dessert", img: "https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=600&q=80" },
    { id: 51, name: "French Macarons", price: 249, category: "dessert", img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80" },
    { id: 52, name: "Crème Brûlée", price: 199, category: "dessert", img: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=600&q=80" },
    { id: 53, name: "Vanilla Panna Cotta", price: 169, category: "dessert", img: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=600&q=80" },
    { id: 54, name: "Chocolate Mousse", price: 179, category: "dessert", img: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=600&q=80" },
    { id: 55, name: "Fresh Berry Pie", price: 149, category: "dessert", img: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80" },
    { id: 56, name: "Chocolate Chip Cookies", price: 89, category: "dessert", img: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80" },
    { id: 57, name: "Pistachio Baklava", price: 169, category: "dessert", img: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=600&q=80" },

    // ===== SUSHI (10 items) =====
    { id: 58, name: "Sushi Platter", price: 749, category: "sushi", img: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=600&q=80" },
    { id: 59, name: "California Roll", price: 299, category: "sushi", img: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=600&q=80" },
    { id: 60, name: "Salmon Nigiri Set", price: 399, category: "sushi", img: "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?auto=format&fit=crop&w=600&q=80" },
    { id: 61, name: "Fresh Sashimi", price: 449, category: "sushi", img: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=600&q=80" },
    { id: 62, name: "Maki Roll Combo", price: 349, category: "sushi", img: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=600&q=80" },
    { id: 63, name: "Dragon Roll", price: 419, category: "sushi", img: "https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?auto=format&fit=crop&w=600&q=80" },
    { id: 64, name: "Tuna Tataki Roll", price: 439, category: "sushi", img: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80" },
    { id: 65, name: "Temaki Hand Roll", price: 269, category: "sushi", img: "https://images.unsplash.com/photo-1594756202469-9ff9799b2e4e?auto=format&fit=crop&w=600&q=80" },
    { id: 66, name: "Spicy Tuna Roll", price: 359, category: "sushi", img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80" },
    { id: 67, name: "Shrimp Tempura Roll", price: 379, category: "sushi", img: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=600&q=80" },

    // ===== SALAD (10 items) =====
    { id: 68, name: "Greek Salad", price: 249, category: "salad", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80" },
    { id: 69, name: "Classic Caesar Salad", price: 259, category: "salad", img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=600&q=80" },
    { id: 70, name: "Fresh Garden Salad", price: 199, category: "salad", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80" },
    { id: 71, name: "Cobb Salad Bowl", price: 299, category: "salad", img: "https://images.unsplash.com/photo-1607532941433-304659e8198a?auto=format&fit=crop&w=600&q=80" },
    { id: 72, name: "Mediterranean Pasta Salad", price: 239, category: "salad", img: "https://images.unsplash.com/photo-1514516345957-556ca7d90a29?auto=format&fit=crop&w=600&q=80" },
    { id: 73, name: "Kale Power Salad", price: 279, category: "salad", img: "https://images.unsplash.com/photo-1595587870672-c79b47d21093?auto=format&fit=crop&w=600&q=80" },
    { id: 74, name: "Quinoa Superfood Salad", price: 289, category: "salad", img: "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=600&q=80" },
    { id: 75, name: "Caprese Salad", price: 249, category: "salad", img: "https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?auto=format&fit=crop&w=600&q=80" },
    { id: 76, name: "Tropical Fruit Salad", price: 179, category: "salad", img: "https://images.unsplash.com/photo-1580013759032-c96505e24c1f?auto=format&fit=crop&w=600&q=80" },
    { id: 77, name: "Mixed Greens Bowl", price: 219, category: "salad", img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80" },

    // ===== DRINKS (11 items) =====
    { id: 78, name: "Tropical Smoothie", price: 149, category: "drinks", img: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80" },
    { id: 79, name: "Cappuccino", price: 119, category: "drinks", img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80" },
    { id: 80, name: "Fresh Lemonade", price: 99, category: "drinks", img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80" },
    { id: 81, name: "Chocolate Milkshake", price: 169, category: "drinks", img: "https://images.unsplash.com/photo-1529604278261-8bfcdb00a7b9?auto=format&fit=crop&w=600&q=80" },
    { id: 82, name: "Mojito Cocktail", price: 249, category: "drinks", img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80" },
    { id: 83, name: "Peach Iced Tea", price: 89, category: "drinks", img: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=600&q=80" },
    { id: 84, name: "Fresh Orange Juice", price: 129, category: "drinks", img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80" },
    { id: 85, name: "Caramel Latte", price: 139, category: "drinks", img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80" },
    { id: 86, name: "Hot Chocolate", price: 129, category: "drinks", img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80" },
    { id: 87, name: "Berry Blast Smoothie", price: 169, category: "drinks", img: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=600&q=80" },
    { id: 88, name: "Matcha Green Latte", price: 149, category: "drinks", img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80" },

    // ===== APPETIZERS (10 items) =====
    { id: 89, name: "Crispy French Fries", price: 149, category: "appetizer", img: "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=600&q=80" },
    { id: 90, name: "Loaded Nachos", price: 279, category: "appetizer", img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80" },
    { id: 91, name: "Vegetable Spring Rolls", price: 199, category: "appetizer", img: "https://images.unsplash.com/photo-1548507200-e9e0eeb7bdb3?auto=format&fit=crop&w=600&q=80" },
    { id: 92, name: "Buffalo Chicken Wings", price: 329, category: "appetizer", img: "https://images.unsplash.com/photo-1608039829572-9b0081ef5902?auto=format&fit=crop&w=600&q=80" },
    { id: 93, name: "Bruschetta", price: 229, category: "appetizer", img: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=80" },
    { id: 94, name: "Garlic Bread", price: 159, category: "appetizer", img: "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?auto=format&fit=crop&w=600&q=80" },
    { id: 95, name: "Crispy Onion Rings", price: 179, category: "appetizer", img: "https://images.unsplash.com/photo-1544740532-1d5b8f4b5e0b?auto=format&fit=crop&w=600&q=80" },
    { id: 96, name: "Mozzarella Sticks", price: 209, category: "appetizer", img: "https://images.unsplash.com/photo-1548340748-6d2b7d7da280?auto=format&fit=crop&w=600&q=80" },
    { id: 97, name: "Stuffed Mushrooms", price: 239, category: "appetizer", img: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=600&q=80" },
    { id: 98, name: "Chicken Satay Skewers", price: 259, category: "appetizer", img: "https://images.unsplash.com/photo-1529563021893-cc83c992d75d?auto=format&fit=crop&w=600&q=80" },

    // ===== NOODLES / ASIAN (10 items) =====
    { id: 99, name: "Tonkotsu Ramen", price: 339, category: "noodles", img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80" },
    { id: 100, name: "Pad Thai", price: 299, category: "noodles", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80" },
    { id: 101, name: "Beef Lo Mein", price: 289, category: "noodles", img: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=600&q=80" },
    { id: 102, name: "Vietnamese Pho", price: 309, category: "noodles", img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80" },
    { id: 103, name: "Japanese Udon Noodles", price: 279, category: "noodles", img: "https://images.unsplash.com/photo-1552611052-33e04de1a9a2?auto=format&fit=crop&w=600&q=80" },
    { id: 104, name: "Chicken Chow Mein", price: 269, category: "noodles", img: "https://images.unsplash.com/photo-1591814468924-caf88d1232e1?auto=format&fit=crop&w=600&q=80" },
    { id: 105, name: "Yakisoba Stir-Fry", price: 279, category: "noodles", img: "https://images.unsplash.com/photo-1626804475297-41608ea09aeb?auto=format&fit=crop&w=600&q=80" },
    { id: 106, name: "Dan Dan Noodles", price: 299, category: "noodles", img: "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=600&q=80" },
    { id: 107, name: "Singapore Laksa", price: 329, category: "noodles", img: "https://images.unsplash.com/photo-1603073163308-9654c3fb70b5?auto=format&fit=crop&w=600&q=80" },
    { id: 108, name: "Spicy Miso Ramen", price: 339, category: "noodles", img: "https://images.unsplash.com/photo-1591814468924-caf88d1232e1?auto=format&fit=crop&w=600&q=80" }
];

// Initialize cart from localStorage, or default to empty array
let cart = JSON.parse(localStorage.getItem('food_cart')) || [];

document.addEventListener("DOMContentLoaded", () => {
    renderMenu(foodItems);
    updateCart();
    setupFilters();
    setupSearch();
    
    // Checkout Event

});

// Render all food cards dynamically
function renderMenu(items) {

    const grid = document.getElementById("menuGrid");

    if (items.length === 0) {

        grid.innerHTML = `
            <p style="grid-column:1/-1;text-align:center;">
                No dishes found.
            </p>
        `;
        return;
    }

    grid.innerHTML = items.map(item => `

        <div class="card">

            <img src="${item.img}" alt="${item.name}">

            <div class="card-info">

                <h4>${item.name}</h4>

                <div class="price">
                    ₹${item.price.toFixed(2)}
                </div>

                <button onclick="addToCart(${item.id})">
                    Add to Order
                </button>

            </div>

        </div>

    `).join("");

}

// Category filter logic
function setupFilters() {
    document.querySelectorAll(".category-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            document.querySelector(".category-btn.active").classList.remove("active");
            e.target.classList.add("active");
            
            const category = e.target.dataset.category;
            const filtered = category === "all" ? foodItems : foodItems.filter(item => item.category === category);
            renderMenu(filtered);
        });
    });
}

// Search field logic
function setupSearch() {
    document.getElementById("searchInput").addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = foodItems.filter(item => item.name.toLowerCase().includes(query));
        renderMenu(filtered);
    });
}

// Add item to cart
window.addToCart = function(id) {
    const item = foodItems.find(p => p.id === id);
    const existing = cart.find(c => c.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...item, qty: 1 });
    }
    updateCart();
};

// Increment/decrement item quantity
window.changeQty = function(id, amt) {
    const item = cart.find(c => c.id === id);
    if (!item) return;
    item.qty += amt;
    if (item.qty <= 0) {
        cart = cart.filter(c => c.id !== id);
    }
    updateCart();
};
const cartModal=document.getElementById("cartModal");

document
.getElementById("viewCartBtn")
.onclick=function(){

    updateCart();

    cartModal.style.display="flex";

};

document
.getElementById("closeCart")
.onclick=function(){

    cartModal.style.display="none";

};
// Recalculate and update the HTML view
function updateCart() {

    localStorage.setItem("food_cart", JSON.stringify(cart));

    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");

    const subtotalElement = document.getElementById("cartSubtotal");
    const totalElement = document.getElementById("cartTotal");

    const count = cart.reduce((sum, item) => sum + item.qty, 0);

    cartCount.textContent = count;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p style="text-align:center;padding:20px;">
                Your cart is empty.
            </p>
        `;

        subtotalElement.textContent = "₹0.00";
        totalElement.textContent = "₹0.00";

        return;
    }

    cartItems.innerHTML = cart.map(item => `

        <div class="cart-item">

            <div>

                <strong>${item.name}</strong>

                <div style="color:#ff5722;">

                    ₹${(item.price * item.qty).toFixed(2)}

                </div>

            </div>

            <div class="qty-controls">

                <button onclick="changeQty(${item.id},-1)">-</button>

                <span>${item.qty}</span>

                <button onclick="changeQty(${item.id},1)">+</button>

            </div>

        </div>

    `).join("");

    const subtotal = cart.reduce(
        (sum, item) => sum + (item.price * item.qty),
        0
    );

    const deliveryFee = 40;

    subtotalElement.textContent = `₹${subtotal.toFixed(2)}`;

    totalElement.textContent = `₹${(subtotal + deliveryFee).toFixed(2)}`;

}
// ================= ORDER SYSTEM =================


const orderModal = document.getElementById("orderModal");
const ordersModal = document.getElementById("ordersModal");

const checkoutBtn = document.getElementById("checkoutBtn");

const confirmOrder = document.getElementById("confirmOrder");

const ordersBtn = document.getElementById("ordersBtn");



// Open order form

checkoutBtn.addEventListener("click",()=>{


    if(cart.length === 0){

        alert("Your cart is empty 🛒");

        return;

    }


    orderModal.style.display="flex";


});





// Confirm Order


confirmOrder.addEventListener("click",()=>{


    let name =
    document.getElementById("customerName").value;


    let phone =
    document.getElementById("customerPhone").value;


    let address =
    document.getElementById("customerAddress").value;


    let payment =
    document.getElementById("payment").value;



    if(name==="" || phone==="" || address===""){


        alert("Please fill all details");


        return;

    }





    let newOrder={


        orderId:Date.now(),


        customer:name,


        phone:phone,


        address:address,


        payment:payment,


        items:cart,


        date:new Date().toLocaleString()


    };





    let orders =
    JSON.parse(localStorage.getItem("orders")) || [];



    orders.push(newOrder);



    localStorage.setItem(
        "orders",
        JSON.stringify(orders)
    );





    alert("Order placed successfully 🎉");



    cart=[];


    updateCart();



    orderModal.style.display="none";



});







// Open Order History


ordersBtn.addEventListener("click",()=>{


    let orders =
    JSON.parse(localStorage.getItem("orders")) || [];



    let history =
    document.getElementById("orderHistory");



    if(orders.length===0){


        history.innerHTML=
        "No Orders Found 📦";


    }

    else{


        history.innerHTML="";


        orders.reverse().forEach(order=>{


            history.innerHTML += `


            <div class="order-card">


                <h3>
                Order #${order.orderId}
                </h3>


                <p>
                👤 ${order.customer}
                </p>


                <p>
                📞 ${order.phone}
                </p>


                <p>
                📍 ${order.address}
                </p>


                <p>
                💳 ${order.payment}
                </p>


                <p>
                📅 ${order.date}
                </p>


            </div>


            `;


        });


    }



    ordersModal.style.display="flex";


});






// Close buttons


document
.getElementById("closeModal")
.onclick=function(){

    orderModal.style.display="none";

};



document
.getElementById("closeOrders")
.onclick=function(){

    ordersModal.style.display="none";

};


// ================= TRACKING SYSTEM =================

const trackingModal = document.getElementById("trackingModal");
const trackingTimeline = document.getElementById("trackingTimeline");
const trackingProgressBar = document.getElementById("trackingProgressBar");
const progressPercent = document.getElementById("progressPercent");
const etaMinutes = document.getElementById("etaMinutes");
const cancelOrderBtn = document.getElementById("cancelOrderBtn");
const cancelNote = document.getElementById("cancelNote");
const ratingSection = document.getElementById("ratingSection");
const notificationPopup = document.getElementById("notificationPopup");

const orderSteps = [
    { icon: "📦", text: "Order Placed", notif: "Order placed successfully!" },
    { icon: "👨‍🍳", text: "Restaurant Accepted", notif: "Restaurant accepted your order" },
    { icon: "🍳", text: "Preparing Food", notif: "Your food is being prepared" },
    { icon: "🛵", text: "Picked Up", notif: "Rider picked up your order" },
    { icon: "📍", text: "Near Your Location", notif: "Rider is near your location" },
    { icon: "🏠", text: "Delivered", notif: "Order delivered successfully!" }
];

const riders = [
    { name: "Rahul Kumar", rating: "4.9", vehicle: "TS09 AB 4589", phone: "+919876543210" },
    { name: "Amit Singh", rating: "4.7", vehicle: "TS01 XY 1234", phone: "+919876543211" },
    { name: "Priya Patel", rating: "4.8", vehicle: "MH12 AB 5678", phone: "+919876543212" }
];

let currentStep = 0;
let eta = 30;
let progress = 0;
let trackingInterval = null;
let etaInterval = null;
let activeOrderId = null;
let map = null;
let riderMarker = null;
let restaurantMarker = null;
let homeMarker = null;
let routeLine = null;
let riderPath = [];

// Default locations (Hyderabad, India)
const restaurantLocation = { lat: 17.3850, lng: 78.4867 };
const homeLocation = { lat: 17.4065, lng: 78.4772 };
const riderStartLocation = { lat: 17.3920, lng: 78.4800 };

// Generate Order ID
function generateOrderId() {
    return "FD" + Math.floor(100000 + Math.random() * 900000);
}

// Show notification
function showNotification(icon, text) {
    document.getElementById("notificationIcon").textContent = icon;
    document.getElementById("notificationText").textContent = text;
    notificationPopup.classList.add("show");
    setTimeout(() => {
        notificationPopup.classList.remove("show");
    }, 3000);
}

// Build timeline HTML
function buildTimeline() {
    trackingTimeline.innerHTML = orderSteps.map((step, i) => `
        <div class="timeline-item" id="step${i}">
            <span>${step.icon} ${step.text}</span>
        </div>
    `).join("");
}

// Update timeline display
function updateTimeline() {
    orderSteps.forEach((_, i) => {
        const el = document.getElementById("step" + i);
        if (!el) return;
        el.classList.remove("active", "completed");
        if (i < currentStep) el.classList.add("completed");
        else if (i === currentStep) el.classList.add("active");
    });
}

// Start tracking animation
function startTracking(order) {
    currentStep = 0;
    eta = 30;
    progress = 0;
    activeOrderId = order.orderId;

    buildTimeline();
    updateTimeline();

    // Set order details
    document.getElementById("trackingOrderId").textContent = "Order #" + order.orderId;
    document.getElementById("trackingOrderTime").textContent = order.date;
    document.getElementById("trackingAddress").textContent = order.address;
    document.getElementById("trackingPayment").textContent = "✅ " + order.payment;

    // Set order items
    const itemsList = document.getElementById("trackingOrderItems");
    const subtotal = order.items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const gst = Math.round(subtotal * 0.05);
    const total = subtotal + 40 + gst;

    itemsList.innerHTML = order.items.map(item => `
        <div class="order-item-row">
            <span>${item.name} × ${item.qty}</span>
            <span>₹${(item.price * item.qty).toFixed(0)}</span>
        </div>
    `).join("");

    document.getElementById("trackingSubtotal").textContent = "₹" + subtotal.toFixed(0);
    document.getElementById("trackingGST").textContent = "₹" + gst;
    document.getElementById("trackingTotal").textContent = "₹" + total;

    // Set random rider
    const rider = riders[Math.floor(Math.random() * riders.length)];
    document.getElementById("riderName").textContent = rider.name;
    document.getElementById("riderRating").textContent = rider.rating;
    document.getElementById("riderVehicle").textContent = rider.vehicle;
    document.querySelector(".call-btn").href = "tel:" + rider.phone;

    // Reset UI
    trackingProgressBar.style.width = "0%";
    progressPercent.textContent = "0%";
    etaMinutes.textContent = "30";
    cancelOrderBtn.disabled = false;
    cancelOrderBtn.style.background = "#ff5722";
    cancelNote.style.display = "none";
    ratingSection.style.display = "none";

    // Reset map info
    document.getElementById("riderDistance").textContent = "🛵 3.2 km away";
    document.getElementById("riderEtaMin").textContent = "28";

    // Show first step
    showNotification("📦", orderSteps[0].notif);

    // Clear any existing intervals
    clearInterval(trackingInterval);
    clearInterval(etaInterval);

    // Initialize Leaflet Map
    setTimeout(() => {
        initLeafletMap();
    }, 100);

    // Auto-advance status every 5 seconds
    trackingInterval = setInterval(() => {
        if (currentStep < orderSteps.length - 1) {
            currentStep++;
            updateTimeline();

            // Update progress
            progress = Math.min(100, Math.round((currentStep / (orderSteps.length - 1)) * 100));
            trackingProgressBar.style.width = progress + "%";
            progressPercent.textContent = progress + "%";

            // Animate rider on map
            animateRiderOnMap(currentStep);

            // Show notification
            showNotification(orderSteps[currentStep].icon, orderSteps[currentStep].notif);

            // Disable cancel after pickup
            if (currentStep >= 3) {
                cancelOrderBtn.disabled = true;
                cancelOrderBtn.style.background = "#ccc";
                cancelNote.style.display = "block";
            }

            // Show rating after delivery
            if (currentStep === orderSteps.length - 1) {
                clearInterval(trackingInterval);
                ratingSection.style.display = "block";
                showNotification("🎉", "Your order has been delivered! Enjoy your meal!");
            }
        }
    }, 5000);

    // Countdown timer
    etaInterval = setInterval(() => {
        if (eta > 0) {
            eta--;
            etaMinutes.textContent = eta;
        } else {
            clearInterval(etaInterval);
        }
    }, 60000);

    // Open modal
    trackingModal.style.display = "flex";
}

// Initialize Leaflet Map
function initLeafletMap() {
    const mapDiv = document.getElementById("googleMap");
    
    if (!mapDiv) return;

    // Destroy existing map if any
    if (map) {
        map.remove();
        map = null;
    }

    // Center point between restaurant and home
    const centerLat = (restaurantLocation.lat + homeLocation.lat) / 2;
    const centerLng = (restaurantLocation.lng + homeLocation.lng) / 2;

    // Create map
    map = L.map('googleMap', {
        center: [centerLat, centerLng],
        zoom: 14,
        zoomControl: true,
        scrollWheelZoom: false
    });

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);

    // Custom icons
    const restaurantIcon = L.divIcon({
        html: '<div style="background:#FF9800;width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px;box-shadow:0 4px 15px rgba(0,0,0,0.3);border:3px solid white;">🏪</div>',
        iconSize: [40, 40],
        iconAnchor: [20, 20],
        className: ''
    });

    const homeIcon = L.divIcon({
        html: '<div style="background:#4CAF50;width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px;box-shadow:0 4px 15px rgba(0,0,0,0.3);border:3px solid white;">🏠</div>',
        iconSize: [40, 40],
        iconAnchor: [20, 20],
        className: ''
    });

    const riderIcon = L.divIcon({
        html: '<div style="background:#2196F3;width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:26px;box-shadow:0 4px 20px rgba(0,0,0,0.4);border:3px solid white;animation:pulse 1.5s infinite;">🛵</div>',
        iconSize: [50, 50],
        iconAnchor: [25, 25],
        className: ''
    });

    // Add restaurant marker
    restaurantMarker = L.marker([restaurantLocation.lat, restaurantLocation.lng], {icon: restaurantIcon})
        .addTo(map)
        .bindPopup('<b>🏪 Restaurant</b><br>Food prepared here');

    // Add home marker
    homeMarker = L.marker([homeLocation.lat, homeLocation.lng], {icon: homeIcon})
        .addTo(map)
        .bindPopup('<b>🏠 Your Home</b><br>Delivery address');

    // Add rider marker
    riderMarker = L.marker([riderStartLocation.lat, riderStartLocation.lng], {icon: riderIcon})
        .addTo(map)
        .bindPopup('<b>🛵 Rider</b><br>On the way!')
        .openPopup();

    // Generate path points between restaurant and home
    generateRiderPath();

    // Draw route line
    drawRouteLine();

    // Fit bounds to show all markers
    const bounds = L.latBounds([
        [restaurantLocation.lat, restaurantLocation.lng],
        [homeLocation.lat, homeLocation.lng]
    ]);
    map.fitBounds(bounds, { padding: [30, 30] });
}

// Generate smooth path points
function generateRiderPath() {
    riderPath = [];
    const steps = 50;
    
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        
        // Add some curve to the path
        const lat = restaurantLocation.lat + (homeLocation.lat - restaurantLocation.lat) * t;
        const lng = restaurantLocation.lng + (homeLocation.lng - restaurantLocation.lng) * t;
        
        // Add slight random offset for realism
        const offsetLat = Math.sin(t * Math.PI * 3) * 0.001;
        const offsetLng = Math.cos(t * Math.PI * 2) * 0.001;
        
        riderPath.push([lat + offsetLat, lng + offsetLng]);
    }
}

// Draw route line on map
function drawRouteLine() {
    if (!map) return;

    // Remove existing line
    if (routeLine) {
        map.removeLayer(routeLine);
    }

    // Draw dashed line
    routeLine = L.polyline(riderPath, {
        color: '#FF5722',
        weight: 4,
        opacity: 0.8,
        dashArray: '10, 10',
        smoothFactor: 1
    }).addTo(map);
}

// Animate rider on map based on step
function animateRiderOnMap(step) {
    if (!riderMarker || !map) return;

    // Calculate position along path
    const pathIndex = Math.floor((step / 5) * (riderPath.length - 1));
    const newPosition = riderPath[Math.min(pathIndex, riderPath.length - 1)];

    // Smooth animation using Leaflet's setLatLng
    animateMarkerMovement(riderMarker, newPosition);

    // Update distance and ETA
    const distances = ["5.0 km", "3.8 km", "2.5 km", "1.2 km", "0.3 km", "Arrived!"];
    const etas = ["28", "22", "15", "8", "2", "0"];

    document.getElementById("riderDistance").textContent = "🛵 " + distances[step] + (step < 5 ? " away" : "");
    document.getElementById("riderEtaMin").textContent = etas[step];

    // Update rider popup
    riderMarker.setPopupContent('<b>🛵 Rider</b><br>' + distances[step] + (step < 5 ? ' away' : ''));
}

// Smooth marker animation
function animateMarkerMovement(marker, endPosition) {
    const startPosition = marker.getLatLng();
    const startLat = startPosition.lat;
    const startLng = startPosition.lng;
    const endLat = endPosition[0];
    const endLng = endPosition[1];
    
    const duration = 1000;
    const startTime = Date.now();

    function animate() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function
        const eased = 1 - Math.pow(1 - progress, 3);
        
        const currentLat = startLat + (endLat - startLat) * eased;
        const currentLng = startLng + (endLng - startLng) * eased;
        
        marker.setLatLng([currentLat, currentLng]);
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    }

    requestAnimationFrame(animate);
}

// Cancel order
cancelOrderBtn.addEventListener("click", () => {
    if (currentStep >= 3) {
        alert("Cannot cancel order after it has been picked up!");
        return;
    }
    if (confirm("Are you sure you want to cancel this order?")) {
        clearInterval(trackingInterval);
        clearInterval(etaInterval);
        showNotification("❌", "Order has been cancelled");
        trackingModal.style.display = "none";
    }
});

// Star rating
document.querySelectorAll(".star").forEach(star => {
    star.addEventListener("click", function () {
        const rating = this.dataset.rating;
        document.querySelectorAll(".star").forEach((s, i) => {
            s.classList.toggle("active", i < rating);
        });
    });

    star.addEventListener("mouseenter", function () {
        const rating = this.dataset.rating;
        document.querySelectorAll(".star").forEach((s, i) => {
            s.style.color = i < rating ? "#ffc107" : "#ddd";
        });
    });

    star.addEventListener("mouseleave", function () {
        document.querySelectorAll(".star").forEach(s => {
            s.style.color = s.classList.contains("active") ? "#ffc107" : "#ddd";
        });
    });
});

// Submit review
document.getElementById("submitReview").addEventListener("click", () => {
    const activeStars = document.querySelectorAll(".star.active").length;
    if (activeStars === 0) {
        alert("Please select a rating!");
        return;
    }
    const review = document.getElementById("reviewText").value;
    showNotification("⭐", "Thanks for rating " + activeStars + " stars!");
    ratingSection.innerHTML = `
        <div style="text-align:center; padding:20px;">
            <h3>Thank You!</h3>
            <p style="font-size:40px;">⭐${activeStars}</p>
            <p>Your feedback helps us improve!</p>
        </div>
    `;
});

// Close tracking modal
document.getElementById("closeTracking").addEventListener("click", () => {
    trackingModal.style.display = "none";
});

// Override confirm order to open tracking
const originalConfirmOrder = confirmOrder;

confirmOrder.removeEventListener("click", confirmOrder.onclick);

confirmOrder.addEventListener("click", () => {
    let name = document.getElementById("customerName").value;
    let phone = document.getElementById("customerPhone").value;
    let address = document.getElementById("customerAddress").value;
    let payment = document.getElementById("payment").value;

    if (name === "" || phone === "" || address === "") {
        alert("Please fill all details");
        return;
    }

    let newOrder = {
        orderId: generateOrderId(),
        customer: name,
        phone: phone,
        address: address,
        payment: payment,
        items: [...cart],
        date: new Date().toLocaleString()
    };

    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(newOrder);
    localStorage.setItem("orders", JSON.stringify(orders));

    cart = [];
    updateCart();
    orderModal.style.display = "none";

    // Start tracking
    setTimeout(() => {
        startTracking(newOrder);
    }, 300);
});