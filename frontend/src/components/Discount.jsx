import React, {useState} from 'react'

export default function Discount() {

    const [submit, setSubmit] = useState(false)

    async function PostDiscountFromAPI(e){

        e.preventDefault()
        const formData = new FormData(e.target)

        const resp = await fetch('http://localhost:3333/sale/send', {
            method: 'POST', 
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username: formData.get('username'),
                phone: formData.get('phone'),
                email: formData.get('email'),
            })
          })

        const data = await resp.json
        console.log(data)
        
        if(resp.ok && !submit && formData.get('username') && formData.get('phone') && formData.get('email')){
          setSubmit(true)
          alert('Успешно! скидка придет к вам на почту')
        }
        else if(submit){
          alert('Вы уже получали купон с этого устройства')
        }
        else{
          alert('Неизвестная ошибка, попробуйте еще раз')
        }

    }

  return (
    <div className='mx-10 bg-[linear-gradient(90deg,#339933_0%,#0B710B_100%)] mb-20'>
      <h3 className='text-6xl text-center text-white font-bold pt-8 pb-6'>5% off on the first order</h3>
      <div className='flex'>
        <img src="/src/assets/image.png" className='ml-8'></img>
        <div className='w-full'>
          <form className='flex flex-col gap-4 pt-8' onSubmit={(e) => PostDiscountFromAPI(e)}>
              <input className='border py-4 px-8 mr-8 border-white rounded-sm placeholder:text-white focus:outline-none focus:text-white text-white' type="text" name="username" placeholder='Name'></input>
              <input className='border py-4 px-8 mr-8 border-white rounded-sm placeholder:text-white focus:outline-none focus:text-white text-white' type="text" name="phone" placeholder='Phone number'></input>
              <input className='border py-4 px-8 mr-8 border-white rounded-sm placeholder:text-white focus:outline-none focus:text-white text-white' type="text" name="email" placeholder='Email'></input>
              <button className='border py-4 mt-4 px-8 mr-8 border-white rounded-sm text-black bg-white font-semibold text-xl '>Get a discount</button>
          </form>
        </div>
      </div>
    </div>
  )
}
