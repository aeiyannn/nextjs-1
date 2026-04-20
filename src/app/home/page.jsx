import Link from "next/link"
export default function page() {
  return (
    <>
    <div>Home</div>
   <Link href={"/"}>
     <button className="bg-green-500  text-white px-4 py-2 rounded-2xl">Navigate to main Page</button>
  </Link>
  </>
  )
}
