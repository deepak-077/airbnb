import Image from "next/image";
import Navbar from "./components/Navbar";
import Darjeeling from "./components/Darjeeling";
import Varanasi from "./components/Varanasi";
import Kolkata from "./components/Kolkata";

export default function Home() {
  return (
    <div>
      <Navbar/>
      
      <Varanasi/>
      <Kolkata/>
      <Darjeeling/>
    </div>
  );
}
