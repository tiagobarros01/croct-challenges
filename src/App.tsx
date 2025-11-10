import './App.css'
import {Accordion} from "./components/ui/accordion"
import {AccordionItem} from "./components/ui/accordion-item"

function App() {
  return (
      <div>
          <Accordion>
            <AccordionItem title="Teste">
              <p>Conteudo do teste 1</p>
            </AccordionItem>
            <AccordionItem title="Teste 1" defaultExpanded={true}>
              <p>Conteudo do teste 1</p>
              </AccordionItem>
            <AccordionItem title="Teste 2" >
              <p>Conteudo do teste 1</p>
              </AccordionItem>
            <AccordionItem title="Teste 3" >
              <p>Conteudo do teste 1</p>
              </AccordionItem>
            <AccordionItem title="Teste 4" >
              <p>Conteudo do teste 1</p>
              </AccordionItem>
          </Accordion>

      </div>
  )
}

export default App
