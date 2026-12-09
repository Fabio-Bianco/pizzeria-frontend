import { Badge, Button, Group, Loader, Modal, Table, Title } from '@mantine/core';
import { useState } from 'react';
import { useDeleteIngredient, useIngredientsQuery } from '../../../api/queries/ingredients';
import type { Ingredient } from '../../../api/types';
import { IngredientForm } from './IngredientForm';

export const IngredientsPage = () => {
  const { data, isPending } = useIngredientsQuery();
  const remove = useDeleteIngredient();
  const [editing, setEditing] = useState<{ ingredient: Ingredient | null } | null>(null);

  return (
    <>
      <Group justify="space-between" mb="md">
        <Title order={1}>Ingredienti</Title>
        <Button onClick={() => setEditing({ ingredient: null })}>Nuovo ingrediente</Button>
      </Group>
      {isPending && <Loader />}
      {data && (
        <Table>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Nome</Table.Th>
              <Table.Th>Pomodoro</Table.Th>
              <Table.Th>Allergeni</Table.Th>
              <Table.Th />
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {data.map((ingredient) => (
              <Table.Tr key={ingredient.id}>
                <Table.Td>{ingredient.name}</Table.Td>
                <Table.Td>{ingredient.is_tomato && <Badge color="red">Pomodoro</Badge>}</Table.Td>
                <Table.Td>{ingredient.allergens.map((allergen) => allergen.name).join(', ')}</Table.Td>
                <Table.Td>
                  <Group gap="xs" justify="flex-end">
                    <Button size="xs" variant="light" onClick={() => setEditing({ ingredient })}>
                      Modifica
                    </Button>
                    <Button
                      size="xs"
                      color="red"
                      variant="light"
                      onClick={() => window.confirm(`Eliminare "${ingredient.name}"?`) && remove.mutate(ingredient.id)}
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
        title={editing?.ingredient ? 'Modifica ingrediente' : 'Nuovo ingrediente'}
      >
        {editing && <IngredientForm ingredient={editing.ingredient} onDone={() => setEditing(null)} />}
      </Modal>
    </>
  );
};
