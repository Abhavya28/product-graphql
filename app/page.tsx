import Products from "@/componets/products";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-zinc-50 font-sans">
      <div>
       <Products />
      </div>
    </div>
  );
}
