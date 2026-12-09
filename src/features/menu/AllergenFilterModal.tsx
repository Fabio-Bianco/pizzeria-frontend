import { Checkbox, Modal, Stack } from '@mantine/core';
import type { Allergen } from '../../api/types';

type Props = {
  opened: boolean;
  onClose: () => void;
  allergens: Allergen[];
  excludedAllergenIds: number[];
  onChange: (ids: number[]) => void;
};

export const AllergenFilterModal = ({ opened, onClose, allergens, excludedAllergenIds, onChange }: Props) => (
  <Modal opened={opened} onClose={onClose} title="Escludi allergeni">
    <Checkbox.Group
      value={excludedAllergenIds.map(String)}
      onChange={(values) => onChange(values.map(Number))}
      label="Nascondi i prodotti che contengono"
    >
      <Stack mt="xs" gap="xs">
        {allergens.map((allergen) => (
          <Checkbox key={allergen.id} value={String(allergen.id)} label={allergen.name} />
        ))}
      </Stack>
    </Checkbox.Group>
  </Modal>
);
