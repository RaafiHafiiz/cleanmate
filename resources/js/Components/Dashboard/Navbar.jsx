export default function Navbar(){
    return(
        <header className="sticky top-0 bg-white py-8 px-12 shadow-lg z-50 flex gap-2 items-center">
            <a href="/" className="-m-1.5 p-1.5">
                <span className="sr-only">CV. Resik Langgeng Sejahtra</span>
                <img className="h-16 w-auto" src="/images/app-logo.png" alt="" />
            </a>
        </header>
    )
}