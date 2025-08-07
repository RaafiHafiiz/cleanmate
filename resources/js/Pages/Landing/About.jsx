export default function About(){
    return(
        <div class="bg-white px-2 py-10">

            <div id="about" class="mx-auto max-w-6xl flex flex-col items-center">
                <h2 class="text-center font-display text-rsk-blue rounded-full p-4 text-3xl font-bold tracking-tight md:text-6xl">
                Tentang Kami
                </h2>
                <ul class="mt-16 grid grid-cols-1 gap-6 text-center text-slate-700 md:grid-cols-3">
                <li class="rounded-xl bg-rsk-blue px-6 py-8 shadow-sm flex flex-col items-center">

                    <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" viewBox="0 0 24 24"><path fill="white" d="M8 18h8v-2H8zm0-4h8v-2H8zm-2 8q-.825 0-1.412-.587T4 20V4q0-.825.588-1.412T6 2h8l6 6v12q0 .825-.587 1.413T18 22zm7-13V4H6v16h12V9zM6 4v5zv16z"/></svg>
                    <h3 class="my-3 font-display text-white font-medium">Deskripsi</h3>
                    <p class="mt-1.5 text-sm leading-6 text-justify text-white">
                    CV Resik Langgeng Sejahtra berdiri pada tahun 2019 yang beralamat di Jalan Griya Persada blok A.1 no.1 RT 011/014 Tambun, Bekasi merupakan sebuah perusahaan yang berawal bergerak dalam bidang jasa kebersihan yang bekerja sama dengan kantor, klinik, hotel, dan lain-lain. Kemudian pengembangan layanan baru, yaitu home cleaning yang diberi nama CleanMate. 
                    </p>

                </li>
                <li class="rounded-xl bg-rsk-blue px-6 py-8 shadow-sm flex flex-col items-center">

                    <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" viewBox="0 0 24 24"><g fill="white"><path d="M10.243 16.314L6 12.07l1.414-1.414l2.829 2.828l5.656-5.657l1.415 1.415z"/><path fill-rule="evenodd" d="M1 12C1 5.925 5.925 1 12 1s11 4.925 11 11s-4.925 11-11 11S1 18.075 1 12m11 9a9 9 0 1 1 0-18a9 9 0 0 1 0 18" clip-rule="evenodd"/></g></svg>
                    <h3 class="my-3 font-display text-white font-medium">Visi</h3>
                    <p class="mt-1.5 text-sm leading-6 text-justify text-white">
                    Menjadi perusahaan yang terpercaya dalam bidang industri jasa kebersihan dengan komitmen untuk selalu tumbuh berkembang secara konsisten serta memberi pelayanan yang prima.
                    </p>

                </li>
                <li class="rounded-xl bg-rsk-blue px-6 py-8 shadow-sm flex flex-col items-center">

                    <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" viewBox="0 0 16 16"><path fill="white" d="M14 13v-1c0-.2 0-4.1-2.8-5.4C9 5.6 9 3.1 9 3V0H7v3c0 .1 0 2.6-2.2 3.6C2 7.9 2 11.8 2 12v1H0l3 3l3-3H4v-1s0-2.8 1.7-3.6c1.1-.5 1.8-1.3 2.3-2c.5.8 1.2 1.5 2.3 2C12 9.2 12 12 12 12v1h-2l3 3l3-3z"/></svg>
                    <h3 class="my-3 font-display text-white font-medium">Misi</h3>
                    <p class="mt-1.5 text-sm leading-6 text-justify text-white">
                    <ul className="list-disc">
                        <li>Membangun dan menjaga kerjasama yang profesional, unggul, dan kompeten.</li>
                        <li>Melakukan pengembangan terus menerus untuk meningkatkan optimalitas kerja dan nilai pelayan yang mampu bersaing dalam industri jasa kebersihan.</li>
                        <li>Mengutamakan pencapaian kualitas kerja yang sesuai dengan harapan dan kebutuhan mitra/client.</li>
                    </ul>
                    </p>

                </li>
                
                </ul>
            </div>
        </div>

    )
}