import LandingLayout from "@/Layouts/LandingLayout";
import { Head } from "@inertiajs/react";
import { useEffect } from "react";
import Swal from "sweetalert2";
import Carousels from "./Carousels";
import Layanan from "./Layanan";
import About from "./About";

export default function Landing ({auth, user, session, layanan}){
    useEffect(() => {
        if (session.success) {
            Swal.fire({
                title: 'Success',
                icon: 'success',
                confirmButtonColor: "#3085d6",
                text: session.success
            });
        }
        if (session.error) {
            const { title, text, icon } = session.error;
            
            Swal.fire({
                title: 'Fail',
                icon: 'error',
                confirmButtonColor: "#3085d6",
                text: session.error
            });
        }
    }, [session.success, session.error]);

    return (
        
        <LandingLayout
            user={auth.user}
            layanan={layanan}
        >
            <Head title="Landing" />

            <Carousels />

            <Layanan layanan={layanan}/>

            <About />

        </LandingLayout>
    );
}