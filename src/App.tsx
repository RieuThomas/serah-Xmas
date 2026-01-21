import './App.css'
import Modal from './component/Modal'

function App() {
  let arrayXmas = []
  for (let i = 1 ; i < 11 ; i++) {
    arrayXmas.push({cat:`/chat_${i}.png`, serah:`serah_${i}.png`})
  }

  return (
    <>
    <img src="/background.jpg" alt="background"  className='back'/>
    <h1>Cat'In Mood</h1>
    <h2>What is my cat mode today ?</h2>
    <section className='cat-section'>
      {arrayXmas.map((item) => (
      <Modal item={item}/>
    ))

    }
    </section>
    

    </>
  )
}

export default App
