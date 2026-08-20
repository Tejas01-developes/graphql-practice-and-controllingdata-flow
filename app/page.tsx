"use client"

import { useMutation, useQuery } from '@apollo/client/react'
import { adddetails, getdetails } from './resolver'
import { useForm } from 'react-hook-form'
import { useState } from 'react'
const[msid,setid]=useState(null)
interface gettype{
  getdetails:{
    name:string
    message:string
    msgid:string
  }[]
}

const getmsgid=(id)=>{
return setid(id)
console.log(msid)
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
      <div className='flex justify-center items-center my-10'>
      {data?.getdetails.map((i,key)=>(
  <div key={key} className='h-fit w-fit border-1 flex justify-center' onClick={(e)=>getmsgid(i.msgid)}>
    {i.name} <br />
    {i.message} <br />
    {i.msgid} <br />
    <br />
    <br />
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

