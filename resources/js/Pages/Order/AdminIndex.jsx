import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { useEffect, useRef } from 'react';
import Swal from 'sweetalert2';
import { Card, IconButton, Tooltip, Typography, Select, Option, Button } from "@material-tailwind/react";
import { EyeIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/solid';
import LandingLayout from '@/Layouts/LandingLayout';
import { Axios } from 'axios';
import { useDownloadExcel } from 'react-export-table-to-excel';


export default function UserIndex({ auth, session, order, param }) {

    const { delete: destroy } = useForm()
    const TABLE_HEAD = ["Layanan", "Durasi/Item", "Tanggal/Waktu","Alamat", "Kota", "Total Harga", "Status", "Action"];
    const TABLE_HEAD_EXPORT = ["Layanan", "Durasi/Item", "Tanggal/Waktu","Alamat", "Kota", "Total Harga", "Status"];
 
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

    const changeFilter = async(month) =>{
        try{
            const response =  router.get(`/order-month/?month=${month}`)
        }catch(e){

        }
    }

    const tableRef = useRef(null);

    const { onDownload } = useDownloadExcel({
        currentTableRef: tableRef.current,
        filename: 'Laporan Bulanan',
        sheet: 'Laporan'
    })

    return (
        <DashboardLayout
            user={auth.user}
        >
            <Head title="Semua Pesanan" />

            <div className='pb-20'>
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm pb-36">
                        <div className='p-8 px-12 flex flex-col gap-8'>
                            <h1 className='text-rsk-blue font-bold text-2xl sm:text-4xl text-center'>Semua Pesanan</h1>  

                            <div className='flex gap-2'>
                                <div className='w-60'>
                                    <Select
                                        variant='outlined'
                                        size="lg"
                                        value={param ? `${param}` : '0'}
                                        label='Pilih Bulan'
                                        onChange={e => changeFilter(e)}
                                    >
                                        <Option value="0">Semua Bulan</Option>
                                        <Option value="1">Januari</Option>
                                        <Option value="2">Februari</Option>
                                        <Option value="3">Maret</Option>
                                        <Option value="4">April</Option>
                                        <Option value="5">Mei</Option>
                                        <Option value="6">Juni</Option>
                                        <Option value="7">Juli</Option>
                                        <Option value="8">Agustus</Option>
                                        <Option value="9">September</Option>
                                        <Option value="10">Oktober</Option>
                                        <Option value="11">November</Option>
                                        <Option value="12">Desember</Option>
                                    </Select>
                                </div>
                                    
                                    <Button onClick={onDownload} color='green'>
                                        Print Excel
                                    </Button>
                            </div>                     

                            <Card className="h-full w-full overflow-scroll">
                                <table className="w-full min-w-max table-auto text-left hidden" ref={tableRef}>
                                    <thead>
                                    <tr>
                                        {TABLE_HEAD_EXPORT.map((head) => (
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
                                    {TABLE_ROWS.reverse().map(({ layanan, order_time, kota, jumlah_item, total_bayar, tanggal, alamat, transaksi, id }, index) => {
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
                                        </tr>
                                        );
                                    })}
                                    </tbody>
                                </table>
                                <table className="w-full min-w-max table-auto text-left" >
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
                                                <Tooltip content="Detail Pesanan">
                                                    <Link href={route('order.admin-show', id)}>
                                                        <IconButton variant="text">
                                                            <EyeIcon className="h-4 w-4" />
                                                        </IconButton>
                                                    </Link>
                                                </Tooltip>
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
