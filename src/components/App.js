
import React, { useState } from "react";
import "./styles.css";

const menuItems = [
  {
    id: 1,
    title: "Buttermilk Pancakes",
    category: "breakfast",
    price: 15.99,
    img: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400"
  },
  {
    id: 2,
    title: "Country Delight",
    category: "breakfast",
    price: 20.99,
    img: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=400"
  },
  {
    id: 3,
    title: "Egg Attack",
    category: "breakfast",
    price: 22.99,
    img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400"
  },
  {
    id: 4,
    title: "Bacon Overflow",
    category: "breakfast",
    price: 18.99,
    img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400"
  },
  {
    id: 5,
    title: "Diner Double",
    category: "lunch",
    price: 13.99,
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400"
  },
  {
    id: 6,
    title: "American Classic",
    category: "lunch",
    price: 12.99,
    img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400"
  },
  {
    id: 7,
    title: "Steak Dinner",
    category: "lunch",
    price: 39.99,
    img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400"
  },
  {
    id: 8,
    title: "Godzilla Milkshake",
    category: "shakes",
    price: 6.99,
    img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400"
  },
  {
    id: 9,
    title: "Chocolate Milkshake",
    category: "shakes",
    price: 5.99,
    img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400"
  },
  {
    id: 10,
    title: "Oreo Milkshake",
    category: "shakes",
    price: 7.99,
    img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400"
  }
];

const App = () => {
  const [items, setItems] = useState(menuItems);
  const [category, setCategory] = useState("all");

  const filterItems = (selectedCategory) => {
    setCategory(selectedCategory);

    if (selectedCategory === "all") {
      setItems(menuItems);
    } else {
      setItems(
        menuItems.filter(
          (item) => item.category === selectedCategory
        )
      );
    }
  };

  return (
    <div id="main">
      <h1>Our Menu</h1>

      <div className="underline"></div>

      <div className="btn-container">
        <button id="filter-btn-0" onClick={() => filterItems("all")}>
          All
        </button>

        <button id="filter-btn-1" onClick={() => filterItems("breakfast")}>
          Breakfast
        </button>

        <button id="filter-btn-2" onClick={() => filterItems("lunch")}>
          Lunch
        </button>

        <button id="filter-btn-3" onClick={() => filterItems("shakes")}>
          Shakes
        </button>
      </div>

      <div className="menu-container">
        {items.map((item) => (
          <div
            className="menu-item"
            key={item.id}
            data-test-id={`menu-item-${item.category}`}
          >
            <img src={item.img} alt={item.title} />

            <div className="item-info">
              <div className="item-heading">
                <h3>{item.title}</h3>
                <span>${item.price}</span>
              </div>

              <p>{item.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
