import './App.css'
import { Accordion } from './components/Accordion/Accordion';
import { AccordionItem } from './components/Accordion/AccordionItem';

function App() {
  return (
      <div className="app">
          <Accordion>
             <AccordionItem title="Is it accessible?">
                Yes. It adheres to the WAI-ARIA design pattern.
              </AccordionItem>
             <AccordionItem defaultExpanded title="Is it unstyled?">
                Yes. Is it unstyled.
              </AccordionItem>
             <AccordionItem title="Can it be animated?">
                Yes, you can animate the Accordion.
              </AccordionItem>
          </Accordion>
      </div>
  )
}

export default App
