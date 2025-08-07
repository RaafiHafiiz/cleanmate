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

export default function Create({ auth, session, layanan, waktu, kota }) {

    const { data, setData, post, processing} = useForm({
        id_user: auth.user.id,
        id_cleaner: null,
        id_layanan: '',
        id_kota: '',
        id_metode: null,
        tanggal: '',
        alamat: '',
        jumlah_item: 0,
        id_waktu: []
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('order.store'));
    };

    const getHargaById = (id) => {
        let harga = 0
        layanan.map((e)=>{
            if(e.id == id){
                harga = e.harga
            }
        })
        return harga
    };

    const handleChecked = (e) => {
        let id = e.target.value;
        if (e.target.checked) {
            setData("id_waktu", [...data.id_waktu, id]);
        } else {
            setData(
                "id_waktu",
                data.id_waktu.filter((item) => {
                    return item !== id;
                })
            );
        }
        console.log(data.id_waktu)
    };

    const handleItem = (e) => {
        let id = e.target.value;
        if (e.target.checked) {
            setData("id_waktu", [id]);
        } else {
            setData(
                "id_waktu",
                data.id_waktu.filter((item) => {
                    return item !== id;
                })
            );
        }
    };

    const handleLayanan = (e) =>{
        setData({
            ...data,
            'id_layanan': e,
            'id_waktu': []
        })
    }

    const handleWA = () =>{
        window.open(
            'https:/wa.me/0857194833324',
          );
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
                            <h1 className='text-rsk-blue font-bold text-2xl sm:text-4xl'>Pesan Jasa Kebersihan</h1>

                            <Card color="transparent" shadow={false}>
                                <form onSubmit={submit} className="mt-8 mb-2 w-80 max-w-screen-lg sm:w-96" encType='multipart/form-data'>
                                    <div className="mb-1 flex flex-col gap-6">
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
                                        Pilih Layanan
                                    </Typography>
                                    <Select
                                        size="lg"
                                        className="border-none focus:border-none shadow-md"
                                        labelProps={{
                                        className: "before:content-none after:content-none",
                                        }}
                                        onChange={(e) => {handleLayanan(e)}}
                                    >
                                        {
                                            layanan?
                                            layanan.map((val)=>{
                                                return(
                                                    <Option value={`${val.id}`} >{val.nama}</Option>
                                                )
                                            })
                                            :
                                            ''
                                        }
                                    </Select>
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
                                        Pilih Kota
                                    </Typography>
                                    <Select
                                        size="lg"
                                        className="border-none focus:border-none shadow-md"
                                        labelProps={{
                                        className: "before:content-none after:content-none",
                                        }}
                                        onChange={(e) => setData('id_kota', e)}
                                    >
                                        {
                                            kota?
                                            kota.map((val)=>{
                                                return(
                                                    <Option value={`${val.id}`} >{val.nama}</Option>
                                                )
                                            })
                                            :
                                            ''
                                        }
                                    </Select>
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
                                        Tanggal Pelaksanaan
                                    </Typography>
                                    <Input
                                        size="lg"
                                        type='date'
                                        className="border-none focus:border-none shadow-md"
                                        labelProps={{
                                        className: "before:content-none after:content-none",
                                        }}
                                        onChange={(e) => setData('tanggal', e.target.value)}
                                        value={data.tanggal}
                                    />
                                    {
                                        data.id_layanan ?
                                        layanan.map(val =>{
                                            if(val.id == data.id_layanan){
                                                if(val.satuan === 'item'){
                                                    return(
                                                        <>
                                                        <Typography variant="h6" color="blue-gray" className="-mb-3">
                                                            Jumlah Item
                                                        </Typography>
                                                        <Input
                                                            size="lg"
                                                            type='number'
                                                            name='jumlah_item'
                                                            defaultValue={0}
                                                            className="border-none focus:border-none shadow-md"
                                                            labelProps={{
                                                            className: "before:content-none after:content-none",
                                                            }}
                                                            onChange={(e) => setData('jumlah_item', e.target.value)}
                                                            value={data.jumlah_item}
                                                        />
                                                        <Typography variant="h6" color="blue-gray" className="-mb-6">
                                                            Jam Pelaksanaan
                                                        </Typography>
                                                        <Typography variant="small" color="blue-gray" className="-mb-3">
                                                            (Pilih satu)
                                                        </Typography>
                                                        <div className="flex flex-wrap grid-cols-4 gap-2 rounded-md" id="timeSelect">
                                                            {
                                                                waktu.map((t)=>{
                                                                    return(
                                                                        <div key={t.id} className="flex-grow w-1/4">
                                                                            <input type="radio" id={`time-${t.id}`} name="id_time" value={t.id} className="peer hidden" onChange={e => handleItem(e)} disabled={!t.available}/>
                                                                            <label htmlFor={`time-${t.id}`} className="peer-disabled:bg-red-500 peer-disabled:border-red-500 peer-disabled:text-white block cursor-pointer text-rsk-blue select-none border-rsk-blue border rounded-xl p-2 text-center peer-checked:bg-rsk-blue peer-checked:font-bold peer-checked:text-white">{t.nama.substring(0, 5)} WIB</label>
                                                                        </div>
                                                                    )
                                                                })
                                                            }
                                                        </div>
                                                        </>
                                                        
                                                    )
                                                }
                                                else if(val.satuan === 'jam'){
                                                    return(
                                                        <>
                                                            <Typography variant="h6" color="blue-gray" className="-mb-6">
                                                                Pilih Durasi
                                                            </Typography>
                                                            <Typography variant="small" color="blue-gray" className="-mb-3">
                                                                (Bisa lebih dari satu)
                                                            </Typography>
                                                            <div className="flex flex-wrap grid-cols-4 gap-2 rounded-md" id="timeSelect">
                                                                {
                                                                    waktu.map((t)=>{
                                                                        return(
                                                                            <div key={t.id} className="flex-grow">
                                                                                <input type="checkbox" id={`time-${t.id}`} name="id_time" value={t.id} className="peer hidden" onChange={e => handleChecked(e)} disabled={!t.available}/>
                                                                                <label htmlFor={`time-${t.id}`} className="peer-disabled:bg-red-500 peer-disabled:border-red-500 peer-disabled:text-white block cursor-pointer text-rsk-blue select-none border-rsk-blue border rounded-xl p-2 text-center peer-checked:bg-rsk-blue peer-checked:font-bold peer-checked:text-white">{t.nama}</label>
                                                                            </div>
                                                                        )
                                                                    })
                                                                }
                                                            </div>
                                                        </>
                                                    )
                                                }
                                            }
                                        })
                                        :
                                        ''
                                    }
                                    
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
                                        Alamat Anda
                                    </Typography>
                                    <Textarea
                                        size="lg"
                                        placeholder="Alamat anda..."
                                        className="border-none focus:border-none shadow-md"
                                        labelProps={{
                                        className: "before:content-none after:content-none",
                                        }}
                                        onChange={(e) => setData('alamat', e.target.value)}
                                        value={data.alamat}
                                    ></Textarea>
                                    <Typography variant="h6" color="blue-gray" className="-mb-3">
                                        Total Harga
                                    </Typography>
                                    <Typography variant="h2" color="blue" className="-mb-3">
                                        {
                                            data.id_layanan ?
                                            layanan.map(val =>{
                                                if(val.id == data.id_layanan){
                                                    if(val.satuan === 'item'){
                                                        return(
                                                            <>
                                                                Rp.{ (data.jumlah_item ? data.jumlah_item : 0) * (getHargaById(data.id_layanan) ? getHargaById(data.id_layanan) : 0) }
                                                            </>
                                                            
                                                        )
                                                    }
                                                    else if(val.satuan === 'jam'){
                                                        return(
                                                            <>
                                                                Rp.{ data.id_waktu.length * getHargaById(data.id_layanan) }
                                                            </>
                                                        )
                                                    }
                                                }
                                            })
                                            :
                                            'Rp.0'
                                        }
                                        
                                    </Typography>

                                    
                                    

                                    </div>

                                    {
                                            data.id_layanan ?
                                            layanan.map(val =>{
                                                if(val.id == data.id_layanan){
                                                    if(val.satuan === 'm2'){
                                                        return(
                                                            <Button onClick={handleWA} className="mt-6 font-medium text-white bg-green-500 w-full">
                                                                Hubungi CS
                                                            </Button>
                                                            
                                                        )
                                                    }
                                                    else {
                                                        return(
                                                            <Button disabled={processing} type='submit' className="mt-6 font-medium text-white bg-rsk-blue w-full">
                                                                Pesan
                                                            </Button>
                                                        )
                                                    }
                                                }
                                            })
                                            :
                                            ''
                                        }
                                    
                                    
                                </form>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </LandingLayout>
    );
}
