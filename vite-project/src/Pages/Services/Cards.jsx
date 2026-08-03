const Cards = ({ img, title, text, button }) => {
  return (
    <div className="relative h-90 rounded-3xl overflow-hidden group hover:cursor-pointer">
      <img src={img} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-linear-to-t from-black/50 via-black/10 to-transparent"></div>
      <div className="absolute inset-0 bg-black/5 hover:bg-black/40 transition-all duration-400 "></div>
      <div className="absolute bottom-10 left-10 right-10 text-white">
        <div className="flex items-center justify-between ">
          <h2 className="text-xl font-bold">{title}</h2>
          <button className="bg-white/30 w-10 h-10 rounded-full">
            {button}
          </button>
        </div>

        <p className="max-h-0 opacity-0 overflow-hidden group-hover:max-h-20 group-hover:opacity-100 transition-all duration-300 text-white/80 max-w-[60ch] text-wrap">
          {text}
        </p>
      </div>
    </div>
  );
};

export default Cards;
