let menu = {
  courses: {
      appetizers: [],
      mains: [],
      desserts: []
    },
  addDishToCourse(courseName,dishName,dishPrice ){
    const dish = {
      name: dishName,
      price: dishPrice
    };
    this.courses[courseName].push(dish)
  },
  getRandomDishFromCourse(courseName){
    const dishes = this.courses[courseName];
    const index = Math.floor(Math.random() * dishes.length)
    return dishes[index]
  },

 generateRandomMeal(){
  const appetizer = this.getRandomDishFromCourse('appetizers');
  const main = this.getRandomDishFromCourse('mains');
  const dessert = this.getRandomDishFromCourse('desserts');  // ✅ Fixed typo
  let totalPrice = appetizer.price + main.price + dessert.price;
  return `${appetizer.name}, ${main.name}, ${dessert.name}. Total: $${totalPrice}`;  // ✅ Added price
},
}
menu.addDishToCourse('appetizers', 'Bruschetta', 5.99);
menu.addDishToCourse('mains', 'Pasta', 12.99);
menu.addDishToCourse('desserts', 'Tiramisu', 6.99);
console.log(menu.getRandomDishFromCourse('mains'))
console.log(menu.generateRandomMeal())
const meal = menu.generateRandomMeal();
console.log(meal);
