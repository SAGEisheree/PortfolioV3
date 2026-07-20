import Image from "next/image";
import Hero from "./pics/hero.png";
import Image1 from "./pics/image1.png";
import Image2 from "./pics/image2.png";
import Image3 from "./pics/image3.png";
import Image4 from "./pics/image4.png";
import Image5 from "./pics/image5.png";

export default function Home() {
  return (
    <div className="">
     <section className="m-42 mt-66  flex justify-evenly items-center ">
     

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

    <section className="m-42 mt-66 relative h-screen w-screen overflow-hidden">
      <Image
        src={Image1}
        alt="Image 1"
        className="absolute top-8 left-6"
        width={260}
        height={340}
        priority
      />
      <Image
        src={Image2}
        alt="Image 2"
        className="absolute top-20 right-12"
        width={220}
        height={290}
        priority
      />
      <Image
        src={Image3}
        alt="Image 3"
        className="absolute bottom-28 left-16"
        width={240}
        height={310}
        priority
      />
      <Image
        src={Image4}
        alt="Image 4"
        className="absolute bottom-20 right-24"
        width={200}
        height={270}
        priority
      />
      <Image
        src={Image5}
        alt="Image 5"
        className="absolute top-44 left-1/2 translate-x-[-50%]"
        width={280}
        height={360}
        priority
      />
    </section>


    </div>
  );
}
