import logo from './logo.svg';
import './App.css';
import { pizzaData } from './data';
import React from 'react';

var pizzas = loadPizzas();
var isClosed = true;

function TimeAndStatus(){
  let now = new Date();
  let hours = now.getHours();
  let displayedTime = hours;
  let amOrPm = "AM";
  if (displayedTime > 12){
    displayedTime -= 12;
    amOrPm = "PM";
  }
  if (hours > 10 && hours < 22){
    isClosed = false;
    return <div id="time"><p><span style={{fontWeight: 'bold'}}>{displayedTime}{amOrPm}</span> | We're currently open</p><button>Order Now</button></div>
  } else {
    isClosed = true;
        return <div id="time"><p><span style={{fontWeight: 'bold'}}>{displayedTime}{amOrPm}</span> | Sorry We're closed</p></div>
  }
  
}


function App() {
  return (
    <div className="App">
      <header>
        <h1>
          Pizza Pie
        </h1>
        <TimeAndStatus />
      </header>
      <div id="content">
        {pizzas}
      </div>
      
      
    </div>
  );
}

function loadPizzas(){
  var pizzaList = [];
  for (let i = 0; i < pizzaData.length; i++){
    var currPizza = pizzaData[i];
    pizzaList.push(<Pizza 
                  key={currPizza.name} 
                  name={currPizza.name} 
                  ingredients={currPizza.ingredients} 
                  price={currPizza.price}
                  photoName={currPizza.photoName} 
                  soldOut={currPizza.soldOut} 
           />)
  }
  return <div id="menu">{pizzaList}</div>;
}

function Pizza(props){
  var name = props.name;
  var ingredients = props.ingredients;
  var price = props.price;
  var photoName = props.photoName;
  var soldOut = props.soldOut;
  var soldoutBtn;
  if (!isClosed){
     if (!soldOut){
        soldoutBtn = <button className='orderNow'>Add to Cart + </button>
      } else {
        var soldoutBtn = <button className='soldOut'>Sold Out</button>
      }
  }
 

  return (
    <div id="pizza">
      <h2>{name}</h2>
      <img src={`${photoName}`} alt="image" />
      <div className='pizzanamecontainer'><p>{ingredients}</p></div>
      <div style={{display: "flex", justifyContent: "space-evenly", alignItems:'center'}}>
        <p>${price}</p>
        {soldoutBtn}
      </div>
    </div>
  )
}

export default App;
