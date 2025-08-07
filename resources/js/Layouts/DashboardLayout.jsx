import ApplicationLogo from '@/Components/ApplicationLogo';
import Navbar from '@/Components/Dashboard/Navbar';
import Sidebar from '@/Components/Dashboard/Sidebar';
import { Link } from '@inertiajs/react';

export default function DashboardLayout({ user, children }) {
    return (
        
        <div className="App has-bg-image dashboard-bg min-h-[100vh]" style={{ backgroundImage: `url(/images/bg-app.png)` }}>
            <Navbar user={user} />

            <div className='hidden sm:block fixed left-5'>
                <Sidebar user={user} />
            </div>

            <div className='sm:pl-[17rem] py-4'>
                {children}
            </div>
            
        </div>
    );
}
