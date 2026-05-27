import { createDomElement } from "./global-functions";
import type { Dish } from "./interfaces/dish.interface";

let dishes: Dish[] = [];

async function fetchCurrentDishesData(): Promise<void> {
  if (dishes.length > 0) return;

  try {
    const response = await fetch('https://projekt.api.clr-server.com/dishes/current-week', {
      method: 'GET'
    });
    
    dishes = await response.json();  
    dishes.sort((a, b) => a.price - b.price);
    return;
    
  } catch (error: any) {
    console.log(error.message);
    return;
  }
}

export async function renderMenu() {
  await fetchCurrentDishesData();

  const appetizersContainer = document.querySelector<HTMLDivElement>('.appetizers-content');
  appetizersContainer?.replaceChildren();

  const mainsContainer = document.querySelector<HTMLDivElement>('.mains-content');
  mainsContainer?.replaceChildren();

  const dessertsContainer = document.querySelector<HTMLDivElement>('.desserts-content');
  dessertsContainer?.replaceChildren();

  const drinksContainer = document.querySelector<HTMLDivElement>('.drinks-content');
  drinksContainer?.replaceChildren();

  dishes.forEach(dish => {
    const dishContainer = createDomElement('div');
    dishContainer.classList.add('dish-container');

    const dishTitle = createDomElement('p');
    const dishTitleContent = createDomElement('b', dish.name);
    dishTitle.append(dishTitleContent);

    const dishDescription = createDomElement('p', dish.description);

    const dishPrice = createDomElement('p', `${dish.price.toString()} :-`);

    dishContainer.append(dishTitle, dishDescription, dishPrice);

    if (dish.category.trim() === 'appetizer') {
      appetizersContainer?.append(dishContainer);
    } else if (dish.category.trim() === 'main') {
      mainsContainer?.append(dishContainer);
    } else if (dish.category.trim() === 'dessert') {
      dessertsContainer?.append(dishContainer);
    } else if (dish.category.trim() === 'drink') {
      drinksContainer?.append(dishContainer);
    } 
  });
}