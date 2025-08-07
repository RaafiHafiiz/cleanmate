import { Link } from "@inertiajs/react";
import { Carousel } from "@material-tailwind/react";

export default function Carousels(){
    return(
        <div className="bg-hero-img py-24 pb-80 bg-cover bg-center bg-no-repeat flex justify-center items-center flex-col">
            <h2 className="text-5xl text-white">PROFESSIONAL</h2>
            <h2 className="text-8xl text-rsk-dark-blue font-bold">CLEANING SERVICES</h2>
            <p className="text-center text-2xl text-rsk-dark-blue">Sentuhan Ahli, Rumah Bebas Debu <br/>Hanya dengan CleanMate!</p>
            <Link href={route('order.create')} className="bg-rsk-dark-blue p-4 px-8 mt-6 text-white border-2 border-rsk-dark-blue hover:bg-white hover:text-rsk-dark-blue">Pesan Sekarang!</Link>
        </div>
    )
}