import axios from 'axios'
import React, { useEffect, useState } from 'react'

const App = () => {

  const [data,setUserData]=useState([])
  const [index,setIndex]= useState(1)

  const getData = async ()=>{
    const response=await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=20`)
    setUserData(response.data);
    console.log(data);
  }
  useEffect(function(){
    getData()
  },[index])

  let printUserData='No user available'
  if(data.length>0){
    printUserData=data.map(function(elem,idx){
      return <div key={idx}>
        <a href={elem.url}>
          <div className='h-40 w-44 bg-black rounded-2xl' >
        <img className=' h-30 w-full rounded-2xl '  src={elem.download_url} alt=""/>
        <div className='h-20' >{elem.author}</div>
      </div>
        </a>

      </div>
    })
  }

  const preClick= ()=>{
    setIndex(index+1)
  }

  return (
    <div className='bg-black overflow-auto h-screen p-4 text-white'>
      <button className='bg-green-600 active:scale-95 text-white px-5 m-5 py-2 rounded '
      onClick={getData}
      >Get data</button>
      <div className=' flex flex-wrap gap-4'>
        {printUserData}
      </div>
      <div className='flex justify-center items-center gap-4  '>
      <button 
      onClick={
        preClick
      }
      className='bg-amber-300 rounded-2xl text-center p-2 w-20   '>Prev</button>
      <button className='bg-amber-300 rounded-2xl text-center p-2 w-20'>next</button>
      </div>
      
    </div>
  )
}

export default App
