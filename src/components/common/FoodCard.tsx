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
    <div className="bg-white rounded-2xl p-3 shadow-sm">
      <img
        src={image}
        alt={name}
        className="w-full h-24 object-cover rounded-xl"
      />

      <h3 className="font-medium mt-2 text-sm">
        {name}
      </h3>

      <div className="flex items-center justify-between mt-2">
        <span className="font-semibold">
          ₹{price}
        </span>

        <button
          className="
            bg-orange-500
            text-white
            w-8
            h-8
            rounded-full
          "
        >
          +
        </button>
      </div>
    </div>
  );
}