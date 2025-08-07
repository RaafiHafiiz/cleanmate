import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import Swal from 'sweetalert2';
import { Card, IconButton, Tooltip, Typography } from "@material-tailwind/react";
import { EyeIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/solid';
import LandingLayout from '@/Layouts/LandingLayout';
import { ArrowRightIcon } from '@heroicons/react/24/outline';


export default function UserIndex({ auth, session, order }) {

    const { delete: destroy } = useForm()
    const TABLE_HEAD = ["Layanan", "Durasi/Item", "Tanggal/Waktu","Alamat", "Kota", "Total Harga", "Status", "Action"];
 
    const TABLE_ROWS = order;

    useEffect(() => {
        if (session.success) {
            Swal.fire({
                title: 'Success',
                icon: 'success',
                confirmButtonColor: "#3085d6",
                text: session.success
            });
        }
    }, [session.success]);

    return (
        <DashboardLayout
            user={auth.user}
        >
            <Head title="Pesanan Hari Ini" />

            <div className='pb-20'>
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm">
                        <div className='p-8 px-12 flex flex-col gap-8'>
                            <h1 className='text-rsk-blue font-bold text-2xl sm:text-4xl text-center'>Pesanan Hari Ini</h1>                       

                            <Card className="h-full w-full overflow-scroll">
                                <table className="w-full min-w-max table-auto text-left">
                                    <thead>
                                    <tr>
                                        {TABLE_HEAD.map((head) => (
                                        <th key={head} className="border-b border-blue-gray-100 bg-blue-gray-50 p-4">
                                            <Typography
                                            variant="small"
                                            color="blue-gray"
                                            className="font-normal leading-none opacity-70"
                                            >
                                            {head}
                                            </Typography>
                                        </th>
                                        ))}
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {TABLE_ROWS.reverse().map(({ layanan, order_time, jumlah_item, kota, total_bayar, tanggal, alamat, transaksi, id }, index) => {
                                        const isLast = index === TABLE_ROWS.length - 1;
                                        const classes = isLast ? "p-4" : "p-4 border-b border-blue-gray-50";
                            
                                        return (
                                        <tr key={id}>
                                            <td className={classes}>
                                            <Typography variant="small" color="blue-gray" className="font-normal">
                                                {layanan.nama}
                                            </Typography>
                                            </td>
                                            <td className={`${classes} bg-blue-gray-50/50`}>
                                            <Typography variant="small" color="blue-gray" className="font-normal">
                                                {jumlah_item ? jumlah_item + ' Item' : order_time.length + ' Jam'}
                                            </Typography>
                                            </td>
                                            <td className={classes}>
                                            <Typography variant="small" color="blue-gray" className="font-normal">
                                                {tanggal} / {order_time[0].waktu.nama.substring(0, 5)} WIB
                                            </Typography>
                                            </td>
                                            <td className={`${classes} bg-blue-gray-50/50`}>
                                            <Typography variant="small" color="blue-gray" className="font-normal">
                                                {alamat}
                                            </Typography>
                                            </td>
                                            <td className={classes}>
                                            <Typography variant="small" color="blue-gray" className="font-normal">
                                                {kota.nama}
                                            </Typography>
                                            </td>
                                            <td className={`${classes} bg-blue-gray-50/50`}>
                                            <Typography variant="small" color="blue-gray" className="font-normal">
                                                {total_bayar}
                                            </Typography>
                                            </td>
                                            <td className={classes}>
                                            <Typography variant="small" color="blue-gray" className="font-normal">
                                                {transaksi ? transaksi.status : 'Belum Dibayar'}
                                            </Typography>
                                            </td>
                                            <td className={`${classes} bg-blue-gray-50/50`}>
                                                {
                                                    transaksi ?
                                                        transaksi.status === 'Sudah Bayar' ?
                                                        <Tooltip content="Proses Pesanan">
                                                            <Link href={route('order.edit', id)}>
                                                                <IconButton variant="text">
                                                                    <ArrowRightIcon color='green' className="h-4 w-4" />
                                                                </IconButton>
                                                            </Link>
                                                        </Tooltip>
                                                        :
                                                        transaksi.status === 'Dalam Proses' || transaksi.status === 'Pengajuan Batal' || transaksi.status === 'Dibatalkan' ?
                                                        <Tooltip content="Detail Pesanan">
                                                            <Link href={route('order.admin-show', id)}>
                                                                <IconButton variant="text">
                                                                    <EyeIcon className="h-4 w-4" />
                                                                </IconButton>
                                                            </Link>
                                                        </Tooltip>
                                                        :
                                                        ''
                                                    :

                                                    ''
                                                }
                                                
                                            </td>
                                        </tr>
                                        );
                                    })}
                                    </tbody>
                                </table>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
