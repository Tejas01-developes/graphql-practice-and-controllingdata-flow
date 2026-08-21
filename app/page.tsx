"use client"

import { useMutation, useQuery } from '@apollo/client/react'
import { adddetails, getdetails, toggledetails } from './resolver'
import { useForm } from 'react-hook-form'
import { useState } from 'react'

interface gettype{
  getdetails:{
    name:string
    message:string
    msgid:string
  }[]
}




const page = () => {
  const [add]=useMutation(adddetails)
  const [toggle]=useMutation(toggledetails)
  const{data,loading,error}=useQuery<gettype>(getdetails)
  const {register,handleSubmit,formState:{errors},reset}=useForm()
  const[msid,setid]=useState()
  const[field,setfield]=useState()

  const getfieldsdtls=async(id:string,fld:string)=>{
    setid(id)
    setfield(fld)
    await toggle({
      variables:{
        msid:id,
        field:fld
      }
    })
   }

const sendmsg=async(formData)=>{
await add({
  variables:{
  msg:formData.msg,
  name:formData.name
  }
})
reset()
}

console.log(msid,field)
  return (
    <div>
      <div className='flex justify-center items-center my-10'>
      {data?.getdetails.map((i,key)=>(
  <div key={key} className='h-fit w-fit p-4 border-1 flex flex-col justify-center' >
  <p className='cursor-pointer' onClick={()=>getfieldsdtls(i.msgid,'name')} >{i.name ? i.name : "OFF"} </p>  <br />
  <p className='cursor-pointer' onClick={()=>getfieldsdtls(i.msgid,'message')} > {i.message ? i.message : "OFF"} </p> <br />
  <p className='cursor-pointer' onClick={()=>getfieldsdtls(i.msgid,'msgid')} > {i.msgid ? i.msgid : "OFF"} </p> <br />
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

