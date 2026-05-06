function Card({ data }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 px-6 pb-10">
      {data.map((ele) => (
        <div
          key={ele.id}
          className="bg-black rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300"
        >
          <img
            src={ele.thumbnail}
            alt={ele.title}
            className="w-full h-44 object-cover"
          />

          <div className="p-4 space-y-3">
            <h2 className="text-lg font-semibold text-white truncate">
              {ele.title}
            </h2>

            <p className="text-sm text-gray-300 line-clamp-3">
              {ele.description}
            </p>

            <div className="flex flex-wrap gap-2 text-xs">
              <span className="bg-gray-800 text-gray-300 px-2 py-1 rounded">
                {ele.category}
              </span>
              <span className="bg-gray-800 text-gray-300 px-2 py-1 rounded">
                {ele.brand}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Card;
