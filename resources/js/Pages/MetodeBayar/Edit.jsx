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
  } from "@material-tailwind/react";
import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';

export default function Create({ auth, session, metode }) {

    const { data, setData, post, processing} = useForm({
        _method:'put',
        metode: metode.metode,
        nama_rek: metode.nama_rek,
        no_rek: metode.no_rek,
        gambar: null
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('metode-bayar.update', metode.id));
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
            <Head title="metode" />

            <div>
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm">
                        <div className='p-8 px-12 flex flex-col gap-4'>
                            <h1 className='text-black font-bold text-2xl'>Ubah metode</h1>

                            <Card color="transparent" shadow={false}>
                                <form onSubmit={submit} className="mt-8 mb-2 w-80 max-w-screen-lg sm:w-96" encType='multipart/form-data'>
                                    <div className="mb-1 flex flex-col gap-6">
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
                                        Nama Provider
                                    </Typography>
                                    <Input
                                        size="lg"
                                        placeholder="Nama provider..."
                                        name='name'
                                        className="border-none focus:border-none shadow-md"
                                        labelProps={{
                                        className: "before:content-none after:content-none",
                                        }}
                                        onChange={(e) => setData('metode', e.target.value)}
                                        value={data.metode}
                                    />
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
                                        Nama Pemegang Rekening
                                    </Typography>
                                    <Input
                                        size="lg"
                                        type='text'
                                        placeholder="Nama pemegang rekening..."
                                        name='price'
                                        className="border-none focus:border-none shadow-md"
                                        labelProps={{
                                        className: "before:content-none after:content-none",
                                        }}
                                        onChange={(e) => setData('nama_rek', e.target.value)}
                                        value={data.nama_rek}
                                    />
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
                                        Nomor Rekening
                                    </Typography>
                                    <Input
                                        size="lg"
                                        type='text'
                                        placeholder="Nama pemegang rekening..."
                                        name='price'
                                        className="border-none focus:border-none shadow-md"
                                        labelProps={{
                                        className: "before:content-none after:content-none",
                                        }}
                                        onChange={(e) => setData('no_rek', e.target.value)}
                                        value={data.no_rek}
                                    />
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
                                        Gambar Pendukung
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
