export default function Banner() {
  return (
    <section className="bg-gray-100 rounded-lg p-8 md:p-14 mb-8">
      <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-4">
        A Warm Welcome!
      </h1>
      <p className="text-gray-600 text-base md:text-lg mb-6 leading-relaxed">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsa, ipsam,
        eligendi, in quo sunt possimus non incidunt odit vero aliquid similique
        quaerat nam nobis illo aspernatur vitae fugiat numquam repellat.
      </p>
      <button
        type="button"
        className="text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 focus:outline-none cursor-pointer"
      >
        Call to action!
      </button>
    </section>
  );
}
