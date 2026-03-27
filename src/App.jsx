import { api } from './api/api'
import s from './App.module.css'
import { useEffect, useState } from 'react'
import { Card } from './components/card'

function App() {
  const [data, setData] = useState([])
  const [page, setPage] = useState(1)
  const [name, setName] = useState("")
  const [erro, setErro] = useState(false)

  useEffect(() => {
    setErro(false)

    api
      .get(`/character/?page=${page}&name=${name}`)
      .then((res) => {
        setData(res.data.results)
      })
      .catch((err) => {
        console.error("Erro na API:", err)
        setErro(true)
        setData([])
      })
  }, [page, name])

  return (
    <main>
      <h1>Rick and Morty API</h1>

      <div>
        <input
          type="number"
          value={page}
          onChange={(e) => setPage(e.target.value)}
          placeholder="Página (1-42)"
        />

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Buscar personagem"
        />
      </div>

      {erro ? (
        <h2>❌ Nenhum personagem encontrado</h2>
      ) : (
        <div className={s.wrapCards}>
          {data.map((item) => (
            <Card
              key={item.id}
              image={item.image}
              name={item.name}
              status={item.status}
              gender={item.gender}
              species={item.species}
            />
          ))}
        </div>
      )}
    </main>
  )
}

export default App