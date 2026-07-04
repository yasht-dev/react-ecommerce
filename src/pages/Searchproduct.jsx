import React, { useContext } from "react";
import { DataContext } from "../comp/Context";
import Item from "../comp/Item"

const SearchProduct = () => {
  const { alldata, search, addToCart,} = useContext(DataContext);

  const filteredProducts =
 alldata.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
      )
    

  return (
    <div className="w-[100] md:w-[80%] flex flex-wrap m-auto py-15 p-3 gap-5 justify-around">
      {filteredProducts.length > 0 ? (
        filteredProducts.map((item) => (
          <Item
            key={item.id}
            title={item.title}
            img={item.image}
            price={item.price}
            rating={item.rating}
            id={item.id}
            addToCart={addToCart}
          />
        ))
      ) : (
        <h2 className="text-xl font-semibold">No Product Found</h2>
      )}
    </div>
  );
};

export default SearchProduct;