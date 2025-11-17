"use client"

import {useRef, useState} from "react";
const room=[
    {
        title: "Room in Varanasi",
        price:'3086 for 2 nights',
        rating:5.0,
        image:"first.jpeg"

    },
    {
        title:"Apartment in Varanasi",
        price:'7075 for 2 nights',
        rating:5.0,
        image:"second.jpeg"

    },
    {
        title:"Room in Varanasi",
        price:'6723 for 2 nights',
        rating:4.94,
        image:"third.jpeg"

    },
    {
        title:"Apartment in Varanasi",
        price:'8582 for 2 nights',
        rating:4.95,
        image:"fourth.jpeg"

    },
    {
        title:"Place to stay in Varanasi",
        price:'2508 for 2 nights',
        rating:4.95,
        image:"five.jpeg"

    },
    {
        title:"Apartment in Varanasi",
        price:'7423 for 2 nights',
        rating:4.91,
        image:"sixth.jpeg"

    },
    {
        title:"Apartment in Varanasi",
        price:'5706 for 2 nights',
        rating:5.0,
        image:"seven.jpeg"

    },
    {
        title:"Flat in Varanasi",
        price:'6723 for 2 nights',
        rating:4.94,
        image:"eight.jpeg"

    },
    
]


function Varanasi(){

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
        <div className="flex justify-between items-center h-[70px] px-[32px]">
        <div className="flex pr-[12px] items-center">
        <span className="font-semibold text-[20px] ">Popular homes in Varanasi </span>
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
export default Varanasi









