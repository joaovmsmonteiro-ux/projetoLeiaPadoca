import { useState } from 'react'
import './App.css'
import { Card } from './components/cards/card'
import type { BackeryData } from './interface/BackeryData';
import { useBackeryData } from './hooks/useBackeryData';

function App() {
  const { data, isLoading, isError } = useBackeryData();

  return (
    <header className="caixa_1_CABECALHO">
      <h1>Nosso Cardápio</h1>

      {isLoading && <p>Carregando...</p>}
      {isError && <p>Erro ao carregar o cardápio. Confira se o backend está rodando.</p>}

      <section className="grid_1_CABECALHO">
        {/* {data?.map(backeryData => Essa linha percorre com segurança a lista data (se ela existir) usando .map() 
        para transformar cada item backeryData em um elemento de interface no React.*/}
        
        {/*?. -> O operador de encadeamento opcional (?.) verifica se o valor à esquerda (como data ou query.data) é null 
        ou undefined antes de acessar uma propriedade ou chamar um método, retornando undefined em vez de lançar erro caso 
        não exista */}
        {data?.map(backeryData => 
          <Card
            key={backeryData.id}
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
