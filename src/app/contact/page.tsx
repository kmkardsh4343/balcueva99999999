export default function Contact() {
  return (
    // Added a soft background color (bg-yellow-50) and min-h-screen for full height
    <div className="container mx-auto p-8 bg-yellow-50 min-h-screen rounded-lg shadow-xl">
      
      {/* Heading */}
      <h1 className="text-4xl font-extrabold mb-6 pb-2 border-b-4 border-indigo-300 text-indigo-700">
        Contact
      </h1>
      
      {/* Address */}
      <p className="text-xl font-medium text-gray-800 bg-white p-4 rounded-md shadow-inner">
        📍 I live in **Alianza, San Fernando, Camarines Sur.**
      </p>

      {/* Contact Details */}
      <div className="mt-8 space-y-4">
        <p className="text-xl font-medium text-gray-800 bg-white p-4 rounded-md shadow-inner">
          📧 Email: <a href="mailto:redentor@example.com" className="text-blue-600 hover:underline">redentor@example.com</a>
        </p>
        <p className="text-xl font-medium text-gray-800 bg-white p-4 rounded-md shadow-inner">
          📱 Phone: <a href="tel:+1234567890" className="text-blue-600 hover:underline">+1 (234) 567-890</a>
        </p>
      </div>
      
    </div>
  );
}
