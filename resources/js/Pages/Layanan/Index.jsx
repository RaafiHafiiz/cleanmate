import DashboardLayout from "@/Layouts/DashboardLayout";
import { PencilIcon, TrashIcon } from "@heroicons/react/24/outline";
import { Head, Link, useForm } from "@inertiajs/react";
import { Card, IconButton, Tooltip, Typography } from "@material-tailwind/react";
import { useEffect } from "react";
import Swal from "sweetalert2";

export default function Index({ layanan, session, user, auth }){
    const { delete: destroy } = useForm()

    const TABLE_HEAD = ["Nama", "Harga", "Satuan", "Detail","Gambar", "Action"];
 
    const TABLE_ROWS = layanan;

    useEffect(() => {
        if (session.success) {
            Swal.fire({
                title: 'Berhasil',
                icon: 'success',
                confirmButtonColor: "#3085d6",
                text: session.success
            });
        }
    }, [session.success]);

    const confirmDelete = (id) => {
        Swal.fire({
            title: 'Hapus Item',
            icon: 'warning',
            confirmButtonColor: "red",
            confirmButtonText: 'Delete',
            cancelButtonColor: "#3085d6",
            showCancelButton: true,
            text: 'Apa anda yakin?'
        }).then((result) => {
            if (result.isConfirmed) {
                destroy(`layanan/${id}`)
            }
        })

    }
    return(
        <DashboardLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard</h2>}
        >
            <Head title="Layanan" />

            <div>
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm">
                        <div className='p-8 px-12 flex flex-col gap-4'>
                            <h1 className='text-black font-bold text-2xl'>Daftar Layanan CleanMate</h1>

                            <Link href={route('layanan.create')} className='bg-rsk-blue rounded-md p-2 mt-6 px-4 text-center w-40 text-white hover:bg-blue-500'>Tambah Layanan</Link>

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
                                    {TABLE_ROWS.map(({ nama, harga, detail, satuan, gambar, id }, index) => {
                                        const isLast = index === TABLE_ROWS.length - 1;
                                        const classes = isLast ? "p-4" : "p-4 border-b border-blue-gray-50";
                            
                                        return (
                                        <tr key={id}>
                                            <td className={classes}>
                                            <Typography variant="small" color="blue-gray" className="font-normal">
                                                {nama}
                                            </Typography>
                                            </td>
                                            <td className={`${classes} bg-blue-gray-50/50`}>
                                            <Typography variant="small" color="blue-gray" className="font-normal">
                                                {harga}
                                            </Typography>
                                            </td>
                                            <td className={`${classes} bg-blue-gray-50/50`}>
                                            <Typography variant="small" color="blue-gray" className="font-normal">
                                                {satuan}
                                            </Typography>
                                            </td>
                                            <td className={`${classes} w-96 text-wrap `}>
                                            <Typography variant="small" color="blue-gray" className="font-normal">
                                                {detail}
                                            </Typography>
                                            </td>
                                            <td className={`${classes} bg-blue-gray-50/50`}>
                                            <Typography variant="small" color="blue-gray" className="font-normal">
                                                <img src={`/images/layanan/${gambar}`} className='max-w-60'/>
                                            </Typography>
                                            </td>
                                            <td className={`${classes}`}>
                                                <Tooltip content="Ubah Layanan">
                                                    <IconButton variant="text">
                                                        <Link href={route('layanan.edit', id)}>
                                                            <PencilIcon className="h-4 w-4" />
                                                        </Link>
                                                    </IconButton>
                                                </Tooltip>
                                                <Tooltip content="Hapus Layanan">
                                                    <IconButton variant="text">
                                                        <TrashIcon color='red' className="h-4 w-4" onClick={e => confirmDelete(id)}/>
                                                    </IconButton>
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
    )
}