import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="grid grid-cols-2 h-[50vh]">
        <div className="flex flex-col justify-center items-center px-24 gap-1">
          <h1 className="font-bold text-3xl ">
            The Best URL shortner in the market
          </h1>
          <p>
            We are the most straightfoward URL Shortener in the world. Most of the url shorteners will track you or ask you to give your details for login. We understand your needs and hence we have created this URL shortener
          </p>
          <div className="flex gap-2 mt-3">
            <Link href={"/github"}><button className='bg-red-500 px-2.5 py-1 rounded-lg cursor-pointer'>Github</button></Link>
            <Link href={"/shorten"}><button className='bg-red-500 px-2.5 py-1 rounded-lg cursor-pointer'>Try now</button></Link>
          </div>
        </div >
        <div className="relative">
          <Image alt="vector" src={"/vector1.jpg"} fill={true}/>
        </div>
      </div >
    </>
  );
}
