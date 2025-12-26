
const Navbar = () => {
  return (
    <div className='w-[80%]  flex justify-center items-center py-3 px-3  mt-7 rounded-full bg-white-400 absolute left-[50%] top-[50%] translate-x-[-50%] translate-y-[-490%] bg-white shadow-xl/20 '>
      <div className='h-[51px] w-[198px]'>
        <img src="https://kit.baliniz.com/payze/wp-content/uploads/sites/27/2022/06/logo-payze-1-1024x312.png" alt="" />
      </div>
      <div className='flex items-center justify-center gap-14 w-[70%] font-semibold text-lg'>
        <span><h2>Home</h2></span>
        <span><h2>About</h2></span>
        <span><h2>Service</h2></span>
        <span><h2>Info<i className="ri-arrow-down-s-line"></i></h2></span>
        <span><h2>Contact</h2></span>
      </div>
          <button className='bg-purple-500 px-3 py-3 rounded-full text-white hover:scale-90 duration-300 ease-in'><i className="ri-google-play-fill"></i> Download Now</button>
    </div>
  )
}

export default Navbar
