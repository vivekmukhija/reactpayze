

const Section = () => {
  return (
    <div className='flex justify-center items-center gap-10 absolute top-160 w-[100%]'>
      <div className='bg-purple-500 text-white w-[30rem] h-[20rem] rounded-3xl pt-12 px-10'>
        <h2 className='text-3xl mb-8 font-bold'>Always Update Everyday</h2>
        <p className='text-xl mb-5'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dignissimos nisi laudantium iure architecto qui.
        </p>
        <input type="mail" placeholder='Your Email' className='border  border-white py-5 px-3 w-[15rem] text-xl rounded-full pl-3' />
        <button className='bg-white px-8 py-5 rounded-full text-purple-500 active:scale-95 ml-3 font-medium hover:text-black'>
                        Request
                    </button>
      </div>
      <div className=' flex  bg-white  rounded-3xl shadow-2xl  w-[50rem] h-[20rem] pt-12 px-10'>
        <div className='flex flex-col w-[20rem] text-xl gap-3'>
            <span><i class=" font-extrabold text-purple-500 ri-check-fill"></i> Online Payment</span>
            <span><i class=" font-bold text-purple-500 ri-check-fill"></i> Platform Support</span>
            <span><i class=" font-bold text-purple-500 ri-check-fill"></i>  Secure Transaction</span>
            <span><i class=" font-bold text-purple-500 ri-check-fill"></i> Responsive Web App</span>
            <span><i class=" font-bold text-purple-500 ri-check-fill"></i> Divide Group Payments</span>
            <span><i class=" font-bold text-purple-500 ri-check-fill"></i> Lock Protection</span>
        </div>

        <div className='w-[30rem]'>
            <h1 className='text-3xl mb-8'>How Can I Help You?</h1>
            <p className='mb-10'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Unde nihil beatae eius harum recusandae! Assumenda reprehenderit, delectus, hic placeat beatae consequuntur recusandae odit obcaecati rerum minus.
            </p>
            <h3 className='text-purple-500 text-xl hover:text-black'><i class="ri-arrow-right-long-line"></i> Read More </h3>
        </div>
      </div>
    </div>
  )
}

export default Section
 