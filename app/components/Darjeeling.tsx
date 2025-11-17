"use client"

import {useRef, useState} from "react";
const room=[
    {
        title: "Apartment in Gidda Pahar",
        price:'4565 for 2 nights',
        rating:5.0,
        image:"d1.jpeg"

    },
    {
        title:"Flat in Siliguri",
        price:'3994 for 2 nights',
        rating:4.94,
        image:"d2.jpeg"

    },
    {
        title:"Flat in Sukna Forest",
        price:'3195 for 2 nights',
        rating:5.0,
        image:"d3.jpeg"

    },
    {
        title:"Flat in Kurseong",
        price:'6847 for 2 nights',
        rating:4.93,
        image:"d4.jpeg"

    },
    {
        title:"Apartment in Darjeeling",
        price:'2511 for 2 nights',
        rating:4.82,
        image:"d5.jpg"

    },
    {
        title:"Flat in Siliguri",
        price:'6505 for 2 nights',
        rating:5.0,
        image:"d6.jpeg"

    },
    {
        title:"Room in Mirik",
        price:'2191 for 2 nights',
        rating:5.0,
        image:"d7.jpg"

    },
    {
        title:"Room in Darjeeling",
        price:'2054 for 2 nights',
        rating:5.0,
        image:"d8.jpeg"

    },
    
]


function Darjeeling(){

    const scrollRef = useRef(null);
    const [showleft, setShowleft] = useState(false);

    const handleScrollRight=() =>{
        if (scrollRef.current){
            scrollRef.current.scrollBy({left:420, behavior :'smooth'});
            setShowleft(true);
        }
    };

    const handleScrollleft = () =>{
        if(scrollRef.current){
            scrollRef.current.scrollBy({left:-450, behavior:"smooth"});
            setShowleft(false)
        }
    }


    
    return(
        <>
        <div className="flex justify-between items-center h-[70px] ">
        <div className="flex pr-[12px] items-center  mx-[32px] mt-[32px] mb-[14px] w-ful h-[24px]">
        <span className="font-semibold text-[20px] h-[24px] ">Stay in Darjeeling</span>
        <img className="ml-1 w-[12px] h-[12px]" src="forward.png" alt="" />
        </div>
        
        <div className=" flex ">

        {/* left button */}
        {showleft && (
            <button onClick={handleScrollleft} className= "flex justify-center items-center w-[24px] h-[24px] rounded-full  bg-gray-200 m-0.5">
            
            <img className="w-[12px] h-[12px]" src="back.png" alt="" />
        </button>

        )}
        
       
        <button onClick={handleScrollRight} className= "flex justify-center items-center w-[24px] h-[24px] rounded-full  bg-gray-200 m-0.5"> 
            <img className="w-[12px] h-[12px]" src="forward.png" alt="" />
        </button>
    </div>
    </div>
    

{/* ----------------------------------------------------------------------------- */}
    
    
    {/* ✅ Rooms Scrollable Section */}
    <div className="px-[32px] overflow-hidden">
    <div
    ref={scrollRef}
    className="flex gap-2.5 overflow-x-auto scroll-smooth whitespace-nowrap scrollbar-hide w-full">

    {room.map((item, index) => (
      <div
        key={index}
        className="max-w-[210px] w-full flex-shrink-0"> 
        <img
          className="rounded-3xl w-full h-[200px] object-cover"
          src={item.image} alt=""/>

        <div className="mt-0.5">
          <div className="text-sm font-semibold">{item.title}</div>
          <div className="flex">
            <div className="flex items-center mr-2">
              <img
                className="w-[12px] h-[12px]"
                src="rupee-96.png" alt="" />
              <span className="text-[12px]">{item.price}</span>
            </div>

            <div className="flex items-center">
              <img
                className="w-[12px] h-[12px]"
                src="star.png" alt=""/>

              <span className="ml-[2px] text-[12px]">{item.rating}</span>
            </div>
        </div>
        </div>
      </div>
    ))}
  </div>
</div>
 
        </>
    )
}
export default Darjeeling









