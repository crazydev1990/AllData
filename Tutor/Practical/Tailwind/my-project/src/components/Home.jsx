import React from 'react'

const Home = () => {
  return (
    <>
      <div className="container mx-auto grid grid-cols-2 gap-4 p-4">
        <div className="bg-blue-500 text-white p-4 text-center rounded">
            <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScEI1VeGL9S9nGYX24X_3Nhrm1iTOvpXLWtxAQqTYq8w&s=10' alt='Logo' className="w-[120px] h-[120px] object-cover"/>
        </div>
        <div className="bg-green-500 text-white p-4 text-center rounded">
            <p className="bg-brand-green text-white text-normal-text">I m inside Home component</p>
            <p className="text-[#b07011] text-[13px]">Home component is a functional component.</p>
            <p className="text-sky-600 text-center bg-rose-800">Lorem ipsum dolor sit amet consectetur adipisicing elit. Id, odio pariatur, a esse aperiam, nulla veritatis cum rerum eveniet nostrum earum quidem ut corporis nam.</p>
        </div>
      </div>
    </>
  )
}

export default Home
