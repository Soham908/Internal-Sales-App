import { useState } from 'react';
import { Burger, Container, Group } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import './Navbar.css';

const links = [
  { link: '#services', label: 'Services' },
  { link: '#brands', label: 'Brands' },
  { link: '#digital-marketing', label: 'Digital Marketing' },
];

const Navbar = () => {
  const [opened, { toggle }] = useDisclosure(false);
  const [active, setActive] = useState(links[0].link);

  const scrollToSection = (id: string) => {
    console.log(id)
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const items = links.map((link) => (
    <a
      key={link.label}
      href={link.link}
      className="link"
      data-active={active === link.link || undefined}
      onClick={(event) => {
        event.preventDefault(); // prevent default anchor behavior
        setActive(link.link);

        const targetId = link.link.replace('#', '');
        scrollToSection(targetId);
      }}
    >
      {link.label}
    </a>
  ));

  return (
    <header className="header">
      <Container size="xl" className="inner">
        {/* <a href='/'><img src={`${import.meta.env.BASE_URL}Zeist-logo.svg`} style={{ width: 40 }} alt="Company Logo" className="logo" /> </a> */}
        <Group gap={5} visibleFrom="xs">
          {items}
        </Group>
        <Burger opened={opened} onClick={toggle} hiddenFrom="xs" size="sm" />
      </Container>
    </header>
  );
}

export default Navbar