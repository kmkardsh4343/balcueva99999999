export default function About() {
  return (
    <div className="container mx-auto p-8 bg-blue-50 min-h-screen rounded-lg shadow-xl">
      {/* Heading */}
      <h1 className="text-4xl font-extrabold mb-6 pb-2 border-b-4 border-blue-300 text-blue-700">
        About Me
      </h1>

      {/* Brief Bio */}
      <div className="space-y-4">
        <p className="text-xl font-medium text-gray-800 bg-white p-4 rounded-md shadow-inner">
          Hello! I'm Redentor Balcueva Jr., a passionate student and aspiring web developer.
        </p>
        <p className="text-xl font-medium text-gray-800 bg-white p-4 rounded-md shadow-inner">
          I live in Alianza, San Fernando, Camarines Sur. I'm currently studying BS Information Systems at Naga College Foundation as a 3rd-year student.
        </p>
        <p className="text-xl font-medium text-gray-800 bg-white p-4 rounded-md shadow-inner">
          I enjoy coding, playing chess, reading tech articles, and watching tutorials to enhance my skills.
        </p>
      </div>
    </div>
  );
}
