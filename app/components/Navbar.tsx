"use client"

import {useEffect, useState,useRef} from 'react';

const destinations=[
    {
        loc: "Nearby",
        features: "Find what's around you",
        img:"location.png"

    },
    {
        loc: "Kolkata, West Bengal",
        features: "For sights like Victoria Memorial",
        img:"kolkata.png"

    },
    {
        loc: "New Delhi, Delhi",
        features: "For its stunning architecture ",
        img:"delhi.png"

    },
    {
        loc: "North Goa, Goa",
        features: "Popular beach destination",
        img:"goa.png"

    },
    {
        loc: "Darjeeling, West Bengal",
        features: "For Nature lovers ",
        img:"darjeeling.png"

    },
    {
        loc: "Jaipur, Rajasthan",
        features: "For sites like Amber Fort ",
        img:"jaipur.png"

    },
    {
        loc: " Noida , Uttar Pradesh",
        features: "Popular Destination ",
        img:"noida.png"

    },
    {
        loc: "Gangtok, Sikkim",
        features: "For nature lovers ",
        img:"gangtok.png"

    },
    {
        loc: "Ranchi, Jharkhand",
        features: "A hidden gem ",
        img:"ranchi.png"

    },
    {
        loc: "Puri, Odisha",
        features: "For its seaside allure ",
        img:"puri.png"

    },
    {
        loc: "Calangute , Goa",
        features: "For its bustling nightlife ",
        img:"calungute.png"

    },
    {
        loc: "Manali, Himachal Pradesh",
        features: "Great for winter getaways",
        img:"manali.png"

    },
    {
        loc: "Guwahati , Assam",
        features: "For sites like Kamakhya Temple ",
        img:"guwahati.png"

    },
    {
        loc: "Mumbai , Maharastra",
        features: "For its top-notch dining",
        img:"mumbai.png"

    },{
        loc: "South Goa , Goa",
        features: "Great for summer getaways",
        img:"mumbai.png"

    },
    {
        loc: "Pune City , Maharastra",
        features: "For sites like Dagusheth Halwai Ganpati Temple ",
        img:"pune.png"

    },
    {
        loc: "Gurgaon District , Haryana",
        features: "Popular Destinations",
        img:"gurgaon.png"

    },
    {
        loc: "Dehradun , Uttrakhand",
        features: "A hidden gem ",
        img:"ranchi.png"

    },
    {
        loc: "Siliguri , West Bengal",
        features: "off the beaten path",
        img:"gangtok.png"

    },
    {
        loc: "Puducherry , Puducherry",
        features: "For sites like Sri Aurobindo Ashram",
        img:"puducherry.png"

    },
    {
        loc: "Shimla , Himachal Pradesh",
        features: "Great for wintergetaways",
        img:"shimla.png"

    },


]

const guests=[
    {
        category: "Adults",
        age:"Ages 13 or above"
    },
    {
        category: "Children",
        age:"Ages 2-12"
    },
    {
        category: "Infants",
        age:"Under2"
    },
    {
        category: "Pets",
        age:"Bringing a service animal?"
    },
]



function destinationDropdown(){
    return (
                     <div className="absolute top-[80px] left-0 w-[427px] h-[403px] bg-white border border-gray-300 rounded-4xl shadow-md p-4 z-10">
                        <span className='text-xs mx-[20px]'>Suggested Destinations</span>

                        {destinations.map((item,index)=> (
                            <div key= {index} 
                            className="flex  items-center mx-[15px] p-[10px]  border-b border-b-gray-200">
                                
                                <img className='w-[56px] h-[56px]' 
                                src={item.img} alt="" />
                                

                                <div className='flex flex-col ml-[15px]'>
                                <div className="text-sm font-medium">{item.loc}</div>
                                <div className=" h-[22px] rounded text-sm">{item.features}</div>
                                </div>
            
                        </div>

                        ))}

                    </div>
                )
}

function guestDropdown(){
    return(
                     <div className="absolute top-[80px] left-[-135px] w-[427px] h-[403px] bg-white border border-gray-300 rounded-4xl shadow-md p-4 z-10">
                        {/* age criteria */}

                        {guests.map((item,index)=> (
                            <div key= {index} 
                            className="flex justify-between items-center mb-2 py-[24px] pr-[4px] border-b border-b-gray-200">
                            <div className='flex flex-col'>
                                <div className="text-sm font-medium">{item.category}</div>
                                <div className=" h-[22px] rounded text-sm">
                                   {item.age}
                                </div>
                            </div>

                            <div className='' >
                                <button className='rounded-full w-[32px] h-[32px] border border-gray-300' >-</button>
                                <span className='m-3' >0</span>
                                <button className='rounded-full w-[32px] h-[32px] border border-gray-400' >+</button>

                            </div>
                            
                        </div>

                        ))}

                    </div>
                )
}

function Navbar(){

    //scroll effect - hiding the home,experiences and services div 

    const [hideservices, setHideServices] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);
    const searchRef=useRef(null);

    //click for expanding the search bar
    const [clicked,setClicked] = useState(false);
    
    const [active, setActive] =useState("");

    function handleClickSearch(){
        
        setClicked(prev =>!prev)
        
    }

    function handleClickDestination() {
        
    setActive((prev) => (prev ==='destination' ? "" : "destination"));
    }

    function handleClickGuest() {
       
    setActive((prev) => (prev ==='guest' ? "" : "guest"));
    }


//function to close dropdown if user clicks anywhere outside of search bar
    useEffect(()=>{
        const handleClickOutside =(event) =>{
            if (searchRef.current && !searchRef.current.contains(event.target)){
                //close dropdown if user clicks anywhere outside of search bar
                setActive("");
                setClicked(false);

            }
           
        };
        document.addEventListener("click",handleClickOutside);

        return() =>{
            document.removeEventListener("click",handleClickOutside)
        };

    },[]);




    //useEffect for calculating scroll

    useEffect(() =>{
        const handleScroll = () =>{
            const currentScrollY=window.scrollY;

            if(currentScrollY>lastScrollY){
                setHideServices(true); // scrolling down
                console.log(currentScrollY);
            }
            else{
                setHideServices(false) // scrolling up
                console.log(currentScrollY);
            }
            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll);
        return () =>{
            window.removeEventListener('scroll', handleScroll);
        }
    },[lastScrollY]);

    return(
        <>
        <header className="bg-[#f8f8f8] pt-[104px]"> 

            {/* navbar */}

            <div className="fixed top-0 left-0 right-0 flex  h-[104px] px-[80px] justify-between bg-[#f8f8f8] ">
            
            {/* logo container */}

            <div className="hidden  lg:flex lg:items-center w-[126px] lg:h-[56px]">
                <img  className=" lg:flex w-[126px] lg:h-[56px]"  
            src="Airbnb-Logo.png" alt="" />

            </div>
            
            
            {/* services menu  */}
            <div className={`h-[104px] px-[64px] pt-[16px] w-full lg:w-[500px] lg:px-[24px] transition-all duration-300 ease-in-out`}>
                {!hideservices && (
                    <div className="flex justify-between items-center w-full h-[48px] mt-[8px] ">

                    <div className="flex flex-col lg:flex-row justify-center items-center mb-[12px]">
                    <img className="w-[42px] h-[42px]" src="house.png" alt="" />
                    <button className="text-sm font-semibold lg:ml-[16px] w-[47px] h-[18px]">Homes</button>
                    </div>

                <div className="flex flex-col lg:flex-row justify-center items-center mb-[12px]">
                    <img className="w-[36px] h-[36px]" src="hot-air-balloon.png" alt="" />
                    <button className="text-sm  lg:ml-[8px]  h-[18px]">Experiences</button>
                </div>
                <div className="flex flex-col lg:flex-row justify-center items-center mb-[12px]">
                    <img className="w-[36px] h-[36px]" src="cloche.png" alt="" />
                    <button className="text-sm font-semibold lg:ml-[12px] h-[18px]">Services</button>
                </div>   

                </div>
            

        )}  
        {hideservices && (
        // compact search bar
            <div 
            className='fixed group flex justify-center items-center border border-gray-300 w-[380px] rounded-4xl shadow-sm left-1/3 bg-[#f8f8f8]'>
                
                <div className='flex justify-center items-center'>
                    <img className='w-[48px] h-[48px] ml-[8px]'
                     src="house.png" alt="" />
                    <div className='w-[84px] h-[22px] pr-[16px] text-sm font-medium'>Anywhere</div>
                </div>
                <div className="w-px h-[25px] bg-gray-300"></div> {/* vertical divider */}

                <div className='h-[22px] px-[16px] text-sm font-medium'>Anytime</div>
                <div className="w-px h-[25px] bg-gray-300"></div> {/* vertical divider */}

                <div className='h-[22px] px-[16px] text-sm font-medium'>Add guests</div>
                <div className="w-px h-[25px] bg-gray-300"></div> {/* vertical divider */}

                <div className='bg-[#ff385c] rounded-full w-[32px] h-[32px] p-[10px]'>
                    <img className='w-[11px] h-[11px]'
                    src="search.png" alt="" />
                </div>


            </div>

        )}       
            </div>


            
            {/* right menu options */}
            <nav className="hidden lg:flex justify-between items-center w-[226px] h-[80px]">

                <div className="flex justify-start h-[42px] gap-2 mr-2">
            
                <button className="text-sm w-[122px] h-[40px] py-[11px] px-[12px]"> Become a host</button>
                
                {/* globe icon */}
                <button className="flex justify-center items-center w-[40px] h-[40px] bg-gray-200 rounded-full shadow-sm"> 
                <img className="w-[16px] h-[16px]"
                src="globe.png" alt="" />    
                </button>

                </div>
                

                {/* menu */}
                <button className="flex justify-center items-center w-[40px] h-[40px] bg-gray-200 rounded-full shadow-sm"> 
                   <img className="w-[16px] h-[16px]" 
                   src="menu.png" alt="" />
                   
                </button>

            </nav>    

        </div>
        

        {/* search bar */}
         
            
            <div onClick={handleClickSearch} ref={searchRef} 
            className= "group hidden lg:flex justify-center items-center rounded-4xl w-[854px] h-[66px] mx-auto border border-gray-300 shadow-sm transition-all duration-300 ease-in-out ">

            {/* where */}
            <div onClick={handleClickDestination}
            className="relative flex flex-col justify-center w-[280px] h-[66px] py-[15px] px-[32px]">
                <div className="text-xs font-medium w-[218px] h-[18px] pb-[2px]">
                    Where
                </div>
                <input className="text-sm font-medium text-black placeholder-gray-400 w-[218px] h-[18px]" type="text" placeholder="Search destination" />

                {/* Drop down */}
                {active=="destination" && destinationDropdown()}

            </div>

            
            <div className="w-px h-[50%] bg-gray-300"></div> {/* vertical divider */}


            {/* check in */}

             <div className=" flex flex-col justify-center w-[140px] h-[66px] py-[15px] px-[24px]">
                <div className="text-xs font-medium  w-[93px] h-[18px]">
                    Check in
                </div>
                <input className="text-sm font-medium text-black placeholder-gray-400 w-[93px] h-[18px]" 
                type="text" placeholder="Add dates" />
                
            </div>

            <div className="w-px h-[50%] bg-gray-300"></div> {/* vertical divider */}

             <div className=" flex flex-col justify-center w-[140px] h-[66px]  py-[15px] px-[24px]">
                <div className="text-xs font-medium w-[93px] h-[18px]">Check out</div>
               <input className=" text-sm font-medium text-black placeholder-gray-400 w-[93px] h-[18px]" 
               type="text" placeholder="Add dates" />
                
            </div>

            <div className="w-px h-[50%] bg-gray-300"></div> {/* vertical divider */}


            {/* guest option */}
            <div 
            onClick={handleClickGuest} 
            className=" relative flex flex-col w-[231px] h-[64px] py-[14px] px-[24px]">
                <div className="text-xs font-medium w-[183px] h-[18px]">Who </div>
                <input className=" text-sm font-medium text-black placeholder-gray-400 w-[183px] h-[18px]" type="text" placeholder="Add guests" readOnly /> 

                {/* dropdown */}
                {active=="guest" && guestDropdown()}
            </div>

            {/* search button */}

            <div className="flex items-center w-[100px] relative">
            <div
             className={`absolute right-2 bg-[#ff385c] rounded-full text-white overflow-hidden transition-all duration-300 ease-in-out
            ${clicked ? "w-[100px] h-[48px] p-[10px]" : "w-[48px] h-[48px] p-[5px]"}`}
            >
            <button  className="flex items-center justify-center w-full h-full">
             <img className="w-[20px] h-[20px]" src="search.png" alt="Search" />
             {clicked && (
             <span className="ml-1 text-sm whitespace-nowrap">Search</span>
            )}
            </button>
            </div>
            </div>

            </div>
            
        

        </header>
        
        </>
    )

}
export default Navbar