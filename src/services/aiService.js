export const generateRecipeFromAI = async (ingredientsInput) => { 
   try { 
     const ingredientsArray = ingredientsInput.split(',').map(i => i.trim().toLowerCase()); 
     const mainIngredient = ingredientsArray[0].replace(/ /g, '_'); 
 
     if (!mainIngredient) throw new Error("Please enter an ingredient."); 
 
     const searchUrl = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${mainIngredient}`; 
     const searchResponse = await fetch(searchUrl); 
     const searchData = await searchResponse.json(); 
 
     if (!searchData.meals || searchData.meals.length === 0) { 
        return { 
          title: "Chef's Surprise Stir-fry", 
          description: `A simple way to cook your ${ingredientsInput}.`, 
          time: "20 mins", difficulty: "Easy", 
          instructions: ["1. Chop ingredients.", "2. Heat oil in pan.", "3. Stir fry until cooked."] 
        }; 
     } 
 
     const randomMeal = searchData.meals[Math.floor(Math.random() * searchData.meals.length)]; 
     const detailUrl = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${randomMeal.idMeal}`; 
     const detailResponse = await fetch(detailUrl); 
     const detailData = await detailResponse.json(); 
     const meal = detailData.meals[0]; 
 
     const instructionsArray = meal.strInstructions.split('\n').filter(step => step.trim().length > 5).map((step, index) => `${index + 1}. ${step.trim()}`); 
 
     return { 
       title: meal.strMeal, 
       description: `A delicious dish based on your ingredients.`, 
       time: "30-45 mins", difficulty: "Medium", 
       instructions: instructionsArray 
     }; 
   } catch (error) { 
     return { 
       title: "Pantry Classic", 
       description: "Something went wrong fetching the recipe.", 
       time: "15 mins", difficulty: "Easy", 
       instructions: ["1. Prepare ingredients.", "2. Cook well.", "3. Season to taste."] 
     }; 
   } 
 }; 
