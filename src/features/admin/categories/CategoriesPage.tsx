import { Button, Group, Loader, Modal, Table, Title } from '@mantine/core';
import { useState } from 'react';
import { SECTION_LABELS } from '../../../api/const';
import { useCategoriesQuery, useDeleteCategory } from '../../../api/queries/categories';
import type { Category } from '../../../api/types';
import { CategoryForm } from './CategoryForm';

export const CategoriesPage = () => {
  const { data, isPending } = useCategoriesQuery();
  const remove = useDeleteCategory();
  const [editing, setEditing] = useState<{ category: Category | null } | null>(null);

  return (
    <>
      <Group justify="space-between" mb="md">
        <Title order={1}>Categorie</Title>
        <Button onClick={() => setEditing({ category: null })}>Nuova categoria</Button>
      </Group>
      {isPending && <Loader />}
      {data && (
        <Table>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Sezione</Table.Th>
              <Table.Th>Nome</Table.Th>
              <Table.Th>Bianca</Table.Th>
              <Table.Th>Posizione</Table.Th>
              <Table.Th />
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {data.map((category) => (
              <Table.Tr key={category.id}>
                <Table.Td>{SECTION_LABELS[category.section]}</Table.Td>
                <Table.Td>{category.name}</Table.Td>
                <Table.Td>{category.is_white ? 'Sì' : 'No'}</Table.Td>
                <Table.Td>{category.position}</Table.Td>
                <Table.Td>
                  <Group gap="xs" justify="flex-end">
                    <Button size="xs" variant="light" onClick={() => setEditing({ category })}>
                      Modifica
                    </Button>
                    <Button
                      size="xs"
                      color="red"
                      variant="light"
                      onClick={() => window.confirm(`Eliminare "${category.name}"?`) && remove.mutate(category.id)}
                    >
                      Elimina
                    </Button>
                  </Group>
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      )}
      <Modal
        opened={editing !== null}
        onClose={() => setEditing(null)}
        title={editing?.category ? 'Modifica categoria' : 'Nuova categoria'}
      >
        {editing && <CategoryForm category={editing.category} onDone={() => setEditing(null)} />}
      </Modal>
    </>
  );
};
