import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Accordion } from './Accordion';
import { AccordionItem } from './AccordionItem';

describe('Accordion Component', ()=> {
    const items = [
        { title: 'Item 1', content: 'Content 1' },
        { title: 'Item 2', content: 'Content 2', defaultExpanded: true },
        { title: 'Item 3', content: 'Content 3' },
    ];

    const renderAccordion = (props = {}) => {
        return render(
        <Accordion {...props}>
            {items.map((item, index) => (
            <AccordionItem
                key={index}
                title={item.title}
                defaultExpanded={item.defaultExpanded}
            >
                {item.content}
            </AccordionItem>
            ))}
        </Accordion>
        );
    };

    test('renders all accordion items titles', () => {
        renderAccordion();
        items.forEach(item => {
            expect(screen.getByText(item.title)).toBeInTheDocument();
        });
    });

    test('renders default expanded item content', () => {
        renderAccordion();
        expect(screen.getByText(items[1].content)).toBeVisible();
        expect(screen.queryByText(items[0].content)).not.toBeVisible();
        expect(screen.queryByText(items[2].content)).not.toBeVisible();
    });

    test('opens an item when its header is clicked', () => {
        renderAccordion();
        const header1 = screen.getByText(items[0].title);
        expect(screen.queryByText(items[0].content)).not.toBeVisible();
        fireEvent.click(header1);
        expect(screen.getByText(items[0].content)).toBeVisible();
        expect(screen.queryByText(items[1].content)).not.toBeVisible();
    });

    test('closes an open item when its header is clicked again', () => {
        renderAccordion();
        const header2 = screen.getByText(items[1].title);
        expect(screen.getByText(items[1].content)).toBeVisible();
        fireEvent.click(header2);
        expect(screen.queryByText(items[1].content)).not.toBeVisible();
    });

    test('only one item is open at a time', () => {
        renderAccordion();
        const header1 = screen.getByText(items[0].title);
        const header3 = screen.getByText(items[2].title);

        expect(screen.getByText(items[1].content)).toBeVisible();
        expect(screen.queryByText(items[0].content)).not.toBeVisible();
        expect(screen.queryByText(items[2].content)).not.toBeVisible();

        fireEvent.click(header1);
        expect(screen.getByText(items[0].content)).toBeVisible();
        expect(screen.queryByText(items[1].content)).not.toBeVisible();
        expect(screen.queryByText(items[2].content)).not.toBeVisible();

        fireEvent.click(header3);
        expect(screen.getByText(items[2].content)).toBeVisible();
        expect(screen.queryByText(items[0].content)).not.toBeVisible();
        expect(screen.queryByText(items[1].content)).not.toBeVisible();
   });

    test('sets correct aria attributes', () => {
        renderAccordion();
        const headers = items.map(item => screen.getByText(item.title).closest('button'));
        const contents = items.map(item => screen.getByText(item.content).closest('div[role="region"]'));

        expect(headers[1]).toHaveAttribute('aria-expanded', 'true');
        expect(contents[1]).not.toHaveAttribute('hidden');
        expect(headers[1]).toHaveAttribute('aria-controls', contents[1]?.id);
        expect(contents[1]).toHaveAttribute('aria-labelledby', headers[1]?.id);

        expect(headers[0]).toHaveAttribute('aria-expanded', 'false');
        expect(contents[0]).toHaveAttribute('hidden');
        expect(headers[0]).toHaveAttribute('aria-controls', contents[0]?.id);
        expect(contents[0]).toHaveAttribute('aria-labelledby', headers[0]?.id);

        fireEvent.click(headers[0]!);
        expect(headers[0]).toHaveAttribute('aria-expanded', 'true');
        expect(contents[0]).not.toHaveAttribute('hidden');
        expect(headers[1]).toHaveAttribute('aria-expanded', 'false'); 
        expect(contents[1]).toHaveAttribute('hidden');
   });


})