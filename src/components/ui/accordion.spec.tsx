import { render, screen } from "@testing-library/react"
import { Accordion } from "./accordion"
import { AccordionItem } from "./accordion-item"
import userEvent from "@testing-library/user-event"

function renderAccordion() {
    render(
        <Accordion>
            <AccordionItem title="Teste 1">
                <p>Conteudo do teste 1</p>
            </AccordionItem>
            <AccordionItem title="Teste 2" defaultExpanded={true}>
                <p>Conteudo do teste 2</p>
            </AccordionItem>
        </Accordion>
    )
}

describe('Accordion', () => {
    it('should render an expanded accordion if it has attribute defaultExpanded', () => {
        renderAccordion()

        const selectedAccordion = screen.getByText("Conteudo do teste 2")

        expect(selectedAccordion).toBeInTheDocument()

    })


    it('should render only one accordion item per accordion', async () => {
        renderAccordion()

        const selectedAccordionButton = screen.getByText("Teste 1")

        const secondSelectedAccordion = screen.getByText("Conteudo do teste 2")

        await userEvent.click(selectedAccordionButton)

        const firstSelectedAccordion = screen.getByText("Conteudo do teste 1")

        expect(firstSelectedAccordion).toBeInTheDocument()
        expect(secondSelectedAccordion).not.toBeInTheDocument()

    })
})
