import { Accordion, SimpleGrid, Title } from '@mantine/core';
import { SECTION_LABELS } from '../../api/const';
import type { MenuSectionData } from '../../api/types';
import { ProductCard } from './ProductCard';

export const MenuSection = ({ section }: { section: MenuSectionData }) => (
  <Accordion.Item value={section.section}>
    <Accordion.Control>
      <Title order={2}>{SECTION_LABELS[section.section]}</Title>
    </Accordion.Control>
    <Accordion.Panel>
      {section.categories.map((category) => (
        <section key={category.id}>
          <Title order={3} my="md">
            {category.name}
          </Title>
          <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }}>
            {category.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </SimpleGrid>
        </section>
      ))}
    </Accordion.Panel>
  </Accordion.Item>
);
