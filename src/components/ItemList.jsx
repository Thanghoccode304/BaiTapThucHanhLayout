const items = [
  {
    id: 1,
    title: "Card title",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque.",
  },
  {
    id: 2,
    title: "Card title",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo magni sapiente, tempore debitis beatae culpa natus architecto.",
  },
  {
    id: 3,
    title: "Card title",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque.",
  },
  {
    id: 4,
    title: "Card title",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo magni sapiente, tempore debitis beatae culpa natus architecto.",
  },
];

export default function ItemList() {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {items.map((item) => (
        <div
          key={item.id}
          className="bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col text-center overflow-hidden"
        >
          <div className="bg-gray-300 h-44 flex items-center justify-center text-gray-500 text-xl font-medium">
            500 x 325
          </div>

          <div className="p-5 flex-1">
            <h5 className="mb-2 text-xl font-semibold tracking-tight text-gray-900">
              {item.title}
            </h5>
            <p className="text-sm text-gray-600 leading-relaxed">
              {item.description}
            </p>
          </div>

          <div className="bg-gray-50 border-t border-gray-200 p-4">
            <button
              type="button"
              className="text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 focus:outline-none cursor-pointer"
            >
              Find Out More!
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}
