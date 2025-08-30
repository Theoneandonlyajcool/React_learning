import products from "./Card_arr";
import Card from "./Card";
import { useState } from "react";

const Best_selling = () => {
  const [sliceStartIdx, SetsliceStartIdx] = useState(2);
  const [sliceEndIdx, SetsliceEndIdx] = useState(6);

  const mapped = products.slice(sliceStartIdx, sliceEndIdx).map((ele, idx) => {
    return <Card content={ele} key={idx} />;
  });

  return (
    <div className="Best_selling_cont">
      {/* Heading */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "1rem",
        }}
      >
        <h1>Lorem, ipsum.</h1>

        <div
          style={{
            display: "flex",
            // border: "2px solid green",
            width: "10%",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* negative */}
          <div
            style={{
              border: "1px solid gray",
              height: "1.5rem",
              width: "1.5rem",
              fontSize: "1.8rem",
              display: "flex",
              cursor: "pointer",
              justifyContent: "center",
              alignItems: "center",
            }}
            onClick={() => {
              if (sliceStartIdx <= 0) {
                SetsliceStartIdx(0);
              } else {
                SetsliceStartIdx(sliceStartIdx - 1);
                SetsliceEndIdx(sliceEndIdx - 1);
              }
            }}
          >
            -
          </div>

          {/*positve */}
          <div
            style={{
              border: "1px solid gray",
              height: "1.5rem",
              width: "1.5rem",
              fontSize: "1.8rem",
              display: "flex",
              cursor: "pointer",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            +
          </div>
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap" }}>{mapped}</div>
    </div>
  );
};

export default Best_selling;
