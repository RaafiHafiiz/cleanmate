import { ClockIcon, MagnifyingGlassCircleIcon, PowerIcon, QueueListIcon, SparklesIcon, UserCircleIcon, UserGroupIcon, WalletIcon } from "@heroicons/react/24/outline";
import { Link } from "@inertiajs/react";
import { Card, List, ListItem, ListItemPrefix, Typography } from "@material-tailwind/react";

export default function Sidebar({user}){
    return(
        <Card className="h-[calc(100vh-8rem)] rounded-none w-full max-w-[20rem] p-4 shadow-xl shadow-blue-gray-900/5 my-4">
        <List>
        {
            user.role === 'admin' ?
            <>
                <Link href={route('pengguna.index')}>
                    <ListItem className={route().current('pengguna.index') || route().current('pengguna.create') ? 'bg-gray-200' : ''}>
                        <ListItemPrefix>
                        <UserGroupIcon className="h-5 w-5" />
                        </ListItemPrefix>
                            Akun Pengguna
                    </ListItem>
                </Link>

                <Link href={route('metode-bayar.index')}>
                    <ListItem className={route().current('metode-bayar.index') || route().current('metode-bayar.create') ? 'bg-gray-200' : ''}>
                        <ListItemPrefix>
                        <WalletIcon className="h-5 w-5" />
                        </ListItemPrefix>
                            Metode Pembayaran
                    </ListItem>
                </Link>

                <Link href={route('layanan.index')}>
                    <ListItem className={route().current('layanan.index') || route().current('layanan.create') || route().current('layanan.edit') ? 'bg-gray-200' : ''}>
                        <ListItemPrefix>
                        <SparklesIcon className="h-5 w-5" />
                        </ListItemPrefix>
                            Layanan
                    </ListItem>
                </Link>

                <Link href={route('jam.index')}>
                    <ListItem className={route().current('jam.index') ? 'bg-gray-200' : ''}>
                        <ListItemPrefix>
                        <ClockIcon className="h-5 w-5" />
                        </ListItemPrefix>
                            Jam Operasional
                    </ListItem>
                </Link>
                
                <Link href={route('order.today-index')}>
                    <ListItem className={route().current('order.today-index') || route().current('order.edit')  ? 'bg-gray-200' : ''}>
                        <ListItemPrefix>
                        <QueueListIcon className="h-5 w-5" />
                        </ListItemPrefix>
                            Order
                    </ListItem>
                </Link>
                
                <Link href={route('order.admin-index')}>
                    <ListItem className={route().current('order.admin-index')  ? 'bg-gray-200' : ''}>
                        <ListItemPrefix>
                        <MagnifyingGlassCircleIcon className="h-5 w-5" />
                        </ListItemPrefix>
                            Riwayat Order
                    </ListItem>
                </Link>

            </>
            : 

            ''
        }
          
            <Link href={route('profile.edit')}>
                <ListItem  className={route().current('profile.edit') ? 'bg-gray-200' : ''}>
                    <ListItemPrefix>
                    <UserCircleIcon className="h-5 w-5" />
                    </ListItemPrefix>
                        Profile
                </ListItem>
            </Link>
            <Link method="post" href={route('logout')}>
                <ListItem>
                    <ListItemPrefix>
                    <PowerIcon className="h-5 w-5" />
                    </ListItemPrefix>
                        Logout
                </ListItem>
            </Link>
        </List>
      </Card>
    )
}