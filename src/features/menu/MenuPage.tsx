import { Accordion, Alert, Button, Container, Group, Loader, Switch, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useMenuQuery } from '../../api/queries/menu';
import type { Menu } from '../../api/types';
import { AllergenFilterModal } from './AllergenFilterModal';
import { MenuSection } from './MenuSection';
import { useMenuFilters } from './useMenuFilters';

const MenuContent = ({ menu }: { menu: Menu }) => {
  const [opened, { open, close }] = useDisclosure(false);
  const { vegan, setVegan, excludedAllergenIds, setExcludedAllergenIds, filteredSections } = useMenuFilters(
    menu.sections,
    menu.allergens,
  );

  return (
    <>
      <Group my="md">
        <Switch label="Solo vegano" checked={vegan} onChange={(event) => setVegan(event.currentTarget.checked)} />
        <Button variant="light" onClick={open}>
          Allergeni{excludedAllergenIds.length > 0 ? ` (${excludedAllergenIds.length})` : ''}
        </Button>
      </Group>
      <AllergenFilterModal
        opened={opened}
        onClose={close}
        allergens={menu.allergens}
        excludedAllergenIds={excludedAllergenIds}
        onChange={setExcludedAllergenIds}
      />
      {filteredSections.length === 0 ? (
        <Text c="dimmed">Nessun prodotto corrisponde ai filtri.</Text>
      ) : (
        <Accordion multiple defaultValue={filteredSections.map((section) => section.section)}>
          {filteredSections.map((section) => (
            <MenuSection key={section.section} section={section} />
          ))}
        </Accordion>
      )}
    </>
  );
};

export const MenuPage = () => {
  const { data, isPending, isError } = useMenuQuery();

  return (
    <Container component="main" size="lg" py="xl">
      <Title order={1}>Menu</Title>
      {isPending && <Loader mt="md" />}
      {isError && (
        <Alert color="red" mt="md">
          Impossibile caricare il menu.
        </Alert>
      )}
      {data && <MenuContent menu={data} />}
    </Container>
  );
};
