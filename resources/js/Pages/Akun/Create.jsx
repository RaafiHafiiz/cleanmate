import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import DashboardLayout from '@/Layouts/DashboardLayout';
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

export default function Create({ auth, session }) {

    const { data, setData, post, processing} = useForm({
        name: '',
        email: '',
        phone: '',
        role: '',
        password: '',
        passwordConfirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('pengguna.store'));
    };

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
                            <h1 className='text-black font-bold text-2xl'>Buat Layanan</h1>

                            <Card color="transparent" shadow={false}>
                                <form onSubmit={submit} className="mt-8 mb-2 w-80 max-w-screen-lg sm:w-96" encType='multipart/form-data'>
                                    <div className="mb-1 flex flex-col gap-6">
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
                                        Nama Pengguna
                                    </Typography>
                                    <Input
                                        size="lg"
                                        placeholder="Nama pengguna..."
                                        name='name'
                                        className="border-none focus:border-none shadow-md"
                                        labelProps={{
                                        className: "before:content-none after:content-none",
                                        }}
                                        onChange={(e) => setData('name', e.target.value)}
                                        value={data.name}
                                    />
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
                                        Email Pengguna
                                    </Typography>
                                    <Input
                                        size="lg"
                                        type='email'
                                        placeholder="Harga layanan..."
                                        name='price'
                                        className="border-none focus:border-none shadow-md"
                                        labelProps={{
                                        className: "before:content-none after:content-none",
                                        }}
                                        onChange={(e) => setData('email', e.target.value)}
                                        value={data.email}
                                    />
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
                                        No.Telp Pengguna
                                    </Typography>
                                    <Input
                                        size="lg"
                                        type='number'
                                        placeholder="No.Telp pengguna..."
                                        name='price'
                                        className="border-none focus:border-none shadow-md"
                                        labelProps={{
                                        className: "before:content-none after:content-none",
                                        }}
                                        onChange={(e) => setData('phone', e.target.value)}
                                        value={data.phone}
                                    />
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
                                        Role Pengguna
                                    </Typography>
                                    <Select
                                        size="lg"
                                        className="border-none focus:border-none shadow-md"
                                        labelProps={{
                                        className: "before:content-none after:content-none",
                                        }}
                                        onChange={(e) => setData('role', e)}
                                    >
                                        <Option value='pelanggan'>Pelanggan</Option>
                                        <Option value='cleaner'>Cleaner</Option>
                                        <Option value='admin'>Admin</Option>
                                    </Select>
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
                                        Password
                                    </Typography>
                                    <Input
                                        size="lg"
                                        type='password'
                                        placeholder="Password..."
                                        name='price'
                                        className="border-none focus:border-none shadow-md"
                                        labelProps={{
                                        className: "before:content-none after:content-none",
                                        }}
                                        onChange={(e) => setData('password', e.target.value)}
                                        value={data.password}
                                    />
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
                                        Konfirmasi Password
                                    </Typography>
                                    <Input
                                        size="lg"
                                        type='password'
                                        placeholder="Konfirmasi password..."
                                        name='price'
                                        className="border-none focus:border-none shadow-md"
                                        labelProps={{
                                        className: "before:content-none after:content-none",
                                        }}
                                        onChange={(e) => setData('passwordConfirmation', e.target.value)}
                                        value={data.passwordConfirmation}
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
