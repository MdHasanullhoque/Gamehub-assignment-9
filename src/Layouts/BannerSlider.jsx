
import React, { useEffect, useState } from "react";
import Slider from "react-slick";

const BannerSlider = () => {
    const [banners, setBanners] = useState([]);

    useEffect(() => {
        fetch("/games.json")
            .then((res) => res.json())
            .then((data) => setBanners(data.slice(0, 5))) // last 3 game will displayed
            .catch((err) => console.error(err));
    }, []);

    const settings = {
        dots: true,
        infinite: true,
        speed: 800,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        arrows: false,
    };

    return (
        <div className="my-10 flex justify-center">

            <div className="w-full max-w-4xl ">
                <h2 className="text-3xl font-bold text-center mb-10">
                    Featured Games
                </h2>

                <Slider {...settings} className=" shadow-md">
                    {banners.map((item) => (
                        <div key={item.id} className="flex justify-center">

                            <img
                                src={item.banner}
                                alt={item.title}
                                className="w-full h-80 object-cover rounded-xl shadow-md"
                            />
                            
                        </div>
                    ))}
                </Slider>
            </div>
        </div>
    );
};

export default BannerSlider;
