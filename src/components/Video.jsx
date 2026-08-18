const Video = ({
  thumbnail,
  videoLink,
  profilePic,
  description,
  gamerName,
  views,
  yearAgo,
}) => {
  return (
    <div className="p-2 bg-black">
      <div className="rounded-xl overflow-hidden hover:scale-105 transition-all duration-300">
        <a href={videoLink} target="_blank" rel="noreferrer">
          <img
            src={thumbnail}
            alt={description}
            className="w-full h-60 object-cover rounded-xl"
          />
        </a>

        <div className="flex gap-3 mt-3">
          <img
            src={profilePic}
            alt={gamerName}
            className="w-10 h-10 rounded-full object-cover"
          />

          <div>
            <h3 className="text-white font-semibold">{description}</h3>

            <p className="text-gray-400">{gamerName}</p>

            <p className="text-gray-400 text-sm">
              {views} • {yearAgo}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Video;
