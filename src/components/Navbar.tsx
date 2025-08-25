import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="bg-black flex justify-between items-center font-monoton text-white p-5 border-b-2 border-white">
      <div className="hover:text-gray-400 cursor-pointer ease-in-out duration-300 transition-all">
        MecNext
      </div>
      <div className="pr-5">
        <ul className="flex gap-4">
          <li>
            <Link
              className="hover:text-gray-400 cursor-pointer ease-in-out duration-300 transition-all"
              href="/"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              className="hover:text-gray-400 cursor-pointer ease-in-out duration-300 transition-all"
              href="/about"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              className="hover:text-gray-400 cursor-pointer ease-in-out duration-300 transition-all"
              href="/contact"
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}
