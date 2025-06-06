// src/components/FaqSection.tsx
import { Accordion, Title } from '@mantine/core';

const faqData = [
  {
    question: 'What is this app for?',
    answer: 'This app is designed to help our internal sales team showcase our projects and services offline. This app is designed to help our internal sales team showcase our projects and services offline. ',
  },
  {
    question: 'Can I use the app without an internet connection?',
    answer: 'Yes, the app is built using Electron and works fully offline.',
  },
  {
    question: 'How often is the content updated?',
    answer: 'Content is updated manually by syncing with the latest available internal database before each field visit.',
  },
  {
    question: 'Who do I contact if something breaks?',
    answer: 'Reach out to the internal IT support team for any issues or feature requests.',
  },
];

const FAQSection = () => {
  return (
    <div style={{ paddingTop: '20vh' }}>
      <Title order={2} mb="md">Frequently Asked Questions</Title>
      <Accordion>
        {faqData.map((item, index) => (
          <Accordion.Item key={index} value={item.question}>
            <Accordion.Control style={{ fontSize: 20 }}>{item.question}</Accordion.Control>
            <Accordion.Panel style={{ paddingTop: 12, paddingBottom: 12, paddingRight: '16vw' }}>{item.answer}</Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  );
}

export default FAQSection