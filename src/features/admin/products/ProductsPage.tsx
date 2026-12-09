import { Badge, Button, Group, Loader, Modal, Pagination, Select, Table, Text, TextInput, Title } from '@mantine/core';
import { useDebouncedValue } from '@mantine/hooks';
import { useState } from 'react';
import { MENU_SECTIONS, SECTION_LABELS } from '../../../api/const';
import type { MenuSectionKey } from '../../../api/const';
import { useCategoriesQuery } from '../../../api/queries/categories';
import { useDeleteProduct, useProductsQuery } from '../../../api/queries/products';
import type { AdminProduct } from '../../../api/types';
import { formatPrice } from '../../../shared/formatPrice';
import { ProductForm } from './ProductForm';

const SECTION_OPTIONS = MENU_SECTIONS.map((section) => ({ value: section, label: SECTION_LABELS[section] }));

export const ProductsPage = () => {
  const [section, setSection] = useState<MenuSectionKey | null>(null);
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [search, setSearch] = useState('');
  const [debouncedSearch] = useDebouncedValue(search, 300);
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<{ product: AdminProduct | null } | null>(null);
  const [deleting, setDeleting] = useState<AdminProduct | null>(null);
  const { data: categories = [] } = useCategoriesQuery();
  const { data, isPending } = useProductsQuery({
    section,
    category_id: categoryId,
    search: debouncedSearch,
    page,
  });
  const remove = useDeleteProduct();

  return (
    <>
      <Group justify="space-between" mb="md">
        <Title order={1}>Prodotti</Title>
        <Button onClick={() => setEditing({ product: null })}>Nuovo prodotto</Button>
      </Group>
      <Group mb="md" align="flex-end">
        <TextInput
          label="Cerca"
          value={search}
          onChange={(event) => {
            setSearch(event.currentTarget.value);
            setPage(1);
          }}
        />
        <Select
          label="Sezione"
          clearable
          data={SECTION_OPTIONS}
          value={section}
          onChange={(value) => {
            setSection(MENU_SECTIONS.find((candidate) => candidate === value) ?? null);
            setCategoryId(null);
            setPage(1);
          }}
        />
        <Select
          label="Categoria"
          clearable
          data={categories
            .filter((category) => section === null || category.section === section)
            .map((category) => ({ value: String(category.id), label: category.name }))}
          value={categoryId === null ? null : String(categoryId)}
          onChange={(value) => {
            setCategoryId(value === null ? null : Number(value));
            setPage(1);
          }}
        />
      </Group>
      {isPending && <Loader />}
      {data && (
        <>
          <Table>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Nome</Table.Th>
                <Table.Th>Categoria</Table.Th>
                <Table.Th>Prezzo</Table.Th>
                <Table.Th>Vegano</Table.Th>
                <Table.Th />
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {data.data.map((product) => (
                <Table.Tr key={product.id}>
                  <Table.Td>{product.name}</Table.Td>
                  <Table.Td>
                    {SECTION_LABELS[product.category.section]} - {product.category.name}
                  </Table.Td>
                  <Table.Td>{formatPrice(product.price_cents)}</Table.Td>
                  <Table.Td>{product.is_vegan && <Badge color="green">Vegano</Badge>}</Table.Td>
                  <Table.Td>
                    <Group gap="xs" justify="flex-end">
                      <Button size="xs" variant="light" onClick={() => setEditing({ product })}>
                        Modifica
                      </Button>
                      <Button
                        size="xs"
                        color="red"
                        variant="light"
                        onClick={() => setDeleting(product)}
                      >
                        Elimina
                      </Button>
                    </Group>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
          <Group justify="space-between" mt="md">
            <Text size="sm" c="dimmed">
              {data.meta.total} prodotti
            </Text>
            <Pagination total={data.meta.last_page} value={page} onChange={setPage} />
          </Group>
        </>
      )}
      <Modal opened={deleting !== null} onClose={() => setDeleting(null)} title="Eliminare prodotto?" size="sm">
        <Text mb="md">Vuoi eliminare &quot;{deleting?.name}&quot;?</Text>
        <Group justify="flex-end">
          <Button variant="default" onClick={() => setDeleting(null)}>
            Annulla
          </Button>
          <Button
            color="red"
            loading={remove.isPending}
            onClick={() => deleting !== null && remove.mutate(deleting.id, { onSuccess: () => setDeleting(null) })}
          >
            Elimina
          </Button>
        </Group>
      </Modal>
      <Modal
        opened={editing !== null}
        onClose={() => setEditing(null)}
        title={editing?.product ? 'Modifica prodotto' : 'Nuovo prodotto'}
        size="lg"
      >
        {editing && <ProductForm product={editing.product} onDone={() => setEditing(null)} />}
      </Modal>
    </>
  );
};
