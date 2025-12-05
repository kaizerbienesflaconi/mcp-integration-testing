/**
 * Ticket Requirements:
 * 1. Check discount percentage on creation.
 * 2. If discount >= 20%, append "Sale" badge.
 * 3. Store calculated price.
 */

interface Product {
    id: number;
    name: string;
    originalPrice: number;
    discountPercent: number;
    finalPrice: number;
  }
  
  function createProduct(
    name: string, 
    price: number, 
    discount: number
  ): Product {
    return {
      id: Math.floor(Math.random() * 1000),
      name,
      originalPrice: price,
      discountPercent: discount,
      finalPrice: price - (price * (discount / 100)),
    };
  }
  
  // --- Test Cases ---
  
  // Case A: Low discount (Should have NO badge)
  const standardItem = createProduct("Generic T-Shirt", 25.00, 10);
  console.log("--- Standard Item ---");
  console.log(standardItem);
  
  // Case B: High discount (Should have "Sale" badge)
  const dealItem = createProduct("Noise Cancelling Headphones", 300.00, 25);
  console.log("\n--- Deal Item ---");
  console.log(dealItem);
  
  // Case C: Edge case exactly 20% (Should have "Sale" badge)
  const edgeItem = createProduct("Winter Jacket", 100.00, 20);
  console.log("\n--- Edge Case Item (20%) ---");
  console.log(edgeItem);