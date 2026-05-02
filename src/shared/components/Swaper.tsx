import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
// @ts-ignore
import "swiper/css";import "swiper/css/pagination";
export default function Swaper() {
    const Slides = [
        {
            img:"/Avater.png",
            ver : 1
        },
         {
            img:"/Avater-1.png",
            ver : 2
        },
         {
            img:"/Avater-2.png",
            ver : 2
        },
         {
            img:"/Avater.png",
            ver : 1
        },
         {
            img:"/Avater-1.png",
            ver : 2
        },
         {
            img:"/Avater-2.png",
            ver : 2
        },
         {
            img:"/Avater.png",
            ver : 1
        },
         {
            img:"/Avater-1.png",
            ver : 2
        },
         {
            img:"/Avater-2.png",
            ver : 2
        }
    ]
  return (
    <div className="w-full overflow-hidden px-45 mt-15 h-[600px]">
    <Swiper
    className="h-full w-full "
    slidesPerView={3}
    modules={[Pagination]}
    spaceBetween={-20}
    pagination={{ clickable: true }}
     >
        {
            Slides.map(el=>
                        el.ver == 1 ? 
                        (
                            <SwiperSlide >
                            <div className="w-[471px] h-[500px] rounded-[10px] shadow-2xl py-15 px-10 ml-5  ">
                                <img src="/swiper/ver1.svg" alt="" />
                                <p className="text-[18px] my-6">Whitepate is designed as a collaboration tool for businesses that is a full project management solution.</p>
                                <hr />
                                <div className="flex items-center gap-[42px] h-[95px] mt-15">
                                    <img src={el.img} alt="" />
                                    <div className="flex flex-col justify-between h-full">
                                        <h4 className="text-[24px] font-bold">Oberon Shaw, MCH</h4>
                                        <p>Head of Talent Acquisition, North America</p>
                                    </div>
                                </div>
                            </div>
                            </SwiperSlide>
                        ):(
                            <SwiperSlide>
                                <div className="w-[471px] h-[500px] rounded-[10px] text-white bg-(--mainBlue) py-15 px-10 ml-5">
                                    <img src="/swiper/ver2.svg" alt="" />
                                    <p className="text-[18px] my-6">Whitepate is designed as a collaboration tool for businesses that is a full project management solution.</p>
                                    <hr />
                                    <div className="flex items-center gap-[42px] h-[95px] mt-15">
                                        <img src={el.img} alt="" />
                                        <div className="flex flex-col justify-between h-full">
                                            <h4 className="text-[24px] font-bold text-(--darkBlue)">Oberon Shaw, MCH</h4>
                                            <p>Head of Talent Acquisition, North America</p>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        )
                    
            )
        }
    </Swiper>
    </div>
  )
}
