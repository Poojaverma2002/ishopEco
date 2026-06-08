"use client"
import axios from "axios"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { notify } from "@/utils/utils"
function StatusHAndler({ status, flag, id, EditUpdate }) {
  const [currentStatus, setCurrentStatus] = useState(status)
  const router = useRouter();

  const base = "px-2 py-2 rounded-full text-sm font-mefioum"
  let showStatus = ""
  if (flag == "status") {
    showStatus = currentStatus ? "Active" : "InActive"
  }
  if (flag === "is_home") {
    showStatus = currentStatus ? "On Home" : "Not in home"
  }
  if (flag == "is_top") {
    showStatus = currentStatus ? "On top" : "Not in top"
  }
  if (flag == "is_best") {
    showStatus = currentStatus ? "Best" : "Not in best"
  }

  async function changeStatus(id, field) {
    try {
      const updatedStatus = !currentStatus;
      const response = await axios.patch(EditUpdate, {
        field: field
      })
      console.log(response)
        notify(response.data.msg, response.data.success)
        setCurrentStatus(updatedStatus);
        router.refresh();


    } catch (error) {
      console.log(error)


    }


  }

  return (
    <span onClick={() => { changeStatus(id, flag) }} className={`${base} ${currentStatus ? "bg-amber-950 text-white" : "bg-amber-400 text-white"}`}>
      {showStatus}
    </span>

  )

}
export { StatusHAndler }