import React from 'react';

const Item = ({ title, img, price, rating, id ,addToCart, }) => {
    const product = { id, title, img, price, rating };
    const star = '\u2605';

    

    
    return (
        <div className="w-44 md:w-64  p-2 flex flex-col hover:scale-110 duration-300 ">
            <img
                className="w-full h-40 object-contain"
                src={img}
                alt={title}
            />

            <h3 className="text-sm md:text-base py-2 font-medium text-center overflow-hidden  h-15">
                {title}
            </h3>

            <div className='flex justify-around  items-center'>
                <p className="text-lg font-medium py-2 item-center ">
                    ${price}
                </p>
                <h3 className="text-sm md:text-base py-2 text-[#000000] item-center  overflow-hidden  ">
                    <span style={{ color: '#FFD700' }}>{star}</span> {rating.rate}
                </h3>
            </div>

            <button className=" bg-[#ececec] px-4 py-2 rounded-md text-sm font-medium hover:bg-[#67cfff] transition duration-300" onClick={(()=>  { addToCart(product)}
)}>
                Add to Cart
            </button>
        </div>
    );
};

export default Item;