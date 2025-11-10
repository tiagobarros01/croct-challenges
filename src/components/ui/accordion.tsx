import { useState, useContext, createContext } from 'react'

interface AccordionContextProps {
    accordionItemId: string,
    toggleAccordion: (value: string) => void;
}

const AccordionContext = createContext<AccordionContextProps>({} as AccordionContextProps)

export function Accordion({ children }: { children: React.ReactNode }) {

    const [accordionItemId, setAccordionItemId] = useState<string>("")

    function toggleAccordion(uniqueAccordiomItemId: string) {
        if (uniqueAccordiomItemId === accordionItemId) {
            setAccordionItemId("")
            return
        }
        setAccordionItemId(uniqueAccordiomItemId)
    }

    return (
        <AccordionContext.Provider value={{
            accordionItemId,
            toggleAccordion
        }}>
            <div className="border border-[#DBD8E0] rounded-[6px] ">
                {children}
            </div>
        </AccordionContext.Provider>
    )
}


export function useAccordion() {
    const context = useContext(AccordionContext)

    return context
}
