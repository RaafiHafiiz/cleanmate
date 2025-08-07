import DashboardLayout from "@/Layouts/DashboardLayout";
import { PencilIcon, TrashIcon, XMarkIcon, CheckIcon } from "@heroicons/react/24/outline";
import { Head, Link, useForm } from "@inertiajs/react";
import { Card, IconButton, Tooltip, Typography } from "@material-tailwind/react";
import { useEffect } from "react";
import Swal from "sweetalert2";

export default function Index({ waktu, session, user, auth }){
    const { delete: destroy, get } = useForm()

    const TABLE_HEAD = ["Waktu", "Keterangan", "Action"];
 
    const TABLE_ROWS = waktu;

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

    const confirmEnable = (id) => {
        Swal.fire({
            title: 'Buka Jam Operasional',
            icon: 'warning',
            confirmButtonColor: "green",
            confirmButtonText: 'Ya',
            cancelButtonColor: "#3085d6",
            cancelButtonText: 'Tidak',
            showCancelButton: true,
            text: 'Apa anda yakin?'
        }).then((result) => {
            if (result.isConfirmed) {
                get(route('jam.enable', id))
            }
        })

    }

    const confirmDisable = (id) => {
        Swal.fire({
            title: 'Tutup Jam Operasional',
            icon: 'warning',
            confirmButtonColor: "green",
            confirmButtonText: 'Ya',
            cancelButtonColor: "#3085d6",
            cancelButtonText: 'Tidak',
            showCancelButton: true,
            text: 'Apa anda yakin?'
        }).then((result) => {
            if (result.isConfirmed) {
                get(route('jam.disable', id))
            }
        })

    }

    return(
        <DashboardLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard</h2>}
        >
            <Head title="Jam Operasional" />

            <div>
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm">
                        <div className='p-8 px-12 flex flex-col gap-4'>
                            <h1 className='text-black font-bold text-2xl'>Jam Operasional CleanMate</h1>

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
                                    {TABLE_ROWS.map(({ nama,available, id }, index) => {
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
                                                {available ? 'Tersedia' : 'Ditutup'}
                                            </Typography>
                                            </td>
                                            <td className={classes}>
                                                {
                                                    available ?
                                                        <Tooltip content="Tutup Jam">
                                                            <IconButton onClick={e => confirmDisable(id)} variant="text">
                                                                <Link>
                                                                    <XMarkIcon color="red" className="h-4 w-4" />
                                                                </Link>
                                                            </IconButton>
                                                        </Tooltip>
                                                        :
                                                        <Tooltip content="Buka Jam">
                                                            <IconButton onClick={e => confirmEnable(id)} variant="text">
                                                                <Link>
                                                                    <CheckIcon className="h-4 w-4" />
                                                                </Link>
                                                            </IconButton>
                                                        </Tooltip>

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
    )
}