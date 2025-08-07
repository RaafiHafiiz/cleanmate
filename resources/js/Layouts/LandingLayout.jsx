import ApplicationLogo from '@/Components/ApplicationLogo';
import Footer from '@/Components/Landing/Footer';
import Navbar from '@/Components/Landing/Navbar';
import { Link } from '@inertiajs/react';

export default function LandingLayout({ user, children, layanan }) {
    return (
        
        <div className="App" style={{ backgroundImage: `url(../images/bg-app.png)` }}>
            <Navbar user={user} layanan={layanan}/>

            <div>
                {children}
            </div>
            
            <Footer />
        </div>
    );
}
