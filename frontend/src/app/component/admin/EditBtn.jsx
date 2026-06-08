
import React from 'react'
import { FiEdit2  } from "react-icons/fi";
import Link from 'next/link';
import { toast } from 'react-toastify';


function EditBtn() {
    return (
        
        
        <button  className="p-2 rounded-lg bg-orange-100 text-orange-500 hover:bg-orange-200">
            <FiEdit2 />
        </button>
        
        
    
    )
}

export default EditBtn