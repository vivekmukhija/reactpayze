import Navbar from './Navbar'
import Section from './Section'


const Hero = () => {
  return (
    <div className='flex '>
        <Navbar />
        <div className='w-[100%] h-[100vh] flex justify-start items-center px-8'>
            <div className=' w-[70%] flex justify-center items-start flex-col'>
                <h2 className='text-xl font-medium mb-4'><i className="text-purple-500 ri-record-circle-line"></i> &nbsp;&nbsp;Feel The Convenience</h2>
                <h1 className='text-6xl font-bold mb-4'>Send, Recieve, Top-Up Your Money Easily</h1>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime consectetur magni, quas assumenda nisi ratione fuga esse placeat tenetur impedit sunt! Accusamus eveniet perspiciatis inventore impedit, quos aspernatur ab beatae?</p>
                <div className='flex mt-4 gap-2.5'>
                    <button className='bg-purple-500 px-9 py-5 rounded-full text-white hover:scale-90 duration-300 ease-in'>
                        Get Started
                    </button>
                    <button className= 'border border-purple-500 hover:bg-purple-500 hover:text-white px-9 py-5 rounded-full text-purple-500 hover:scale-90 duration-300 ease-in'>
                        Learn More
                    </button>
                </div>
            </div>
        </div>
        <div className='w-[40%] bg-purple-500'>
                <img src="./public/girl.png" className='absolute h-[35rem] bottom-20 right-15' alt="image" />
        </div>
        <Section/>
     
    </div>
  )
}

export default Hero
