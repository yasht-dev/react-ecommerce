import React, { useContext } from "react";
import { DataContext } from "./Context";

const Categorys = () => {
  const { allCategoryData, setcategory } = useContext(DataContext);

  const uniqueCategory = allCategoryData.filter(
    (item, index) =>
      allCategoryData.findIndex(
        (data) => data.category === item.category
      ) === index
  );
if (allCategoryData.length === 0) {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="w-14 h-14 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
    </div>
  );
}
  return (
    <div className="py-10 mt-5 mb-5 bg-[#f6f6f6]">
      <h2 className="text-3xl font-bold text-center mb-8">
        Categories
      </h2>

      <div className=" w-full md:w-[80%] mx-auto flex flex-wrap justify-center gap-6">
        {uniqueCategory.map((item) => (
          <div
            key={item.id}
            onClick={() => setcategory(`/category/${item.category}`)}
            className=" w-[40%] md:w-64 bg-white p-2 rounded-lg shadow cursor-pointer hover:shadow-xl"
          >
            <img
              src={item.image}
              alt={item.category}
              className="w-full h-48 object-contain"
            />

            <h3 className="text-center p-4 font-semibold">
              {item.category}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categorys;