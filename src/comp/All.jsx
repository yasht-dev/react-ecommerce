import React, { useContext, useEffect, useState } from 'react';
import Item from './Item';
import { DataContext, DataProvider } from './Context';

const All = () => {
    const { alldata, addToCart, allCategoryData, popText, } = useContext(DataContext)

    if (allCategoryData.length) {
        if (alldata.length === 0) {
            return (
                <div className="flex justify-center p-10 h-screen">
                    <div className="w-14 h-14 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
                </div>
            );
        }
    }



    return (


        <div className=' w-[100] md:w-[80%] flex flex-wrap m-auto py-15 p-3 gap-5 justify-around'>


            {popText && (
                <div className=" w-80 md:w-100 fixed top-5  md:right-5 bg-[#004a6a] text-white px-5 py-3 rounded-lg text-center z-50 animate-bounce">
                    {popText}
                </div>
            )}
            

            {
                alldata.map((item) => (
                    < div key={item.id} >

                        <Item
                            title={item.title}
                            img={item.image}
                            price={item.price}
                            rating={item.rating}
                            id={item.id}
                            addToCart={addToCart}
                        />
                    </div>
                ))
            }
        </div >
    );
};

export default All;