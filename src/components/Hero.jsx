
import swiggy from "../Images/swiggy.webp"

import zomato from "../Images/zomato.webp"

import kfc from "../Images/kfc_png.webp"
function Hero() {
  return (
    <div className="hero">
    <div className="left">

        <span className="title">Taste the best kfc in the world</span>
        <p>KFC stands for Kentucky Fried Chicken. It is an American fast-food restaurant chain famous for its fried chicken. KFC was founded by Colonel Harland Sanders, who was born on September 9, 1890, in Indiana, USA. In 1930, Sanders started selling fried chicken at a roadside restaurant in Kentucky. He developed his famous secret recipe using a blend of 11 herbs and spices in 1939. In 1952, the first KFC franchise was opened in Utah, USA. Over time, KFC expanded worldwide and became one of the most popular fast-food brands. In 1964, Colonel Sanders sold the company to investors. Today, KFC is owned by Yum! Brands, which also owns Pizza Hut and Taco Bell. KFC is well known for its Original Recipe chicken, Hot and Crispy chicken, Zinger burgers, popcorn chicken, and chicken buckets. Its unique taste and secret recipe have made it a globally recognized fast-food brand.</p>
        <div className="btns">
            <button className="btn">Order Now</button>
            <button className="btn btn2">KFC Chicken</button>
        </div>

        <div className="social">
          <span className="social-1">Also Available on  </span>
          <div className="social-icons">
               <img src={swiggy} alt=""/>
                  <img src={zomato} alt=""/>
          </div>
       
         
        </div>
    </div>
    <div className="right">

    <img src={kfc} alt=""/>

    </div>
    </div>
  )
}

export default Hero