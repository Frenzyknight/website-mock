import Link from "next/link"

export default function NotFound() {
    return (
        <main className="h-screen w-full flex flex-col gap-6 justify-center items-center bg-custom-black">
            <h1 className="text-9xl font-extrabold text-white text-center tracking-widest">ERROR <br/> <span className="text-curious-blue">404</span></h1>
            <div className="text-white font-medium font-sora">
                Page Not Found
            </div>
            <button className="mt-5 py-4 px-8 rounded-2xl text-white bg-curious-blue">
              <Link href="/" className="text-lg font-semibold font-sora">
              Go Back
              </Link>
            </button>
        </main>
    )
}