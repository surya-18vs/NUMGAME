import React, { useState } from 'react'
import "./Pg1.css"



function Pg1() {

    const [item,setitem]=useState(false)
    const [num,setnum]=useState(null)
    const [myvalue,setmyvalue]=useState(0)
    const [send,setsend]=useState("Enter a number")
    const [att,setatt]=useState(10)
    const [val,setval] = useState(false)

  return (
    
    <div className='w-[100%] h-100  bg-transparent'>
        
        <h1 id='top' className='text-[7rem]  text-center pt-5 text-[#000000]'>Find the <span id='n'>Number </span>!!!</h1>
    <div className='w-[100%] h-135 bg-transaprent flex justify-center'>
        
        <div className='w-132 h-128 rounded-[3rem] relative left-65.5 mt-10 border-3 border-[rgba(173,255,47,1)]'></div>
        <div className='w-128 h-132 rounded-[3rem] mt-10 relative bottom-2 right-64.5 border-3 border-[rgb(85,227,255)]'>

            {item ?<h1 id='x1' className='text-xl text-white pt-14 pl-7'>Pick a number between <span className='text-[rgba(173,255,47,1)]'><u>1-50</u></span></h1>:""}
           {item ? <input id="inp" value={myvalue} onChange={(e)=>setmyvalue(Number(e.target.value))} className='bg-[rgb(0,0,0)] outline-0 border-2 border-[rgba(173,255,47,1)] rounded-4xl w-40 ml-42 font-bold  text-5xl text-[rgb(85,227,255)] mt-10 h-20 text-center' type="text" />:""}
       <div className='w-128 h-40'>
       {att>0 && item?<h1 id='send' className='text-[rgba(173,255,47,1)] animate-pulse text-2xl text-center pt-5'>{send}</h1>:""}
       {item && !val ?<h1 id="h" className='text-xl pl-5 pt-10 text-[rgb(85,227,255)]'>Attempts left: <span className='text-[rgba(173,255,47,1)]'>{att}</span></h1>:""}
       {val?<h1 id="w" className='text-center text-6xl text-white pt-7'>YOU WON🎉</h1>:""}
        {val?<button id='btn2' onClick={()=>{
             setnum(Math.floor((Math.random()*50)+1))
            setitem(true)
            setmyvalue("")
        setatt(10) 
        setval(false)
            setsend("Enter a Number")


        }} className='  mt-0 w-126.5 h-25 relative top-10  bg-[rgb(0,0,0)] text-[2.5rem] hover:cursor-pointer text-[#000000]'>TAP HERE TO PLAY AGAIN</button>:""}

       </div>

       <br/>
        
        {item && att>0? <button id='btn' onClick={()=>{
        if(myvalue==0){
            setsend("Please enter a number")

        }
       else if(myvalue!=0){
            setatt(att-1)
            if(!item){
                setsend("Start the game first")
            }
            
            else if(num-myvalue < 0 && Math.abs(num-myvalue)>10){
                setsend("TOO FAR...Think of smaller number")
            }
            else if(num-myvalue >0 && Math.abs(num-myvalue)>10){
                setsend("TOO FAR...Think of larger number")

            }
            else if(num-myvalue < 0 && Math.abs(num-myvalue)<=10 && Math.abs(num-myvalue)>3){
                setsend("YOU ARE CLOSE...Think of smaller number")
            }
            else if(num-myvalue >0 && Math.abs(num-myvalue)<=10 && Math.abs(num-myvalue)>3){
                setsend("YOU ARE CLOSE...Think of larger number")

            }
            else if(num-myvalue < 0 && Math.abs(num-myvalue)<=3 ){
                setsend("YOU ARE TOOO CLOSE...Think of smaller number")
            }
            else if(num-myvalue > 0 && Math.abs(num-myvalue)<=3 ){
                setsend("YOU ARE TOOO CLOSE...Think of larger number")

            }
            else if(num==myvalue){
                setsend("HOOORAAYYYYY !!!!")
                setval(true)
            }
        }
        }}className='border-2 mt-0 ml-34 active:text-[rgb(85,227,255)]  text-[rgba(173,255,47,1)] hover:bg-[rgb(85,227,255)]    w-29 h-21 hover:cursor-pointer active:border-[rgba(173,255,47,1)] active:bg-[rgba(173,255,47,1)]  rounded-4xl border-[rgb(85,227,255)]'>Check</button>:""}
        
         {item? <button id='btn' onClick={()=>{
            
            setnum(Math.floor((Math.random()*50)+1))
            setitem(true)
            setmyvalue("")
            setatt(10)
            setval(false)
            setsend("Enter a number")

         }}  className='border-2 border-[rgba(173,255,47,1)] mt-0 ml-5 active:text-[rgba(173,255,47,1)]  text-[rgb(85,227,255)] hover:bg-[rgba(173,255,47,1)] w-29 h-21 hover:cursor-pointer active:  rounded-4xl active:bg-[rgb(85,227,255)]  active:border-[rgb(85,227,255))]'>{(!item) ?"Start":"Restart"}</button>:<button id='btn' onClick={()=>{
            setnum(Math.floor((Math.random()*50)+1))
            setitem(true)
            setatt(10)
            setval(false)
            setsend("Enter a number")
            setmyvalue("")
         }}  className='border-3 mt-0 ml-38 bg-[rgb(85,227,255)] active:bg-transparent hover:scale-110  text-[rgba(173,255,47,1)]  w-50 h-21 hover:cursor-pointer active:  rounded-4xl border-[rgb(85,227,255)]'>{(!item) ?"Start":"Restart"}</button>}
            </div>
    </div>
    
    </div>


  )
}

export default Pg1