import React, { createElement } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];

function App(){
  return (
  <div className="container">
  <Header />
  <Menu />
  <Footer />
   </div>
  );
}
function Menu(){
  return (
  <main className="menu">
    <h2 style={{color:"Red"}}>Our Pizza Menu</h2>
    <p>We Have variety pizzas and some dishes we provide chineses dishes</p>
    <ul className="pizzas">{pizzaData.map((pizza)=>(<Pizza pizzaObj={pizza}/>))}</ul>
    {/*<Pizza
    name= "Pizza Prosciutto"
    ingredients="Tomato, mozarella, ham, aragula, and burrata cheese"
    price= "18"
    photoName= "pizzas/prosciutto.jpg"
    />
    <Pizza
    name= "Pizza Spinaci"
    ingredients="Tomato, mozarella, spinach, and ricotta cheese"
    price= "12"
    photoName= "pizzas/spinaci.jpg"
    />*/}
  </main>
  );
}
  
 //if you want add the price frist go to the cost data using javascript symbol in the price.
 //    <span>{pizzaObj.soldOut ? "Sold out" :pizzaObj.price}</span>

function Pizza(props){
  //if (props.pizzaObj.soldOut) return null;
  console.log(props);
  
  return(
    <div className={`pizza ${props.soldOut ? "sold-out":""}`}>
     <img src={props.pizzaObj.photoName} alt={props.pizzaObj.name}/>.
     <div>
    <h3>{props.pizzaObj.name}</h3>
    <p>{props.pizzaObj.ingredients}</p>
    <span>{props.soldOut ? "SOLD OUT":props.pizzaObj.price}</span>
    </div>
    </div>
  );
}

function Header(){
  //const style={color:"blue",fontSize:'35px',textTransform:"uppercase"};
  const style={};
  return(
  <header className="header">
  <h1 style={style}>Fast Pizza Company</h1>
  </header>
  );
}
//{new Date().toLocaleTimeString()}.we are open

function Footer(){
  const hour=new Date().getHours();
  const openHour=8;
  const closeHour=22;
  const isOpen= hour >= openHour && hour <= closeHour;
  console.log(isOpen);
  //if (hour=>openhour && hour<=closedhour) alert("We are close");
  //  else alert("sorry");
if(!isOpen) return(<p>Shop is closed See you soon.</p>);
  return(
     <footer className="footer">
        <div>
        <p>We are open until until {closeHour}:00.Come an visit or order online.</p>
        <button className="btn">Buy</button>
        </div>
      </footer>)
  //return React.createElement("footer",null, "we are open")
}

  
 

// React v18
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// React before 18
// ReactDOM.render(<App />, document.getElementById("root"));
