/**
 * Ticket Requirements (KT-1):
 * 1. Check discount percentage on creation.
 * 2. If discount >= 20%, append a badge (updated to "HOT DEAL" per PM comment).
 * 3. Store calculated price.
 *
 * Comments from ticket:
 * - ProductManager_Sarah: Use "HOT DEAL" instead of "SALE" for urgency
 * - DesignLead_Mike: Use Red color (#FF0000) for visibility
 */

interface Badge {
  label: string;
  color: string;
}

interface Product {
    id: number;
    name: string;
    originalPrice: number;
    discountPercent: number;
    finalPrice: number;
    badge?: Badge;
  }

  function createProduct(
    name: string,
    price: number,
    discount: number
  ): Product {
    const finalPrice = price - (price * (discount / 100));

    // Apply "HOT DEAL" badge if discount is 20% or higher (KT-1 requirement #2)
    const badge: Badge | undefined = discount >= 20
      ? { label: 'HOT DEAL', color: '#FF0000' }
      : undefined;

    return {
      id: Math.floor(Math.random() * 1000),
      name,
      originalPrice: price,
      discountPercent: discount,
      finalPrice,
      badge,
    };
  }

  // --- Test Cases ---

  // Case A: Low discount (Should have NO badge)
  const standardItem = createProduct("Generic T-Shirt", 25.00, 10);
  console.log("--- Standard Item ---");
  console.log(standardItem);

  // Case B: High discount (Should have "HOT DEAL" badge)
  const dealItem = createProduct("Noise Cancelling Headphones", 300.00, 25);
  console.log("\n--- Deal Item ---");
  console.log(dealItem);

  // Case C: Edge case exactly 20% (Should have "HOT DEAL" badge)
  const edgeItem = createProduct("Winter Jacket", 100.00, 20);
  console.log("\n--- Edge Case Item (20%) ---");
  console.log(edgeItem);