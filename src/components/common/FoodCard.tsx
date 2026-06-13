interface Props {
  name: string;
  price: number;
  image: string;
}

export default function FoodCard({
  name,
  price,
  image,
}: Props) {
  return (
    <div
      className="
        w-40
        flex-shrink-0

        bg-white
        rounded-2xl
        overflow-hidden

        shadow-sm
        hover:shadow-md

        transition-all
        duration-200
      "
    >
      <img
        src={image}
        alt={name}
        className="
          w-full
          h-36
          object-contain
          bg-white
          p-2
        "
      />

      <div className="px-3 pb-3">
        <h3
          className="
            text-sm
            font-medium
            truncate
          "
        >
          {name}
        </h3>

        <div
          className="
            flex
            items-center
            justify-between
            mt-3
          "
        >
          <span
            className="
              font-bold
              text-sm
            "
          >
            ₹{price}
          </span>

          <button
            className="
              w-8
              h-8
              rounded-full
              bg-orange-500
              text-white
              font-bold
            "
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}