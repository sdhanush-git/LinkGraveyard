import Header from "../components/Header";
import Form from "./Form";

const LinkGraveyard = () => {
  return (
    <div>
      <Header />

      <div className="relative min-h-screen overflow-hidden bg-white">
        {/* Background */}
        <div className="absolute inset-0 -z-10 bg-[url('https://preline.co/assets/svg/examples/polygon-bg-element.svg')] bg-no-repeat bg-top bg-cover opacity-60"></div>

        {/* Main Content */}
        <main className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Save a link before it gets lost.
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-600 sm:text-base">
              A simple place to save, organize, and revisit the links you never
              want to lose.
            </p>
          </div>

          {/* Form */}
          <Form />

          <p className="mt-6 text-center text-xs text-gray-400">
            Your links, all in one quiet place.
          </p>
        </main>
      </div>
    </div>
  );
};

export default LinkGraveyard;
