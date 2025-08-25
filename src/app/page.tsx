import Image from 'next/image'

export default function Home() {
  return (
    <div className="grid grid-cols-2 gap-60">
      <div className="flex justify-between items-center min-h-screen">
        <div className="pl-20">
          <Image
            src="/profile.jpg"
            alt="Profile Picture"
            width={300}
            height={200}
            className="rounded-full"
          />
        </div>
        <div>
          <h1 className="text-5xl bg-gradient-to-r from-blue-500 to-blue-950 bg-clip-text text-transparent font-monoton -mt-16">
            Railson Albino -
          </h1>
          <p className="text-xl font-monoton">- Front End Developer -</p>
        </div>
      </div>
    </div>
  )
}
