import './style.css'

const versione = 'Versione 2'

const avvisi = [
  'Lezione su CodePipeline e GitHub',
  'Laboratorio: deploy automatico su S3',
  'Ricordate di cancellare le risorse',
]

document.querySelector('#app').innerHTML = `
  <header>
    <h1>Bacheca Corso</h1>
    <span class="versione">${versione}</span>
  </header>
  <ul>
    ${avvisi.map((a) => `<li>${a}</li>`).join('')}
  </ul>
`
