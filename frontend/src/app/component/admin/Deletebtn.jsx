"use client"
import axios from 'axios'
import React from 'react'
import Swal from 'sweetalert2'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'

import { FiTrash2 } from 'react-icons/fi'

function Deletebtn({ id,API }) {
    const router = useRouter();
    function deleteHandler(id) {
        try {

            Swal.fire({
                title: "Are you sure?",
                text: "You won't be able to revert this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Yes, delete it!"
            }).then((result) => {
                if (result.isConfirmed){
                     Swal.fire({
                    title: "Deleted!",
                    text: "Your file has been deleted.",
                    icon: "success"
                });
                axios.delete(API).then(()=>{
                          toast.success("Category deleted successfully");
                          router.refresh();


                }).catch((error)=>{
                    console.log(error)
                          toast.error("Something went wrong");


                })
                }
            });

            

        } catch (error) {
            console.log(error)

        }


    }
    return (
        <button className="p-2 rounded-lg bg-red-100 text-red-500 hover:bg-red-200">
            <FiTrash2 onClick={() => { deleteHandler(id) }} />
        </button>
    )
}

export default Deletebtn