import { COLORS } from "../helpers";

interface Hamburger {
  prepare(): void;
}

class ChickenBurger implements Hamburger {
  prepare(): void {
    console.log("Preparing Chicken Burger", COLORS.yellow);
  }
}

class BeefBurger implements Hamburger {
  prepare(): void {
    console.log("Preparing Beef Burger", COLORS.brown);
  }
}

class VegetarianBurger implements Hamburger {
  prepare(): void {
    console.log("Preparing Vegetarian Burger", COLORS.green);
  }
}

abstract class BurgerFactory {
  abstract createBurger(): Hamburger;

  orderBurger(): void {
    const burger = this.createBurger();
    burger.prepare();
  }
}

class ChickenRestaurant extends BurgerFactory {
  override createBurger(): Hamburger {
    return new ChickenBurger();
  }
}

class BeefRestaurant extends BurgerFactory {
  override createBurger(): Hamburger {
    return new BeefBurger();
  }
}

class VegetarianRestaurant extends BurgerFactory {
  override createBurger(): Hamburger {
    return new VegetarianBurger();
  }
}

function main() {
  let restaurant: BurgerFactory;
  const burgerType = prompt(
    "What kind of burger would you like? (chicken/beef)"
  )?.toLowerCase();

  if (burgerType === "chicken") {
    restaurant = new ChickenRestaurant();
  } else if (burgerType === "beef") {
    restaurant = new BeefRestaurant();
  } else if (burgerType === "vegetarian") {
    restaurant = new VegetarianRestaurant();
  } else {
    console.log("Sorry, we don't have that type of burger.");
    return;
  }
}
