const OurTeamCards = ({ img, name, possition }) => {
  return (
    <>
      <div className="pt-8">
        <div className="max-w-100 w-full h-90 overflow-hidden rounded-xl">
          <img className="w-full h-full object-cover" src={img} alt="" />
        </div>
        <h1 className="font-semibold text-xl pt-7">{name}</h1>
        <p className="text-sm text-black/40 mt-1">{possition}</p>
      </div>
    </>
  );
};

export default OurTeamCards;
