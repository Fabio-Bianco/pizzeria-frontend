import { Badge, Card, Group, Image, Text, ThemeIcon, Tooltip } from '@mantine/core';
import type { Product } from '../../api/types';
import { formatPrice } from '../../shared/formatPrice';
import { ALLERGEN_ICONS } from './allergenIcons';

export const ProductCard = ({ product }: { product: Product }) => (
  <Card withBorder padding="md" radius="md">
    {product.image_url !== null && (
      <Card.Section>
        <Image src={product.image_url} alt={product.name} h={160} loading="lazy" />
      </Card.Section>
    )}
    <Group justify="space-between" align="flex-start" mt="sm" wrap="nowrap">
      <Text fw={600}>{product.name}</Text>
      <Text fw={600}>{formatPrice(product.price_cents)}</Text>
    </Group>
    <Group gap="xs" mt={4}>
      {product.is_vegan && <Badge color="green">Vegano</Badge>}
      {product.format !== null && <Badge variant="light">{product.format}</Badge>}
      {product.abv !== null && <Badge variant="light">{product.abv}% vol.</Badge>}
    </Group>
    {product.description !== null && (
      <Text size="sm" c="dimmed" mt="xs">
        {product.description}
      </Text>
    )}
    {product.ingredients.length > 0 && (
      <Text size="sm" mt="xs">
        {product.ingredients.map((ingredient) => ingredient.name).join(', ')}
      </Text>
    )}
    {product.notes !== null && (
      <Text size="xs" c="dimmed" mt="xs">
        {product.notes}
      </Text>
    )}
    {product.allergens.length > 0 && (
      <Group gap={6} mt="sm">
        {product.allergens.map((allergen) => {
          const AllergenIcon = ALLERGEN_ICONS[allergen.code];
          return (
            <Tooltip key={allergen.id} label={allergen.name}>
              <ThemeIcon variant="light" color="orange" size="sm" aria-label={allergen.name} role="img">
                <AllergenIcon size={14} />
              </ThemeIcon>
            </Tooltip>
          );
        })}
      </Group>
    )}
  </Card>
);
