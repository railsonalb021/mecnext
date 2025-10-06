import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t-2 text-white flex justify-center items-center border-blue-300 fixed w-full bottom-0 text-black p-4">
      <ul className="flex gap-4">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/about">About</Link>
        </li>
        <li>
          <Link href="/contact">Contact</Link>
        </li>
      </ul>
    </footer>
  )
}
