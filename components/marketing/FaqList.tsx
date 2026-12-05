"use client";

import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from "@ui-sdk/react/accordion";
import { Icon } from "@/components/lb/Icon";

/* Questions and answers: ui-sdk's accordion (headings, buttons, find in page), one open at a time. */
export function FaqList({ items }: { items: { id: string; q: string; a: string }[] }) {
  return (
    <Accordion collapsible hiddenUntilFound className="faq-list">
      {items.map((i) => (
        <AccordionItem key={i.id} value={i.id} className="faq-item">
          <AccordionHeader className="faq-h">
            <AccordionTrigger className="faq-trigger">
              <span>{i.q}</span>
              <Icon name="chevronDown" />
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel className="faq-panel">
            <p className="t-body muted">{i.a}</p>
          </AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
