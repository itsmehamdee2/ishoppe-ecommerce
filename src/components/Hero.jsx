const Hero = () => {
  return (
    <section
      id="about"
      className="bg-transparent overflow-hidden bg-linear-to-r shadow-[0_0_10px_black] from-blue-950 via-blue-800 to-blue-950 mt-10 w-full h-full"
    >
      <div className="flex container mx-auto flex-col  justify-center  items-center py-10">
        <div className="flex object-cover px-5 ">
          {/* <img width={900} height={400} /> */}
        </div>
        <div className="flex">
          <h1 className="text-4xl text-white pb-10 lg:text-8xl  md:text-4xl font-semibold  ">
            iSHoppe
          </h1>
        </div>
        <div className="flex">
          <p className="text-white text-justify px-10">
            "Our e‑commerce company delivers a seamless online shopping
            experience, offering quality products, secure payments, and fast
            delivery right to your doorstep."
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
