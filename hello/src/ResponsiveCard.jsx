function ResponsiveCard({ image, category, title, description, date }) {
  return (
    <div className="flex flex-col md:flex-row portrait:bg-green-500 landscape:bg-blue-500 p-4 rounded-xl text-white text-left shadow-md">
      {/* ส่วนรูปภาพ */}
      <div className="w-full md:w-1/3">
        {image && (
          <img
            src={image}
            alt={title}
            className="w-full h-48 md:h-full object-cover rounded-lg"
          />
        )}
      </div>

      {/* ส่วนเนื้อหา */}
      <div className="w-full md:w-2/3 mt-4 md:mt-0 md:ml-4 flex flex-col justify-center">
        {category && (
          <span className="text-xs font-semibold uppercase tracking-wider bg-white/20 px-2.5 py-1 rounded-full w-fit">
            {category}
          </span>
        )}
        <h2 className="text-2xl font-bold text-white mt-2">{title}</h2>
        <p className="mt-2 text-white/90">{description}</p>
        {date && <p className="mt-4 text-sm text-white/75">{date}</p>}
      </div>
    </div>
  );
}

export default ResponsiveCard;
