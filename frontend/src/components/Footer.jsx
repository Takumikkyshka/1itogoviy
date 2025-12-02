import React from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { NavLink } from 'react-router'


export default function Footer() {

  const position = [55.7128, 37.6250]

  return (
    <div className='mx-10 mb-20'>
      <div>
        <h2 className='text-6xl font-bold'>Contact</h2>
      </div>
      <div>
        <div className='flex mb-8 mt-10 gap-8'>
            <div className='pl-8 bg-[#F1F3F4] flex-[2]'>
                <p className='text-xl mt-8 text-[#8B8B8B]'>Phone</p>
                <p className='text-4xl font-bold mt-4 mb-8'>+7 (499) 350-66-04</p>
            </div>
            <div className='pl-8 bg-[#F1F3F4] flex-[1]'>
                <p className='text-xl mt-8 text-[#8B8B8B]'>Socials</p>
                <div className='flex gap-4 mt-4 mb-8'>
                    <NavLink to="/">
                      <img src="/src/assets/Vector.svg"></img>
                    </NavLink>
                    <NavLink to="/">
                      <img src="/src/assets/ic-whatsapp.svg"></img>
                    </NavLink>
                </div>
            </div>
        </div>
        <div className='flex mb-8 mt-10 gap-8'>
            <div className='pl-8 bg-[#F1F3F4] flex-[2]'>
                <p className='text-xl mt-8 text-[#8B8B8B]'>Address</p>
                <p className='text-4xl font-bold mt-4 mb-8'>Dubininskaya Ulitsa, 96, Moscow, Russia, 115093</p>
            </div>
            <div className='pl-8 bg-[#F1F3F4] flex-[1]'>
                <p className='text-xl mt-8 text-[#8B8B8B]'>Working Hours</p>
                <p className='text-4xl font-bold mt-4 mb-8'>24 hours a day</p>
            </div>
        </div>
        <div className='mt-10 mb-8'>
          <MapContainer center={position} zoom={15} style={{ height: '350px', width: '100%', borderRadius: '8px' }} scrollWheelZoom={false} zoomControl={false} >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={position}>
              <Popup>
                <div className='my-0 py-0'>
                    <p className='text-xl font-bold'>IThub college</p>
                    <p>Dubininskaya Ulitsa, 96, Moscow, Russia, 115093</p>
                    <div className='flex gap-4 items-center'>
                        <p className='text-xl'>4.3</p>
                        <div className='flex text-2xl'>
                            <div className='text-yellow-400'>★★★★</div>
                            <div>★</div>
                        </div>
                        <a className='text-xl underline cursor-pointer' href="">22 rewiews</a>
                    </div>
                    <a className='text-xl underline cursor-pointer' href="">View larger map</a>
                </div>
              </Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>
    </div>
  )
}
