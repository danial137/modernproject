"use client"

import { useRouter } from "next/navigation"

const page = () => {
    const router = useRouter()
  return (
      <div>about
          <button onClick={()=>router.push("/contact")}>go to contact page</button>

    </div>
  )
}

export default page