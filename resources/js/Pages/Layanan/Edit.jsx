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
  } from "@material-tailwind/react";
import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';

export default function Create({ auth, session, layanan }) {

    const { data, setData, post, processing} = useForm({
        _method:'put',
        nama: layanan.nama,
        harga: layanan.harga,
        detail: layanan.detail,
        satuan: layanan.satuan,
        gambar: null
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('layanan.update', layanan.id));
    };

    useEffect(() => {
        if (session.error) {
            
            Swal.fire({
                title: 'Gagal',
                icon: 'error',
                confirmButtonColor: "#3085d6",
                text: session.error
            });
        }
    }, [session.error]);

    return (
        <DashboardLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard</h2>}
        >
            <Head title="Layanan" />

            <div>
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm">
                        <div className='p-8 px-12 flex flex-col gap-4'>
                            <h1 className='text-black font-bold text-2xl'>Ubah Layanan</h1>

                            <Card color="transparent" shadow={false}>
                                <form onSubmit={submit} className="mt-8 mb-2 w-80 max-w-screen-lg sm:w-96" encType='multipart/form-data'>
                                    <div className="mb-1 flex flex-col gap-6">
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
                                        Nama Layanan
                                    </Typography>
                                    <Input
                                        size="lg"
                                        placeholder="Nama layanan..."
                                        name='name'
                                        className="border-none focus:border-none shadow-md"
                                        labelProps={{
                                        className: "before:content-none after:content-none",
                                        }}
                                        onChange={(e) => setData('nama', e.target.value)}
                                        value={data.nama}
                                    />
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
                                        Satuan Harga
                                    </Typography>
                                    <Select
                                        size="lg"
                                        name='satuan'
                                        className="border-none focus:border-none shadow-md"
                                        labelProps={{
                                        className: "before:content-none after:content-none",
                                        }}
                                        value={data.satuan}
                                        onChange={(e) => setData('satuan', e)}
                                    >
                                        <Option value='m2'>Meter Persegi (m²)</Option>
                                        <Option value='item'>Item</Option>
                                        <Option value='jam'>Jam</Option>
                                    </Select>
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
                                        Harga Layanan
                                    </Typography>
                                    <Input
                                        size="lg"
                                        type='number'
                                        placeholder="Harga layanan..."
                                        name='price'
                                        className="border-none focus:border-none shadow-md"
                                        labelProps={{
                                        className: "before:content-none after:content-none",
                                        }}
                                        onChange={(e) => setData('harga', e.target.value)}
                                        value={data.harga}
                                    />
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
                                        Detail Layanan
                                    </Typography>
                                    <Textarea
                                        size="lg"
                                        placeholder="Detail layanan..."
                                        name='detail'
                                        className="border-none focus:border-none shadow-md"
                                        labelProps={{
                                        className: "before:content-none after:content-none",
                                        }}
                                        onChange={(e) => setData('detail', e.target.value)}
                                        value={data.detail}
                                    ></Textarea>
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
                                        Gambar Layanan
                                    </Typography>
                                    <Input
                                        size="lg"
                                        type='file'
                                        name='image'
                                        className="border-none focus:border-none shadow-md"
                                        labelProps={{
                                        className: "before:content-none after:content-none",
                                        }}
                                        onChange={(e) => setData('gambar', e.target.files[0])}
                                    />
                                    </div>
                                    
                                    <Button disabled={processing} type='submit' className="mt-6 font-medium text-white bg-rsk-blue w-full">
                                        Simpan
                                    </Button>
                                </form>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
