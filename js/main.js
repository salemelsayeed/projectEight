var rowData = document.getElementById("rowData");
var meals = [
    {
        id: 1,
        name: "French Onion Soup",
        image: "./images/French Onion Soup.png",
        description: "Rich beef broth with caramelized onions and melted cheese",
        rating: 4.7,
        reviews: "(267 reviews)",
        prepareTime: "15 min",
        cookTime: "60 min",
        servings: "4 people",
        level: "Intermediate",
        typeMeal: "Mediterranean",
        ingredients: [
            "4 large onions, thinly sliced",
            "4 tablespoons butter",
            "1 liter beef broth",
            "1/2 cup white wine",
            "2 bay leaves",
            "Fresh thyme",
            "Baguette slices",
            "200g Gruyère cheese, grated",
        ],
        instructions: [
            "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring",
            "Add white wine and deglaze the pot, scraping up brown bits.",
            "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
            "Meanwhile, toast baguette slices until golden.",
            "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.",
            "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot.",
        ],
        tips: [
            "Patience is key - don't rush the onion caramelization",
            "Use good quality beef broth for best flavor",
            "Gruyère can be substituted with Swiss cheese",
            "Watch carefully when broiling to avoid burning",
        ],
        nutrition: {
            calories: "380",
            protein: "18g",
            carbs: "36g",
            fat: "18g",
            fiber: "4g",
            sodium: "980m",
        },
    },
    {
        id: 2,
        name: "Margherita Pizza",
        image: "./images/Margherita Pizza.png",
        description: "Classic Italian pizza with fresh mozzarella and basil",
        rating: 4.9,
        reviews: "(512 reviews)",
        prepareTime: "90 min",
        cookTime: "12 min",
        servings: "2 people",
        level: "Intermediate",
        typeMeal: "Italian",
        ingredients: [
            "300g pizza dough",
            "200g crushed tomatoes",
            "250g fresh mozzarella",
            "Fresh basil leaves",
            "2 tablespoons olive oil",
            "2 cloves garlic, minced",
            "Salt and pepper to taste",
            "Parmesan cheese for topping",
        ],
        instructions: [
            "Let pizza dough come to room temperature and rest for 1 hour.",
            "Preheat oven to maximum temperature (usually 250°C/480°F).",
            "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
            "Roll out dough on a floured surface to desired thickness.",
            "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
            "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan.",
        ],
        tips: [
            "Use a pizza stone for crispier crust",
            "Don't overload with toppings - less is more",
            "Add basil after baking to keep it fresh",
            "Let dough rest properly for best texture",
        ],
        nutrition: {
            calories: "580",
            protein: "24g",
            carbs: "68g",
            fat: "22g",
            fiber: "4g",
            sodium: "920mg",
        },
    },
    {
        id: 3,
        name: "Classic Beef Burger",
        image: "./images/Classic Beef Burger.png",
        description: "Juicy homemade burger with all the fixings",
        rating: 4.6,
        reviews: "(421 reviews)",
        prepareTime: "15 min",
        cookTime: "20 min",
        servings: "4 people",
        level: "Easy",
        typeMeal: "American",
        ingredients: [
            "500g ground beef (80/20)",
            "4 burger buns",
            "4 slices cheddar cheese",
            "Lettuce leaves",
            "Tomato slices",
            "Red onion, sliced",
            "Pickles",
            "Burger sauce or condiments",
        ],
        instructions: [
            "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center",
            "Season patties generously with salt and pepper on both sides.",
            "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium",
            "Add cheese slices in the last minute of cooking and cover to melt.",
            "Toast burger buns lightly on the grill or in a pan.",
            "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce.",
        ],
        tips: [
            "Don't press down on burgers while cooking - keeps them juicy",
            "Make indent in center to prevent burger from puffing up",
            "Let patties rest for 2-3 minutes before serving",
            "Toast buns for better texture and flavor",
        ],
        nutrition: {
            calories: "650",
            protein: "38g",
            carbs: "42g",
            fat: "35g",
            fiber: "2g",
            sodium: "920mg",
        },
    },
    {
        id: 4,
        name: "Vegetable Curry",
        image: "./images/Vegetable Curry.png",
        description: "Hearty vegetarian curry with coconut milk",
        rating: 4.6,
        reviews: "(289 reviews)",
        prepareTime: "20 min",
        cookTime: "30 min",
        servings: "4 people",
        level: "Easy",
        typeMeal: "Asian",
        ingredients: [
            "2 potatoes, cubed",
            "1 cauliflower, florets",
            "2 carrots, sliced",
            "1 can chickpeas",
            "400ml coconut milk",
            "3 tablespoons curry powder",
            "1 onion, diced",
            "3 cloves garlic, minced",
            "Fresh spinach",
        ],
        instructions: [
            "Sauté diced onion and minced garlic in a large pot, then stir in the curry powder until fragrant.",
            "Add potatoes and carrots, cook for 5 minutes.",
            "Pour in coconut milk and 1 cup water. Bring to simmer.",
            "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
            "Stir in fresh spinach and cook until wilted.",
            "Serve hot over basmati rice or with naan bread.",
        ],
        tips: [
            "Add vegetables in order of cooking time needed",
            "Adjust curry powder amount to taste",
            "Use full-fat coconut milk for creamier curry",
            "Add  protein like tofu or paneer if desired",
        ],
        nutrition: {
            calories: "380",
            protein: "14g",
            carbs: "48g",
            fat: "16g",
            fiber: "12g",
            sodium: "480mg",
        },
    },

    {
        id: 5,
        name: "Lasagna Bolognese",
        image: "./images/Lasagna Bolognese.png",
        description: "Layered Italian pasta with rich meat sauce and béchamel",
        rating: 4.9,
        reviews: "(478 reviews)",
        prepareTime: "30 min",
        cookTime: "90 min",
        servings: "4 people",
        level: "Intermediate",
        typeMeal: "Italian",
        ingredients: [
            "12 lasagna sheets",
            "500g ground beef",
            "400g canned tomatoes",
            "1 onion, diced",
            "2 carrots, diced",
            "500ml béchamel sauce",
            "200g mozzarella, grated",
            "100g parmesan cheese",
            "Fresh basil",
        ],
        instructions: [
            "Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.",
            "Cook lasagna sheets according to package directions. Drain and set aside.",
            "Preheat oven to 180°C (350°F).",
            "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
            "Top final layer with béchamel, mozzarella, and parmesan cheese.",
            "Bake in the preheated oven for 30-40 minutes until golden and bubbly.",
        ],
        tips: [
            "Make bolognese sauce a day ahead for better flavor",
            "Don't skip the resting time after baking",
            "Use fresh pasta sheets for best texture",
            "Freeze leftovers in individual portions",
        ],
        nutrition: {
            calories: "680",
            protein: "42g",
            carbs: "58g",
            fat: "28g",
            fiber: "6g",
            sodium: "920mg",
        },
    },
    {
        id: 6,
        name: "Mediterranean Quinoa Bowl",
        image: "./images/mediterranean-quinoa-bowl.png",
        description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
        rating: 4.5,
        reviews: "(156 reviews)",
        prepareTime: "20 min",
        cookTime: "35 min",
        servings: "2 people",
        level: "Easy",
        typeMeal: "Mediterranean",
        ingredients: [
            "1 cup quinoa",
            "Cherry tomatoes, halved",
            "Cucumber, diced",
            "Red onion, sliced",
            "Kalamata olives",
            "Feta cheese, crumbled",
            "Fresh parsley",
            "Tahini dressing",
        ],
        instructions: [
            "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
            "While quinoa cooks, prepare all vegetables and set aside.",
            "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
            "Fluff cooked quinoa with a fork and let cool slightly.",
            "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
            "Drizzle with the prepared tahini dressing, top with crumbled feta cheese and fresh parsley, then serve.",
        ],
        tips: [
            "Rinse quinoa well to remove bitter coating",
            "Let quinoa cool before adding fresh ingredients",
            "Make extra tahini dressing - it keeps well in the fridge",
            "Add grilled chicken or chickpeas for extra protein",
        ],
        nutrition: {
            calories: "480 kcal",
            protein: "18g",
            carbs: "58g",
            fat: "20g",
            fiber: "10g",
            sodium: "540mg",
        },
    },
    {
        id: 7,
        name: "Beef Tacos",
        image: "./images/Beef Tacos.png",
        description: "Flavorful Mexican tacos with seasoned ground beef",
        rating: 4.6,
        reviews: "(278 reviews)",
        prepareTime: "15 min",
        cookTime: "20 min",
        servings: "4 people",
        level: "Easy",
        typeMeal: "American",
        ingredients: [
            "500g ground beef",
            "8 taco shells",
            "1 onion, diced",
            "2 tablespoons taco seasoning",
            "Shredded lettuce",
            "Diced tomatoes",
            "Shredded cheddar cheese",
            "Sour cream",
            "Salsa",
        ],
        instructions: [
            "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
            "Add diced onion and cook until softened, about 5 minutes.",
            "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
            "Warm taco shells according to package directions.",
            "Fill each shell with seasoned beef.",
            "Top with shredded lettuce, diced tomatoes, cheddar cheese, sour cream, and salsa before serving.",
        ],
        tips: [
            "Drain excess fat from beef for healthier tacos",
            "Warm shells in oven for better texture",
            "Prepare all toppings before cooking beef",
            "Use ground turkey for a lighter option",
        ],
        nutrition: {
            calories: "420 kcal",
            protein: "26g",
            carbs: "32g",
            fat: "20g",
            fiber: "4g",
            sodium: "780mg",
        },
    },
    {
        id: 8,
        name: "Shrimp Scampi",
        image: "./images/Shrimp Scampi.png",
        description: "Garlicky shrimp in white wine butter sauce",
        rating: 4.8,
        reviews: "(356 reviews)",
        prepareTime: "10 min",
        cookTime: "15 min",
        servings: "2 people",
        level: "Easy",
        typeMeal: "Seafood",
        ingredients: [
            "400g large shrimp, peeled",
            "300g linguine pasta",
            "6 cloves garlic, minced",
            "1/2 cup white wine",
            "4 tablespoons butter",
            "2 tablespoons olive oil",
            "Fresh parsley, chopped",
            "Lemon juice and zest",
            "Red pepper flakes",
        ],
        instructions: [
            "Cook linguine according to package directions. Reserve 1 cup pasta water.",
            "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
            "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
            "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
            "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
            "Garnish with chopped fresh parsley and lemon zest, then serve warm.",
        ],
        tips: [
            "Don't overcook shrimp - they cook very quickly",
            "Use good quality white wine for best flavor",
            "Toss pasta in sauce for maximum flavor absorption",
            "Add extra lemon for bright, fresh taste",
        ],
        nutrition: {
            calories: "520 kcal",
            protein: "36g",
            carbs: "54g",
            fat: "18g",
            fiber: "3g",
            sodium: "620mg",
        },
    },
    {
        id: 9,
        name: "Caesar Salad",
        image: "./images/Caesar Salad.png",
        description: "Classic salad with crispy romaine and creamy dressing",
        rating: 4.4,
        reviews: "(198 reviews)",
        prepareTime: "15 min",
        cookTime: "0 min",
        servings: "2 people",
        level: "Easy",
        typeMeal: "Mediterranean",
        ingredients: [
            "1 large romaine lettuce",
            "1/2 cup Caesar dressing",
            "1/2 cup parmesan cheese, shaved",
            "1 cup croutons",
            "2 anchovy fillets (optional)",
            "Lemon wedges",
            "Black pepper",
            "Lemon juice and zest",
        ],
        instructions: [
            "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
            "Place lettuce in a large salad bowl.",
            "Add Caesar dressing and toss until evenly coated.",
            "Add croutons and half the parmesan cheese. Toss gently.",
            "Top with remaining parmesan shavings and anchovies if using.",
            "Serve immediately with lemon wedges and fresh black pepper.",
        ],
        tips: [
            "Use cold, crispy lettuce for best texture",
            "Make homemade croutons for better flavor",
            "Add grilled chicken for a complete meal",
            "Don't dress salad until ready to serve",
        ],
        nutrition: {
            calories: "320 kcal",
            protein: "12g",
            carbs: "18g",
            fat: "22g",
            fiber: "3g",
            sodium: "680mg",
        },
    },
    {
        id: 10,
        name: "BBQ Pulled Pork",
        image: "./images/BBQ Pulled Pork.png",
        description: "Slow-cooked tender pork in smoky barbecue sauce",
        rating: 4.7,
        reviews: "(412 reviews)",
        prepareTime: "15 min",
        cookTime: "240 min",
        servings: "4 people",
        level: "Easy",
        typeMeal: "American",
        ingredients: [
            "1kg pork shoulder",
            "1 cup BBQ sauce",
            "1/2 cup apple cider vinegar",
            "2 tablespoons brown sugar",
            "1 tablespoon paprika",
            "1 tablespoon garlic powder",
            "Burger buns",
            "Coleslaw for serving",
        ],
        instructions: [
            "Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.",
            "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
            "Cook on low for 8 hours or high for 4 hours until meat is very tender.",
            "Remove pork and shred with two forks. Discard excess fat.",
            "Return shredded pork to slow cooker, mix with BBQ sauce.",
            "Serve hot on burger buns topped with fresh coleslaw.",
        ],
        tips: [
            "Use pork shoulder for best results - it stays moist",
            "Let pork rest before shredding for juicier meat",
            "Make your own BBQ sauce for better flavor",
            "Leftovers freeze well for up to 3 months",
        ],
        nutrition: {
            calories: "620 kcal",
            protein: "48g",
            carbs: "52g",
            fat: "22g",
            fiber: "3g",
            sodium: "1180mg",
        },
    },
    {
        id: 11,
        name: "Thai Green Curry",
        image: "./images/Thai Green Curry.png",
        description: "Vibrant and aromatic curry with vegetables and coconut milk",
        rating: 4.7,
        reviews: "(312 reviews)",
        prepareTime: "15 min",
        cookTime: "25 min",
        servings: "4 people",
        level: "Intermediate",
        typeMeal: "Asian",
        ingredients: [
            "2 tablespoons green curry paste",
            "400ml coconut milk",
            "300g chicken breast, sliced",
            "1 red bell pepper, sliced",
            "100g green beans",
            "1 eggplant, cubed",
            "2 tablespoons fish sauce",
            "1 tablespoon palm sugar",
        ],
        instructions: [
            "Heat a large pan over medium heat. Add green curry paste and fry for 1-2 minutes until fragrant.",
            "Add half the coconut milk and stir to combine with the curry paste.",
            "Add sliced chicken and cook until no longer pink, about 5 minutes.",
            "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
            "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.",
            "Stir in fresh Thai basil leaves. Serve hot with jasmine rice.",
        ],
        tips: [
            "Adjust spice level by using more or less curry paste",
            "Add vegetables in stages based on cooking time needed",
            "Fresh Thai basil is essential for authentic flavor",
            "Use full-fat coconut milk for richest, creamiest sauce",
        ],
        nutrition: {
            calories: "420 kcal",
            protein: "26g",
            carbs: "22g",
            fat: "26g",
            fiber: "5g",
            sodium: "890mg",
        },
    },
];


var randomIndex = 0;
var lastIndex = -1;
function displayData() {
    var randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * meals.length);
    } while (randomIndex === lastIndex);
    lastIndex = randomIndex;
    var warning = `
        <div class="meal-warnning d-flex align-items-center">
            <span><i class="fa-solid fa-triangle-exclamation"></i></span>
            <div class="text-warnning">
                <h3>Extended Preparation Time</h3>
                <p>This recipe requires more than 45 minutes to prepare. Plan accordingly!</p>
            </div>
        </div>
`;
    if (
        randomIndex === 6 ||
        randomIndex === 7 ||
        randomIndex === 8 ||
        randomIndex === 10
    ) {
        warning = "";
    }
    var ingredients = "";

    for (var i = 0; i < meals[randomIndex].ingredients.length; i++) {
        ingredients += `
    <li class="d-flex align-items-center gap-3">
        <span class="d-flex align-items-center justify-content-center">
        ${i + 1}
        </span>
        <p>${meals[randomIndex].ingredients[i]}</p>
    </li>
    `;
    }
    var instructions = "";

    for (var i = 0; i < meals[randomIndex].instructions.length; i++) {
        instructions += `
    <li class="d-flex align-items-center gap-3">
        <span class="d-flex justify-content-center align-items-center">
        ${i + 1}
        </span>
        <p>${meals[randomIndex].instructions[i]}</p>
    </li>
    `;
    }
    var tips = "";

    for (var i = 0; i < meals[randomIndex].tips.length; i++) {
        tips += `
    <div class="tips-text d-flex align-items-center">
        <span>
        <i class="fa-solid fa-circle-check"></i>
        </span>
        <p>${meals[randomIndex].tips[i]}</p>
    </div>
    `;
    }
    rowData.innerHTML = `
        <div class="col-lg-5 h-100 px-0">
            <div class="image-meal">
                <img class="w-100 d-block h-100 object-fit-cover" src="${meals[randomIndex].image}"
                alt="${meals[randomIndex].name}">
                <div class="rating">
                <span><i class="fa-solid fa-star"></i></span>
                <span>${meals[randomIndex].rating}</span>
                <span>${meals[randomIndex].reviews}</span>
            </div>
            <div class="infos-meal d-flex justify-content-around align-items-center text-center">
                <div class="info-meal">
                    <span><i class="fa-solid fa-clock"></i></span>
                    <p>Prep Time</p>
                    <p>${meals[randomIndex].prepareTime}</p>
                </div>
                <div class="info-meal">
                    <span><i class="fa-solid fa-fire"></i></span>
                    <p>Cook Time</p>
                    <p>${meals[randomIndex].cookTime}</p>
                </div>
                <div class="info-meal">
                    <span><i class="fa-solid fa-users"></i></span>
                    <p>Servings</p>
                    <p>${meals[randomIndex].servings}</p>
                </div>
            </div>
            </div>
            </div>

            <div class="col-lg-7 h-100">
            <div class="meal-informations">
                <div class="meal-heading d-flex align-items-center justify-content-between">
                <div class="meal-left">
                    <div class="meal-level d-flex gap-3">
                        <span>${meals[randomIndex].level}</span>
                        <span>${meals[randomIndex].typeMeal}</span>
                    </div>
                <div class="meal-name">
                    <h2>${meals[randomIndex].name}</h2>
                    <p>${meals[randomIndex].description}</p>
                </div>
                </div>
                <div class="meal-right">
                    <span class="d-flex justify-content-center align-items-center"><i
                    class="fa-solid fa-bookmark"></i></span>
                    <span class="d-flex justify-content-center align-items-center"><i
                    class="fa-solid fa-share-nodes"></i></span>
                </div>
                </div>
                ${warning}
                <div class="meal-navs mt-4">
                <ul class="nav nav-pills mb-3 navs-ul d-flex justify-content-around align-items-center" id="pills-tab"
                    role="tablist">
                    <li class="nav-item" role="presentation">
                    <button class="nav-link active" id="pills-ingredients-tab" data-bs-toggle="pill"
                        data-bs-target="#pills-ingredients" type="button" role="tab" aria-controls="pills-ingredients"
                        aria-selected="true">
                        <i class="fa-solid fa-list-check"></i> <span>Ingredients</span>
                    </button>
                    </li>
                    <li class="nav-item" role="presentation">
                    <button class="nav-link" id="pills-instructions-tab" data-bs-toggle="pill"
                        data-bs-target="#pills-instructions" type="button" role="tab" aria-controls="pills-instructions"
                        aria-selected="false">
                        <i class="fa-solid fa-book-open"></i> <span>Instructions</span>
                    </button>
                    </li>
                    <li class="nav-item" role="presentation">
                    <button class="nav-link" id="pills-nutrition-tab" data-bs-toggle="pill"
                        data-bs-target="#pills-nutrition" type="button" role="tab" aria-controls="pills-nutrition"
                        aria-selected="false">
                        <i class="fa-solid fa-chart-pie"></i> <span>Nutrition</span>
                    </button>
                    </li>
                    <li class="nav-item" role="presentation">
                    <button class="nav-link" id="pills-tips-tab" data-bs-toggle="pill" data-bs-target="#pills-tips"
                        type="button" role="tab" aria-controls="pills-tips" aria-selected="false">
                        <i class="fa-solid fa-lightbulb"></i> <span>Chef's Tips</span>
                    </button>
                    </li>
                </ul>

                <div class="tab-content" id="pills-tabContent">
                    <div class="tab-pane fade show active" id="pills-ingredients" role="tabpanel"
                    aria-labelledby="pills-ingredients-tab" tabindex="0">
                    <div class="ingredients-content content-height">
                        <ul class="list-unstyled ps-0 mb-0">
                        ${ingredients}
                        </ul>
                    </div>
                </div>

                    <div class="tab-pane fade" id="pills-instructions" role="tabpanel"
                    aria-labelledby="pills-instructions-tab" tabindex="0">
                    <div class="instructions-content content-height">
                        <ul class="list-unstyled ps-0 mb-0">
                        ${instructions}
                        </ul>
                    </div>
                    </div>

                    <div class="tab-pane fade" id="pills-nutrition" role="tabpanel" aria-labelledby="pills-nutrition-tab"
                    tabindex="0">
                    <div class="nutrition-content content-height">
                        <div class="row g-3">
                        <div class="col-md-6">
                            <div class="nutrition-calories d-flex align-items-center justify-content-between">
                            <div class="nutrition-calories-left">
                                <span class="d-flex justify-content-center align-items-center"><i
                                    class="fa-solid fa-fire"></i></span>
                                <p>Calories</p>
                            </div>
                            <div class="nutrition-calories-right">
                                <p>${meals[randomIndex].nutrition.calories}</p>
                            </div>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="nutrition-calories d-flex align-items-center justify-content-between">
                            <div class="nutrition-calories-left">
                                <span class="d-flex justify-content-center align-items-center"><i
                                    class="fa-solid fa-dumbbell"></i></span>
                                <p>Protein</p>
                            </div>
                            <div class="nutrition-calories-right">
                                <p>${meals[randomIndex].nutrition.protein}</p>
                            </div>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="nutrition-calories d-flex align-items-center justify-content-between">
                            <div class="nutrition-calories-left">
                                <span class="d-flex justify-content-center align-items-center"><i
                                    class="fa-brands fa-pagelines"></i></span>
                                <p>Carbs</p>
                            </div>
                            <div class="nutrition-calories-right">
                                <p>${meals[randomIndex].nutrition.carbs}</p>
                            </div>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="nutrition-calories d-flex align-items-center justify-content-between">
                            <div class="nutrition-calories-left">
                                <span class="d-flex justify-content-center align-items-center"><i
                                    class="fa-solid fa-droplet"></i></span>
                                <p>Fat</p>
                            </div>
                            <div class="nutrition-calories-right">
                                <p>${meals[randomIndex].nutrition.fat}</p>
                            </div>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="nutrition-calories d-flex align-items-center justify-content-between">
                            <div class="nutrition-calories-left">
                                <span class="d-flex justify-content-center align-items-center"><i
                                    class="fa-solid fa-leaf"></i></span>
                                <p>Fiber</p>
                            </div>
                            <div class="nutrition-calories-right">
                                <p>${meals[randomIndex].nutrition.fiber}</p>
                            </div>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="nutrition-calories d-flex align-items-center justify-content-between">
                            <div class="nutrition-calories-left">
                                <span class="d-flex justify-content-center align-items-center"><i
                                    class="fa-solid fa-cube"></i></span>
                                <p>Sodium</p>
                            </div>
                            <div class="nutrition-calories-right">
                                <p>${meals[randomIndex].nutrition.sodium}</p>
                            </div>
                            </div>
                        </div>
                        </div>
                    </div>
                    </div>

                    <div class="tab-pane fade" id="pills-tips" role="tabpanel" aria-labelledby="pills-tips-tab"
                    tabindex="0">
                    <div class="tips-content content-height">
                    ${tips}
                    </div>
                    </div>
                </div>
                </div>

                <div class="button-click">
                <button class="my-btn" onclick="displayData()"><i class="fa-solid fa-arrows-rotate"></i> Try Another
                    Recipe</button>
                </div>
            </div>
            </div>
            ;`;
}
displayData();

