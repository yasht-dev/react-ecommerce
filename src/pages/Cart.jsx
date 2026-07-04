import React, { useContext, useState } from 'react'
import { DataContext } from '../comp/Context'
import { MdDeleteOutline } from "react-icons/md";
import { GoPlus } from "react-icons/go";
import { GrFormSubtract } from "react-icons/gr";

const Cart = () => {
  const { alldata, cart, deletecart, cartIncrement, cartDecrement , totalItems,totalPrice } = useContext(DataContext)


  if (cart.length === 0) {
    return <h1 className='text-center text-2xl pt-10 font-medium'>No items in cart</h1>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4">
      <h2 className="text-xl md:text-3xl py-5 font-bold text-center mb-8">
        Add Cart
      </h2>

      <div className="flex flex-col md:flex-row gap-6">

        <div className="w-full md:w-[70%]">
          {cart.map((item) => (

            <div
              key={item.id}
              className="flex items-center justify-between p-4 mb-4 border rounded-lg shadow-sm"
            >
              <img
                className="w-14 h-14  sm:w-30 sm:h-24 object-contain"
                src={item.img}
                alt={item.title}
              />

              <div className="flex-1  min-w-0 px-4">
                <h3 className="font-medium  ">{item.title}</h3>

                <p className="text-sm sm:text-lg font-semibold">
                  ${item.price}
                </p>
              </div>

              <div className="flex gap-2 items-center border rounded-full px-2 py-1">
                <GrFormSubtract className="cursor-pointer text-sm" onClick={(() => {
                   cartDecrement(item.id)
                })} />

                <span>{item.quantity}</span>

                <GoPlus className="cursor-pointer text-sm" onClick={() => cartIncrement(item.id)} />
              </div>

              <button className="text-lg sm:text-2xl px-4 py-2 m-2 rounded hover:bg-red-600" onClick={() => deletecart(item.id)} >
                <MdDeleteOutline />
              </button>
            </div>
          ))}
        </div>



        <div className="w-full md:w-[30%] h-fit border rounded-lg p-4 ">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>

          <p>Total Items: {totalItems}</p> 
          <p>Total Items: $ ${totalPrice.toFixed(2)}</p> 

          <button className="w-full mt-4 bg-blue-500 text-white py-2 rounded">
            Checkout
          </button>
        </div>

      </div>
    </div>
  )
}

export default Cart
