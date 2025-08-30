import "../Styles/Card.css";
import { useState } from "react";
import { CiHeart } from "react-icons/ci";
import { FaStar } from "react-icons/fa";

const Card = ({ content }) => {
  const [counter, SetCounter] = useState(1);
  return (
    <div className="card_cont">
      <div className="card_child">
        {/* image */}
        <div
          className="image"
          style={{
            backgroundImage: `url("https://themewagon.github.io/FoodMart/images/thumb-bananas.png")`,
          }}
        >
          {/* discount */}
          {content.discount && (
            <div className="discount">{content.discount}</div>
          )}

          {/* Heart icon */}
          <div className="heart">
            <CiHeart className="heart_icon" />
          </div>
        </div>

        {/* content */}
        <div className="cotent">
          <h3>Sunstar Fresh Melon Juice</h3>

          {/* unit and rating */}
          <div>
            {/* unit */}
            <div>
              <p>1 unit</p>
            </div>

            {/* rating */}
            <div>
              <FaStar />
              <p>4.5</p>
            </div>
          </div>

          {/* price */}
          <h1>$18.00</h1>

          {/* Add to cart */}
          <div className="Adt">
            {/* increment */}
            <div className="incre">
              {/* sub */}
              <div className="sub">
                <p>-</p>
              </div>

              {/* Counter */}
              <p>{counter}</p>

              {/* Addition */}
              <div className="Add">
                <p>+</p>
              </div>
            </div>

            {/* Cart */}
            <div>
              <p>Add to Cart</p>
            </div>
          </div>
        </div>

        {/*  */}
      </div>
    </div>
  );
};

export default Card;
