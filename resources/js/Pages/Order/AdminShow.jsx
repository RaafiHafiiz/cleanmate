import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

import {
    Card,
    Input,
    Checkbox,
    Button,
    Typography,
    Textarea,
    Select,
    Option,
    Accordion,
    AccordionHeader,
    AccordionBody,
  } from "@material-tailwind/react";
import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';

export default function Create({ auth, session, order, cleaner }) {

    const [openAcc1, setOpenAcc1] = useState(true);
    
    const handleOpenAcc1 = () => setOpenAcc1((cur) => !cur);

    const { data, setData, get, post, processing} = useForm({
        _method:'put',
        id_cleaner: null,
        id_transaksi: order.transaksi.id
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('order.update', order.id));
    };

    const confirmAccCancel = (id) => {
        Swal.fire({
            title: 'Pengajuan Pembatalan',
            icon: 'warning',
            confirmButtonColor: "red",
            confirmButtonText: 'Ya',
            cancelButtonColor: "#3085d6",
            cancelButtonText: "Tidak",
            showCancelButton: true,
            text: 'Pengajuan pengembalian bisa dilakukan apabila terjadi sesuatu hal seperti ketelambatan lebih dari 15 menit, peristiwa diluar kendali (kecelakaan, bencana alam, dll), pekerjaan tidak selesai'
        }).then((result) => {
            if (result.isConfirmed) {
                get(route('order.acc-cancel', id))
            }
        })
    }
    
    useEffect(() => {
        if (session.error) {
            
            Swal.fire({
                title: 'Gagal',
                icon: 'error',
                confirmButtonColor: "#3085d6",
                text: session.error
            });
        }
        if (session.success) {
            Swal.fire({
                title: 'Berhasil',
                icon: 'success',
                confirmButtonColor: "#3085d6",
                text: session.success
            });
        }
    }, [session.error, session.success]);

    return (
        <DashboardLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard</h2>}
        >
            <Head title="Detail Pesanan" />

            <div>
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm">
                        <div className='p-8 px-12 flex flex-col gap-4'>
                            <h1 className='text-black font-bold text-2xl'>Detail Pesanan</h1>

                            <Card color="transparent" shadow={false}>
                                <form onSubmit={submit} className="mt-8 mb-2" encType='multipart/form-data'>
                                    <div className="mb-1 flex flex-col gap-6 w-full">
                                        <Accordion open={openAcc1}>
                                            <AccordionHeader onClick={handleOpenAcc1}>Keterangan Pesanan</AccordionHeader>
                                            <AccordionBody className="mb-1 flex flex-col gap-6 w-full">
                                            <div className='flex gap-6 w-full'>
                                                <div className='flex flex-col w-60 gap-4'>
                                                    <Typography variant="h6" color="blue-gray">
                                                        Pemesan
                                                    </Typography>
                                                    <Input
                                                        size="lg"
                                                        disabled
                                                        className="border-none focus:border-none shadow-md"
                                                        labelProps={{
                                                        className: "before:content-none after:content-none",
                                                        }}
                                                        value={order.user.name}
                                                    />
                                                </div>
                                                <div className='flex flex-col w-60 gap-4'>
                                                    <Typography variant="h6" color="blue-gray">
                                                        No. Telp
                                                    </Typography>
                                                    <Input
                                                        size="lg"
                                                        disabled
                                                        className="border-none focus:border-none shadow-md"
                                                        labelProps={{
                                                        className: "before:content-none after:content-none",
                                                        }}
                                                        value={order.user.phone}
                                                    />
                                                </div>
                                                <div className='flex flex-col w-60 gap-4'>
                                                    <Typography variant="h6" color="blue-gray">
                                                        Tanggal / Waktu Pelaksanaan
                                                    </Typography>
                                                    <Input
                                                        size="lg"
                                                        type='text'
                                                        disabled
                                                        className="border-none focus:border-none shadow-md"
                                                        labelProps={{
                                                        className: "before:content-none after:content-none",
                                                        }}
                                                        value={`${order.tanggal} / ${order.order_time[0].waktu.nama.substring(0, 5)} WIB`}
                                                    />
                                                </div>
                                            </div>
                                            <div className='flex gap-6 w-full'>
                                                <div className='flex flex-col w-60 gap-4'>
                                                    <Typography variant="h6" color="blue-gray">
                                                        Layanan
                                                    </Typography>
                                                    <Input
                                                        size="lg"
                                                        disabled
                                                        className="border-none focus:border-none shadow-md"
                                                        labelProps={{
                                                        className: "before:content-none after:content-none",
                                                        }}
                                                        value={order.layanan.nama}
                                                    />
                                                </div>
                                                <div className='flex flex-col w-60 gap-4'>
                                                    <Typography variant="h6" color="blue-gray">
                                                        Kota
                                                    </Typography>
                                                    <Input
                                                        size="lg"
                                                        disabled
                                                        className="border-none focus:border-none shadow-md"
                                                        labelProps={{
                                                        className: "before:content-none after:content-none",
                                                        }}
                                                        value={order.kota.nama}
                                                    />
                                                </div>
                                                <div className='flex flex-col w-60 gap-4'>
                                                    <Typography variant="h6" color="blue-gray">
                                                        Durasi/Item
                                                    </Typography>
                                                    <Input
                                                        size="lg"
                                                        type='text'
                                                        disabled
                                                        className="border-none focus:border-none shadow-md"
                                                        labelProps={{
                                                        className: "before:content-none after:content-none",
                                                        }}
                                                        value={order.jumlah_item ? order.jumlah_item + ' Item' : order.order_time.length + ' Jam'}
                                                    />
                                                </div>
                                            </div>

                                            <div className='flex gap-6 w-full'>
                                                <div className='flex flex-col w-60 gap-4'>
                                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
                                                        Nominal Bayar
                                                    </Typography>
                                                    <Input
                                                        size="lg"
                                                        disabled
                                                        className="border-none focus:border-none shadow-md"
                                                        labelProps={{
                                                        className: "before:content-none after:content-none",
                                                        }}
                                                        value={`Rp. ${order.total_bayar}`}
                                                    />
                                                </div>
                                                <div className='flex flex-col w-60 gap-4'>
                                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
                                                        Status
                                                    </Typography>
                                                    <Input
                                                        size="lg"
                                                        disabled
                                                        className="border-none focus:border-none shadow-md"
                                                        labelProps={{
                                                        className: "before:content-none after:content-none",
                                                        }}
                                                        value={order.transaksi ? order.transaksi.status : 'Belum Bayar'}
                                                    />
                                                </div>
                                                <div className='flex flex-col w-60 gap-4'>
                                                    {
                                                        order.cleaner ?
                                                        <>
                                                            <Typography variant="h6" color="blue-gray" className="-mb-3">
                                                                Cleaner
                                                            </Typography>
                                                            <Input
                                                                size="lg"
                                                                disabled
                                                                className="border-none focus:border-none shadow-md"
                                                                labelProps={{
                                                                className: "before:content-none after:content-none",
                                                                }}
                                                                value={order.cleaner.name}
                                                            />
                                                        </>
                                                        :
                                                        ''
                                                    }
                                                    
                                                </div>
                                            </div>
                                            <div className='flex flex-col gap-6 w-96'>
                                                <Typography variant="h6" color="blue-gray">
                                                    Alamat
                                                </Typography>
                                                <Textarea
                                                    size="lg"
                                                    disabled
                                                    placeholder="Alamat anda..."
                                                    className="border-none focus:border-none shadow-md"
                                                    labelProps={{
                                                    className: "before:content-none after:content-none",
                                                    }}
                                                    value={order.alamat}
                                                ></Textarea>
                                            </div>
                                            </AccordionBody>
                                        </Accordion>
                                        

                                        <div className='flex flex-col gap-6 w-96'>
                                            <Typography variant="h6" color="blue-gray">
                                                Bukti Bayar
                                            </Typography>
                                            <img src={`/images/transaksi/${order.transaksi.bukti_bayar}`}/>
                                        </div>
                                        
                                
                                    </div>
                                    {
                                        order.transaksi.status === 'Pengajuan Batal'?
                                            <Button disabled={processing} onClick={e => confirmAccCancel(order.id)} className="mt-6 font-medium text-white bg-red-500 w-96">
                                                Setujui Pembatalan
                                            </Button>
                                        :
                                        ''
                                    }
                                    
                                </form>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
