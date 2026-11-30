import { useState } from 'react'
import './App.css'
import { Card } from './components/cards/card'
import type { BackeryData } from './interface/BackeryData';

function App() {
  const data: BackeryData[] = [];

  return (
    <header className="caixa_1_CABECALHO">
      <h1>Nosso Cardápio</h1>
      <section className="grid_1_CABECALHO">
        {data.map(backeryData => 
          <Card
            price={backeryData.price}
            title={backeryData.title}
            image={backeryData.image}
          />
        )}
      </section>
    </header>
  )
}

export default App
