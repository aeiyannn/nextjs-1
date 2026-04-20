import Link from "next/link";
export default function Home() {
  return (
    <div>
  <div className="text-green-900 bg-amber-300 text-3xl font-bold">
    Hello this is a First Next js project
  </div>
  <Link href={"/home"}>
     <button className="bg-green-500  text-white px-4 py-2 rounded-2xl">Navigate to Home</button>
  </Link>
  <Link href={"/about"}>
    <button className="bg-blue-500  text-white px-4 py-2 rounded-2xl">Navigate to About</button>
  </Link>
    </div>
  );
}
