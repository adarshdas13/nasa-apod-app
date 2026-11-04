export default function Main(props) {
  const { data } = props
  const item = Array.isArray(data) ? data[0] : data

  return (
    <div className="imgContainer">
      {item?.media_type === "video" ? (
        <iframe
          src={item.url}
          title={item.title || "NASA Astronomy Video"}
          className="bgImage"
          allow="autoplay; encrypted-media"
          allowFullScreen
        />
      ) : (
        <img
          src={item?.hdurl || item?.url}
          alt={item?.title || "NASA Astronomy Picture"}
          className="bgImage"
        />
      )}
    </div>
  )
}
