import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import DashboardLayout from '@/Layouts/DashboardLayout';
import LandingLayout from '@/Layouts/LandingLayout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

import {
    Card,
    Checkbox,
    Button,
    Typography,
    Textarea,
    Input,
    Select,
    Option,
  } from "@material-tailwind/react";
import { useEffect } from 'react';
import Swal from 'sweetalert2';

export default function Show({ auth, order, session, metode }) {

    const { data, setData, post, get, delete : destroy, processing} = useForm({
        id_metode: null,
        id_order: order.id,
        bukti_bayar: null
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('transaksi.store'));
    };

    const confirmCancel = (id) => {
        Swal.fire({
            title: 'Batalkan Pesanan',
            icon: 'warning',
            confirmButtonColor: "red",
            confirmButtonText: 'Ya',
            cancelButtonColor: "#3085d6",
            cancelButtonText: "Tidak",
            showCancelButton: true,
            text: 'Apa anda yakin?'
        }).then((result) => {
            if (result.isConfirmed) {
                destroy(route('order.destroy', order.id))
            }
        })

    }

    const confirmAddCancel = (id) => {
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
                get(route('order.add-cancel', order.id))
            }
        })

    }

    const confirmFinish = (id) => {
        Swal.fire({
            title: 'Selesaikan Pesanan',
            icon: 'warning',
            confirmButtonColor: "green",
            confirmButtonText: 'Ya',
            cancelButtonColor: "#3085d6",
            cancelButtonText: "Tidak",
            showCancelButton: true,
            text: 'Apa anda yakin?'
        }).then((result) => {
            if (result.isConfirmed) {
                get(route('order.finish', order.id))
            }
        })

    }


    useEffect(() => {
        if (session.error) {
            const { title, text, icon } = session.error;
            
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
        <LandingLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard</h2>}
        >
            <Head title="Pesan Sekarang" />

            <div>
                <div className="max-w-7xl mx-auto sm:px-6 sm:py-8 lg:px-8">
                    <div className=" overflow-hidden shadow-sm flex justify-center">
                        <div className='p-8 px-12 flex flex-col bg-white sm:w-1/2 items-center gap-4'>
                            <h1 className='text-rsk-blue font-bold text-2xl sm:text-4xl'>Detail Pesanan</h1>

                            <Card color="transparent" shadow={false}>
                                <form onSubmit={submit} className="mt-8 mb-2 w-80 max-w-screen-lg sm:w-96" encType='multipart/form-data'>
                                    <div className="mb-1 flex flex-col gap-6">
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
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
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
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
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
                                        Tanggal / Waktu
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
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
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
                                        value= {order.jumlah_item ? order.jumlah_item + ' Item' : order.order_time.length + ' Jam'}
                                    />
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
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
                                    {
                                        order.cleaner?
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
                                            <Typography variant="h6" color="blue-gray" className="-mb-3">
                                               No. Telp Cleaner
                                            </Typography>
                                            <Input
                                                size="lg"
                                                disabled
                                                className="border-none focus:border-none shadow-md"
                                                labelProps={{
                                                className: "before:content-none after:content-none",
                                                }}
                                                value={order.cleaner.phone}
                                            />
                                        </>
                                        :
                                        ''
                                    }
                                    
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
                                        Total Harga
                                    </Typography>
                                    <Typography variant="h2" color="blue" className="-mb-3">
                                        Rp. {order.total_bayar}
                                    </Typography>
                                    
                                    {
                                        order.transaksi ?
                                        ''
                                        :
                                        <Button onClick={e => confirmCancel(e)} className='mt-4 bg-red-500'>
                                            Batalkan Pesanan
                                        </Button>
                                    }
                                    {
                                        order.transaksi?
                                        order.transaksi.status === 'Dalam Proses' ?
                                        <Button onClick={e => confirmAddCancel(e)} className='mt-4 bg-red-500'>
                                            Ajukan Pembatalan
                                        </Button>
                                        :
                                        ''
                                        :
                                        ''
                                    }
                                    {
                                        auth.user.role === 'cleaner' && order.transaksi.status === 'Dalam Proses' ?
                                        <Button onClick={e => confirmFinish(e)} className='mt-4 bg-blue-500'>
                                            Selesaikan Pesanan
                                        </Button>
                                        :
                                        ''
                                    }

                                    </div>
                                </form>
                            </Card>

                            {
                                order.transaksi ? 
                                ''
                                :
                                <>
                                    <div className='w-full border border-black'></div>      

                                    <h1 className='text-rsk-blue font-bold text-lg sm:text-2xl'>Pembayaran</h1>

                                    <Card color="transparent" shadow={false}>
                                        <form onSubmit={submit} className="mt-2 mb-2 w-80 max-w-screen-lg sm:w-96" encType='multipart/form-data'>
                                            <div className="mb-1 flex flex-col gap-6">
                                            <Typography variant="h6" color="blue-gray" className="-mb-3">
                                                Pilih Metode Pembayaran
                                            </Typography>
                                            <Select
                                                size="lg"
                                                className="border-none focus:border-none shadow-md"
                                                labelProps={{
                                                className: "before:content-none after:content-none",
                                                }}
                                                onChange={(e) => {setData('id_metode', e)}}
                                            >
                                                {
                                                    metode?
                                                    metode.map((val)=>{
                                                        return(
                                                            <Option value={`${val.id}`} >{val.metode}</Option>
                                                        )
                                                    })
                                                    :
                                                    ''
                                                }
                                            </Select>
                                            {
                                                data.id_metode ?
                                                
                                                    metode.map((val)=>{
                                                        if(val.id == data.id_metode){
                                                            return(
                                                            <div className='flex-col flex gap-2 w-full'>
                                                                <div className='flex gap-2'>
                                                                    <Typography variant="h6" color="blue-gray">
                                                                        Atas Nama
                                                                    </Typography>
                                                                    <Typography variant="h6" color="blue-gray">
                                                                        :
                                                                    </Typography>
                                                                    <Typography variant="h6" color="blue-gray">
                                                                        {val.nama_rek}
                                                                    </Typography>
                                                                </div>
                                                                <div className='flex gap-2'>
                                                                    <Typography variant="h6" color="blue-gray">
                                                                        No. Rekening 
                                                                    </Typography>
                                                                    <Typography variant="h6" color="blue-gray" >
                                                                        :
                                                                    </Typography>
                                                                    <Typography variant="h6" color="blue-gray">
                                                                        {val.no_rek}
                                                                    </Typography>
                                                                </div>
                                                                <div className='flex gap-2'>
                                                                    {
                                                                        val.gambar ?
                                                                        <img src={`/images/metode/${val.gambar}`} className='w-full'/>
                                                                        :
                                                                        ''
                                                                    }
                                                                </div>
                                                            </div>
                                                            )
                                                        }
                                                    })
                                                :
                                                ''
                                            }
                                            <Typography variant="h6" color="blue-gray" className="-mb-3">
                                                Bukti Bayar
                                            </Typography>
                                            <Input
                                                size="lg"
                                                type='file'
                                                name='image'
                                                className="border-none focus:border-none shadow-md"
                                                labelProps={{
                                                className: "before:content-none after:content-none",
                                                }}
                                                onChange={(e) => setData('bukti_bayar', e.target.files[0])}
                                            />
                                            

                                            </div>
                                            
                                            <Button disabled={processing} type='submit' className="mt-6 font-medium text-white bg-rsk-blue w-full">
                                                Bayar
                                            </Button>
                                        </form>
                                    </Card>
                                </>
                            }
                            
                            
                        </div>
                    </div>
                </div>
            </div>
        </LandingLayout>
    );
}
