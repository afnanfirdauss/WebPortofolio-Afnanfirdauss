export default function Home() {
return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-gray-100 text-center p-6">
    <h1 className="text-5xl font-bold text-gray-900">
        Welcome to My Website
    </h1>

    <p className="mt-4 text-gray-600">
        Website dibuat menggunakan React JS dan Tailwind CSS.
    </p>

    <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
        Get Started
    </button>
    </section>
);
}
