import React, { useEffect, useState } from "react";
import { Bar, Line } from "react-chartjs-2";
import "../Styles/Dashboard.css";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard() {

  const [darkMode,setDarkMode] = useState(
    document.body.classList.contains("dark")
  );

  const [revenueData,setRevenueData] = useState({labels:[],datasets:[]});
  const [ordersData,setOrdersData] = useState({labels:[],datasets:[]});
  const [orders,setOrders] = useState([]);
  const [topBooks,setTopBooks] = useState([]);

  useEffect(()=>{

    const observer = new MutationObserver(()=>{
      setDarkMode(document.body.classList.contains("dark"));
    });

    observer.observe(document.body,{
      attributes:true,
      attributeFilter:["class"]
    });

    setOrders([
      {id:1,customer:"Rahul",book:"Atomic Habits",price:499},
      {id:2,customer:"Amit",book:"Ikigai",price:399},
      {id:3,customer:"Priya",book:"Harry Potter",price:699},
      {id:4,customer:"Neha",book:"Rich Dad Poor Dad",price:450}
    ]);

    fetch("https://openlibrary.org/search.json?q=bestseller")
      .then(res=>res.json())
      .then(data=>{
        setTopBooks(data.docs.slice(0,6));
      });

    setRevenueData({
      labels:["Jan","Feb","Mar","Apr","May","Jun"],
      datasets:[
        {
          label:"Revenue ₹",
          data:[12000,15000,18000,22000,20000,25000],
          borderColor:"#4CAF50",
          backgroundColor:"rgba(76,175,80,0.3)",
          fill:true
        }
      ]
    });

    setOrdersData({
      labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
      datasets:[
        {
          label:"Orders",
          data:[12,19,10,15,22,30,18],
          backgroundColor:"#36A2EB"
        }
      ]
    });

    /* counter animation */

    setTimeout(()=>{

      const counters = document.querySelectorAll(".counter");

      counters.forEach(counter=>{

        const target = +counter.getAttribute("data-target");
        let count = 0;

        const updateCounter = ()=>{

          const speed = target/80;

          if(count < target){

            count += speed;

            counter.innerText = Math.ceil(count);

            requestAnimationFrame(updateCounter);

          }else{

            counter.innerText = target.toLocaleString();

          }

        };

        updateCounter();

      });

    },500);

    return ()=>observer.disconnect();

  },[]);

  const options={
    plugins:{
      legend:{
        labels:{
          color:darkMode?"#fff":"#000"
        }
      }
    },
    scales:{
      x:{ticks:{color:darkMode?"#fff":"#000"}},
      y:{ticks:{color:darkMode?"#fff":"#000"}}
    }
  };

  return (

    <div className="dashboard">

      <h1>📚 Bookstore Admin Dashboard</h1>

      {/* Stats */}

      <div className="stats">

        <div className="card books">
          <div className="icon">📚</div>
          <h3>Total Books</h3>
          <p className="counter" data-target="520">0</p>
        </div>

        <div className="card orders">
          <div className="icon">📦</div>
          <h3>Total Orders</h3>
          <p className="counter" data-target="230">0</p>
        </div>

        <div className="card users">
          <div className="icon">👤</div>
          <h3>Total Users</h3>
          <p className="counter" data-target="320">0</p>
        </div>

        <div className="card revenue">
          <div className="icon">💰</div>
          <h3>Revenue</h3>
          <p className="counter" data-target="145000">0</p>
        </div>

      </div>

      {/* Charts */}

      <div className="charts">

        <div className="chartBox">
          <h3>📈 Monthly Revenue</h3>
          {revenueData.datasets.length>0 &&
          <Line data={revenueData} options={options}/>}
        </div>

        <div className="chartBox">
          <h3>📦 Weekly Orders</h3>
          {ordersData.datasets.length>0 &&
          <Bar data={ordersData} options={options}/>}
        </div>

      </div>

      {/* Orders */}

      <div className="ordersSection">

        <h2>📦 Recent Orders</h2>

        <div className="ordersGrid">

          {orders.map(order=>(

            <div className="orderCard" key={order.id}>

              <h4>{order.book}</h4>

              <p>👤 {order.customer}</p>

              <span className="price">₹{order.price}</span>

            </div>

          ))}

        </div>

      </div>

      {/* Books */}

      <div className="topBooks">

        <h2>🏆 Top Books</h2>

        <div className="booksGrid">

          {topBooks.map(book=>(

            <div className="bookCard" key={book.key}>

              {book.cover_i ? (

                <img
                  src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                  alt={book.title}
                />

              ):(

                <div className="noImage">No Image</div>

              )}

              <h4>{book.title}</h4>
              <p>{book.author_name?.[0]}</p>

            </div>

          ))}

        </div>

      </div>

    </div>

  );

}

export default Dashboard;




