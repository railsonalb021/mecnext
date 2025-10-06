import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center font-monoton text-white p-5">
      <div className="hover:text-gray-400 text-xl font-sans italic cursor-pointer ease-in-out duration-300 transition-all">
        MecNext
      </div>
      <div className="pr-5">
        <ul className="flex gap-4">
          <li className="hover:text-gray-400 text-xl font-sans italic cursor-pointer ease-in-out duration-300 transition-all">
            <Link
              href="/"
            >
              Home
            </Link>
          </li>
          <li className="hover:text-gray-400 font-sans text-xl italic cursor-pointer ease-in-out duration-300 transition-all">
            <Link
              href="/about"
            >
              About
            </Link>
          </li>
          <li className="hover:text-gray-400 font-sans italic text-xl cursor-pointer ease-in-out duration-300 transition-all">
            <Link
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
