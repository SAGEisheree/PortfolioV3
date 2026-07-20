import Image from "next/image";
import Hero from "./pics/hero.png";

export default function Home() {
  return (
    <div className="">
     <section className="m-42 mt-66 flex justify-evenly items-center ">
     

      <div>
      <h1 className="text-4xl text-red-800">
        Hi. I'm Abhinav
        </h1>
        <h3 className="w-88 text-[21px] mt-4">
          I build things which feel more humanly. A mix of Art , Code , Creativity and coffee.  
        </h3>
        </div>
        <div className="ml-10">
          <Image
            src={Hero}
            alt=" Hero Portrait"
            className=" "
            width={330}
            height={430}
            priority
          />
          </div>
     </section>

    <section>
         <Image src={Hero} alt=" Hero Portrait" className=" " width={330} height={430} priority />
         <Image src={Hero} alt=" Hero Portrait" className=" " width={330} height={430} priority />
         <Image src={Hero} alt=" Hero Portrait" className=" " width={330} height={430} priority />
         <Image src={Hero} alt=" Hero Portrait" className=" " width={330} height={430} priority />
         <Image src={Hero} alt=" Hero Portrait" className=" " width={330} height={430} priority />

  
    </section> 


    </div>
  );
}
