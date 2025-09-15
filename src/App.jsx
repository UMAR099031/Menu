import React from 'react'
import {useState, useEffect} from 'react' 
import { getPizza } from './api/pizzaApi'
import './App.css'
const App = () => {
  const [menu, setMenu] = useState([])
  const [menuName,setMenuName] = useState('pizza')
  const [data, setData] = useState({
    name: '',
    price: '',
    description: '',
    image: '',
    sizes: [25,30,35],
    type: ["Традиционное", "Тонкое"]
  })

const onChange = ({target}) => {
  setData({
    ...data,//SPEAT //REST
    [target.name]: target.value
  })
}
const onSubmit = (e) => {
  e.preventDefault()
  console.log(data)
}
  useEffect(() => {
    getPizza().then(data => {
      setMenu(data)
    })
  },[])
  if (menu.length === 0) {
    return <h1>Loading...</h1>
  }

const menus = Object.keys(menu[0])

  return (
    <div>
      <div className='menu'>
       {menus.map(m => <button onClick={() => setMenuName(m)} key={m}>{m}</button>)}
       <button onClick={() => setMenuName('pizza')} className='last-btn'>add new product</button>
      </div>
      <div className='modal'>
        <form onSubmit={onSubmit}>
          <input onChange={onChange} type="text " name='name' placeholder=' enter name' /><br />
          <input onChange={onChange} type="number" name='price' placeholder=' enter price' /><br />
          <textarea onChange={onChange} name="desc" placeholder=' enter description'></textarea> <br />
          <input onChange={onChange}  type="url" name='image' placeholder=' enter url' /><br />
          <button onChange={onChange} type='submit'>add</button>

        </form>
      </div>
      <div className='items'>
        {menu[0][menuName].map( item => {
          return (
            <div key={item.name}>
              <img width={200} src={item.image} alt="" />
              <h4>{item.name} {item.price}com</h4>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default App


//эгерде стэйт озгорсо перерисовка боло берет
