import Link from "next/link";

export default function Page() {
  return (
    <div className="container mx-auto p-6 space-y-8 bg-green-50 min-h-screen">
      {/* Welcome Section */}
      <section className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-green-700">Welcome to My Portfolio</h1>
        <p className="text-lg text-gray-700">
          Hello! I'm Redentor Balcueva Jr., a passionate student and aspiring web developer.
        </p>
      </section>

      {/* Brief Bio */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-green-600 border-b pb-2">About Me</h2>
        <p className="text-gray-800">
          I live in Alianza, San Fernando, Camarines Sur. I'm currently studying BS Information Systems at Naga College Foundation as a 3rd-year student.
          I enjoy coding, playing chess, reading tech articles, and watching tutorials to enhance my skills.
        </p>
      </section>

      {/* Navigation Links */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-green-600 border-b pb-2">Explore My Site</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link href="/about" className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition duration-300 text-center">
            <h3 className="text-xl font-semibold text-gray-800">About</h3>
            <p className="text-gray-600">Learn more about me and my hobbies.</p>
          </Link>
          <Link href="/education" className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition duration-300 text-center">
            <h3 className="text-xl font-semibold text-gray-800">Education</h3>
            <p className="text-gray-600">Check out my academic background.</p>
          </Link>
          <Link href="/contact" className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition duration-300 text-center">
            <h3 className="text-xl font-semibold text-gray-800">Contact</h3>
            <p className="text-gray-600">Get in touch with me.</p>
          </Link>
          <Link href="/hobbies" className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition duration-300 text-center">
            <h3 className="text-xl font-semibold text-gray-800">Hobbies</h3>
            <p className="text-gray-600">Discover my interests and activities.</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
