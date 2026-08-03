const OurValues = () => {
  return (
    <>
      <div className="w-full bg-gray-400/20 flex justify-center p-5 md:p-30">
        <main className="flex flex-col md:flex-row justify-center items-center max-w-7xl w-full gap-20">
          <div className="h-130 max-w-160 w-full overflow-hidden rounded-2xl">
            <img
              className="w-full h-full object-cover"
              src="https://framerusercontent.com/images/b0y3DY8yV2UPRg76FmjPsrpOqo.jpg?scale-down-to=1024&width=6016&height=4016"
              alt=""
            />
          </div>
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-6">
              <h1 className="font-semibold text-xl">Our values</h1>
              <p className="text-black/80 text-sm max-w-[58ch] w-full">
                At the heart of Consulting are our core values integrity,
                excellence, collaboration, and innovation. These values guide
                everything we do, from the way we interact with clients and
                colleagues to the solutions we deliver.
              </p>
            </div>
            <div className="flex flex-col gap-6">
              <h1 className="font-semibold text-xl">Our approach</h1>
              <p className="text-black/80 text-sm max-w-[58ch] w-full">
                We believe in taking the time to understand our clients' needs,
                challenges, and objectives, and developing solutions that
                deliver tangible results. We work hand-in-hand with our clients
                every step of the way to ensure success.
              </p>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default OurValues;
