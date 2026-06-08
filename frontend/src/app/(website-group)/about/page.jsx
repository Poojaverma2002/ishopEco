import React from 'react'
import Image from 'next/image'
import aboutbanner from '../../../../public/frontendImages/about/aboutbanner.png'
import about from '../../../../public/frontendImages/about/about.png'
import buildingbanner from '../../../../public/frontendImages/about/buildingbanner.png'
import owner from '../../../../public/frontendImages/about/owner.png'
import mainbanner from'../../../../public/frontendImages/about/mainbanner.svg'

function page() {
  const sectionData = [
    {
      title: "100% authentic products",
      content: "Swoo Tech Mart just distribute 100% authorized products & guarantee quality. Nulla porta nulla nec orci vulputate, id rutrum sapien varius."
    },
    {
      title: "fast  delivery",
      content: "Fast shipping with a lots of option to delivery. 100% guarantee that your goods alway on time and perserve quality."
    },
    {
      title: "affordable  price",
      content: "We offer an affordable & competitive price with a lots of special promotions."
    }

  ]
  const keyPoints = [
    {
      year: "1997:",
      content: "A small store located in Brooklyn Town, USA"
    },
    {
      year: "1998:",
      content: "It is a long established fact that a reader will be distracted by the readable"
    },
    {
      year: "2000:",
      content: "Lorem Ipsum is simply dummy text of the printing and typesetting industry"
    },
    {
      year: "2002:",
      content: "Lorem Ipsum has been the industry's standard dummy text ever since the"
    },
    {
      year: "2004:",
      content: "Contrary to popular belief, Lorem Ipsum is not simply random text"
    },
    {
      year: "2005:",
      content: "The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here"
    },
    {
      year: "2006:",
      content: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable."
    },
    {
      year: "2010:",
      content: "All the Lorem Ipsum generators on the Internet tend to repeat predefined"
    },
    {
      year: "2013:",
      content: "Lorem Ipsum comes from sections 1.10.32"
    },
    {
      year: "2014:",
      content: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form"
    },
    {
      year: "2016:",
      content: "All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary"
    },
    {
      year: "2020:",
      content: "Lorem Ipsum comes from sections 1.10.32"
    },
    {
      year: "2021:",
      content: "Making this the first true generator on the Internet"
    },
    {
      year: "2022:",
      content: "Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour"
    },
    {
      year: "2023:",
      content: "here are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form"
    }


  ]
  return (
    <div className='max-w-340 mx-auto '>

      <div className="bg-white rounded-lg p-4 mb-6 mt-6 text-sm text-gray-500">
        Home / pages / <span className="font-semibold text-black">About</span>
      </div>
      {/* 1st  */}
      <section className=' '>
        <div className='bg-white p-0 lg:p-7  rounded-[10px] mb-4 '>
          <div className='border border-gray-300 rounded-[10px]'>
            <div style={{
              backgroundImage: `url(${aboutbanner.src})`,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat"
            }} className='w-full py-6 px-7 lg:py-16 lg:px-24   '>
              <h3 className='font-bold text-4xl '>Best experience <p className='font-normal'>always wins</p></h3>
              <p className='font-normal text-sm mt-7 leading-6 text-gray-500'>#1 Online Marketplace for Electronic & Technology <br />
                in Mahanttan, CA</p>

            </div>
            <div className='py-6 px-12 lg:py-16 lg:px-24'>
              <div className='flex gap-7   flex-wrap xl:flex-nowrap'>
                <p className='font-bold text-sm md:text-2xl text-center lg:text-2xl leading-9 uppercase'>our purpose is to <span className='text-[#1ABA1A]'> enrich
                  and  enhance lives </span> through
                  technology</p>
                <div className='flex flex-wrap  lg:flex-nowrap xl:flex-nowrap gap-15 xl:gap-20 '>
                  <div className='font-bold text-5xl mx-auto leading-10 uppercase lg:text-3xl xl:text-5xl'>
                    <p className=''>$12,5M</p>
                    <p className='font-normal text-sm lg:text-[12px]  xl:text-sm leading-5 uppercase mt-2 text-gray-500'>total revenue from <br />  2001 - 2023</p>
                  </div>
                  <div className='font-bold text-5xl leading-10 uppercase lg:text-3xl xl:text-5xl mx-auto'>
                    <p className=''>12K+</p>
                    <p className='font-normal text-sm lg:text-[12px]  xl:text-sm  leading-5 uppercase mt-2 text-gray-500'>orders delivered <br />
                      successful on everyday</p>
                  </div>
                  <div className='font-bold text-5xl leading-10 uppercase lg:text-3xl xl:text-5xl mx-auto'>
                    <p className=''>725+</p>
                    <p className='font-normal lg:text-[12px] text-sm  xl:text-sm leading-5 uppercase mt-2 text-gray-500'>store and office in U.S <br />
                      and worldwide</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
          {/*  */}
          <div className='p-7 flex flex-wrap gap-5'>
            <Image src={about} alt='about' className='rounded-[10px] w-full xl:w-150' />
            <div className='p-8 xl:px-24 xl:py-16 flex flex-col gap-10 w-full xl:w-150 bg-gray-200 rounded-[10px]'>
              <p className='font-bold text-lg leading-5 text-justify'>We connect millions of buyers and sellers around
                the world, empowering people & creating economic
                opportunity for all.</p>
              <p className='font-normal text-justify text-sm leading-6'>Within our markets, millions of people around the world connect,
                both online and offline, to make, sell and buy unique goods. We also
                offer a wide range of Seller Services and tools that help creative
                entrepreneurs start, manage & scale their businesses.</p>
              <button className=' w-43.5 text-white p-3 font-medium text-[12px] leading-5 rounded-[10px] bg-[#01A49E]'> our showreel</button>
            </div>
          </div>






        </div>
        {/* 2nd */}
        <div className='flex justify-between  flex-wrap gap-y-3.5'>
          {
            sectionData.map(
              (data, index) => {
                return (
                  <div key={index} className='p-7 bg-white rounded-[10px] w-full xl:max-w-105'>
                    <div className='flex items-center justify-between'>
                      <p className='font-bold text-lg leading-6 uppercase'>{data.title}</p>
                      <div className='bg-[#01A49E] p-3.5 w-16 h-16 rounded-4xl'></div>
                    </div>
                    <p className='font-normal text-sm md:text-[20px] text-justify xl:text-sm  leading-6 mt-12'>{data.content}</p>

                  </div>
                )

              }
            )
          }

        </div>
        {/* 3rd section */}
        <div className='bg-white p-7 flex flex-col gap-7 rounded-[10px] mt-4 border-b '>

          <p className='font-bold text-lg leading-5 uppercase'>our mission and vision</p>
          <p className='font-normal text-sm leading-6 text-justify'>Nam maximus nunc a augue pulvinar, non euismod mauris tempus. Cras non elit vel magna molestie pellentesque in eu dui. Donec laoreet quis erat vitae finibus. Vestibulum enim eros, porta eget
            quam et, euismod dictum elit. Nullam eu tempus magna. Fusce malesuada nisi id felis placerat porta vel sed augue. <strong> Vivamus mollis mauris </strong> vitae rhoncus egestas. Pellentesque habitant morbi
            tristique senectus et netus et malesuada fames ac turpis egestas.</p>
          <Image src={buildingbanner} alt='banner' className='w-full h-56 rounded-[10px]  xl:h-100 border-b border-gray-400 pb-8' />

          <p className='font-bold text-lg leading-5 uppercase'>from a retail store to the global chain of stores</p>
          <p className='font-normal text-sm leading-5'>Pellentesque laoreet justo nec ex sodales euismod. Aliquam orci tortor, bibendum nec ultricies ac, auctor nec purus. Maecenas in consectetur erat.</p>

          <div className='grid grid-cols-1 lg:grid-cols-2 gap-y-2.5 border-b border-gray-400 pb-7'>
            {
              keyPoints.map(
                (data, index) => {
                  return (
                    <div className='flex gap-1 '>
                      <p className='font-bold text-sm leading-5'>{data.year}</p>
                      <p className='font-normal text-sm leading-5 text-gray-400'>{data.content}</p>
                    </div>

                  )

                }
              )
            }

          </div>
          {/* 4th section */}
          <div className='bg-white flex flex-col gap-8 '>
            <div className='flex justify-between '>
            <span className='font-bold text-lg leading-5 uppercase'>leaders</span>
            <span className='font-normal text-sm capitalize text-gray-400'>view all</span>
            </div>
            {/* owner img */}
            <div className=' grid gap-y-3 lg:flex lg:gap-2 w-full'>
              {
                [1,2,3,4,5].map(
                  (data,inex)=>{
                    return(
                                  <div className='flex flex-col gap-2 gap-y-2'>
              <Image src={owner} alt='owner' className='rounded-[10px] w-full lg:w-63.25 '/>
              <p className='font-bold text-lg lg:text-[16px] leading-5 capitalize'>Henry Avery</p>
              <p className='font-normal text-lg lg:text-[12px] leading-4 capitalize'>Chairman</p>

            </div>

                    )
                  }
                )
              }

            </div>
          </div>

          


        </div>
        <Image src={mainbanner} alt='mainbanner' className='mt-8 mb-52'/>


      </section>
    </div>
  )
}

export default page