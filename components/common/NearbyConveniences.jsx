import {
  FaShoppingBasket,
  FaClinicMedical,
  FaCoffee,
  FaSubway,
  FaTree,
  FaMapMarkerAlt,
} from "react-icons/fa";

const ICONS = {
  groceries: FaShoppingBasket,
  pharmacy: FaClinicMedical,
  cafes: FaCoffee,
  metro: FaSubway,
  parks: FaTree,
};

export default function NearbyConveniences({ data }) {
  if (!data?.categories?.length) return null;

  return (
    <section aria-labelledby="nearby-conveniences">
      <div className="mb-6">
        <h2
          id="nearby-conveniences"
          className="text-2xl font-bold tracking-tight text-gray-900 w-full mb-3"
        >
          {data.heading || "Location & Nearby Conveniences"}
        </h2>
        <div className="border-[5px] w-[60px] border-b border-brandColor"></div>
        {data.intro && (
          <p className="mt-4 text-lg text-gray-600 max-w-3xl">{data.intro}</p>
        )}
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        {data.categories.map((cat) => {
          const Icon = ICONS[cat.icon] || FaMapMarkerAlt;
          return (
        <div
  key={cat.title}
  className="w-full md:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)] border border-gray-300 p-6 rounded-lg bg-gray-50"
>
              <div className="flex items-center mb-4">
                <div className="p-3 rounded-full shadow-md bg-white mr-3">
                  <Icon className="text-brandColor w-6 h-6" />
                </div>
                <h3 className="font-semibold text-lg text-gray-900 leading-tight">
                  {cat.title}
                </h3>
              </div>

              <ul className="flex flex-col gap-3">
                {cat.places.map((place) => (
                  <li
                    key={place.name}
                    className="flex items-end text-sm font-bold text-gray-900"
                  >
                    <span className="min-w-0">{place.name}</span>
                    <span className="flex-grow border-b border-dashed border-gray-400 mx-3 mb-1 min-w-[16px]"></span>
                    <span className="whitespace-nowrap text-gray-900">
                      {place.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}