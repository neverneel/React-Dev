import React from 'react'

function Card({username}) {
    console.log(username);
    
  return (
    <div className="max-w-sm mx-auto bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Card Image */}
      <img
        className="w-full h-48 object-cover"
        src="https://via.placeholder.com/400x200"
        alt="Card"
      />

      {/* Card Content */}
      <div className="p-4">
        <h2 className="text-xl font-semibold text-gray-800">{username}</h2>
        <p className="mt-2 text-gray-600 text-sm">
          This is a simple card built with React and Tailwind CSS. You can
          customize it easily.
        </p>

        {/* Card Button */}
        <button className="mt-4 px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded hover:bg-blue-600 transition-colors">
          Learn More
        </button>
      </div>
    </div>
  )
}

export default Card
