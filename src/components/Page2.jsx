import React from 'react'

const Page2 = () => {
  return (
    <div className='flex mt-90  pb-20 relative'>
      <div className='w-[50%]'>
        <img className='w-[440px] h-[580px] rounded-4xl ml-65'
        src="https://kit.baliniz.com/payze/wp-content/uploads/sites/27/elementor/thumbs/young-handsome-man-enjoy-shopping-online-on-mobile-phone-with-credit-card-e1654518497463-ppwz5m8zpf4ixxn51ydcjblu3gm52jnlypj3hv0pvk.jpg" alt="" />
        <div className=' flex justify-center items-center rounded-4xl absolute w-[280px] h-[330px] top-45 left-30 bg-white'>
              <img className="contain rounded-4xl  w-[250px] h-[300px]"src="https://i.pinimg.com/736x/69/2b/26/692b2670b431eca970cf5f0fb98652de.jpg" alt="" />
        </div>
      </div>
      <div  className='w-[50%] pr-[12rem]'>
        <h2 className='text-xl font-medium mb-5'><i className="text-purple-500 ri-record-circle-line"></i> About Company</h2>
        <h1 className='text-5xl font-semibold mb-5'>We Are The Best Online Payment Gateway Agency</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, a quas officiis, explicabo laboriosam laborum numquam esse ullam nihil assumenda aspernatur cupiditate fugiat, impedit architecto eveniet illum autem sapiente incidunt!</p>
        <div className='flex gap-4 mt-8'>
            <div className='mt-5 '><i className=" w-20 h-20 text-2xl text-white p-4 rounded-[50%] bg-purple-500 text-center ri-group-line"></i></div>
            <div>
            <h1 className='text-2xl font-semibold mb-2'>Trusted Partner</h1>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Optio quae alias modi. Commodi architecto corporis consectetur assumenda.</p>
            </div>
        </div>
        <div className='flex gap-4 mt-8'>
            <div className='mt-5 '><i className=" w-20 h-20 text-2xl text-purple-500 p-4 rounded-[50%] bg-white shadow-2xl text-center hover:text-white hover:bg-purple-500 duration-100 ease-in ri-device-line"></i></div>
            <div>
            <h1 className='text-2xl font-semibold mb-2'>Fastpace Platform</h1>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Optio quae alias modi. Commodi architecto corporis consectetur assumenda.</p>
            </div>
        </div>
        <div className='flex gap-4 mt-8'>
            <div className='mt-5 '><i className=" w-20 h-20 text-2xl text-purple-500 p-4 rounded-[50%] bg-white shadow-2xl text-center hover:text-white hover:bg-purple-500 duration-100 ease-in ri-line-chart-fill"></i></div>
            <div>
            <h1 className='text-2xl font-semibold mb-2'>Tested Reliability</h1>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Optio quae alias modi. Commodi architecto corporis consectetur assumenda.</p>
            </div>
        </div>
 
      </div>
    </div>
  )
}

export default Page2
