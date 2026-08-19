"use client"

import { useMutation, useQuery } from '@apollo/client/react'
import { adddetails, getdetails } from './resolver'
import { useForm } from 'react-hook-form'

interface gettype{
  getdetails:{
    name:string
    msg:string
  }[]
}


const page = () => {
  const [add]=useMutation(adddetails)
  const{data,loading,error}=useQuery<gettype>(getdetails)
  const {register,handleSubmit,formState:{errors},reset}=useForm()

const sendmsg=async(formData)=>{
await add({
  variables:{
  msg:formData.msg,
  name:formData.name
  }
})
reset()
}


  return (
    <div>
      <div>
      {data?.getdetails.map((i,key)=>(
  <div>
    {i.name}
    {i.msg}
  </div>
 ))}
      </div>
      
      <form onSubmit={handleSubmit(sendmsg)}>
 <input type="text" placeholder='message' {...register("msg")}/>
 <input type="text" placeholder='Name' {...register("name")} />
 <button>Send</button>
 </form>


    </div>
  )
}

export default page
