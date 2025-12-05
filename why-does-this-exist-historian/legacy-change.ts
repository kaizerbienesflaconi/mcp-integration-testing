interface PerfumeProduct {
    id: number;
    name: string;
    category: 'floral' | 'oriental' | 'woody' | 'citrus';
    basePrice: number;
    finalPrice: number;
    isLegacy: boolean;
  }
  
  // --- 2. Core Processing Function ---
  
  /**
   * Processes a list of perfume products, applying both modern and legacy pricing rules.
   * @param products - The list of products to process.
   * @returns The updated list of products with final prices calculated.
   */
  function processLegacyChange(products: PerfumeProduct[]): PerfumeProduct[] {
    console.log('--- Starting Product Price Calculation ---');
  
    // 1. Initialize final prices (e.g., applying a standard site-wide 5% discount)
    products.forEach(p => {
      p.finalPrice = p.basePrice * 0.95;
    });
  
    // ====================================================================
    // ⛔️⛔️⛔️ LEGACY SECTION: DO NOT TOUCH ⛔️⛔️⛔️
    // This code handles the ancient 'Floral Surcharge' system which must
    // remain in place due to complex downstream tax reporting dependencies.
    // Modification will break monthly financial reconciliation reports.
    // It applies a flat 15% surcharge to all floral perfumes *after*
    // the initial site discount.
    // ====================================================================
    const LEGACY_SURCHARGE_RATE = 1.15; // +15%
    try {
      const floralPerfumes = products.filter(p => p.category === 'floral');
      if (floralPerfumes.length > 0) {
        console.log(`[LEGACY] Applying 15% surcharge to ${floralPerfumes.length} floral product(s).`);
        floralPerfumes.forEach(p => {
          p.finalPrice = p.finalPrice * LEGACY_SURCHARGE_RATE;
        });
      }
    } catch (error) {
      console.error('CRITICAL LEGACY ERROR: Floral Surcharge failed!', error);
      // Note: In a real system, we'd log this and likely halt processing.
    }
    // ====================================================================
    // ⛔️⛔️⛔️ END LEGACY SECTION ⛔️⛔️⛔️
    // ====================================================================
  
    // 3. Modern Check: Ensure final prices are within $200 limit for new products
    products.forEach(p => {
      if (!p.isLegacy && p.finalPrice > 200) {
        console.warn(`[MODERN] Capping price for new product: ${p.name}`);
        p.finalPrice = 200; // Price capping for compliance
      }
      // Round for clean display
      p.finalPrice = parseFloat(p.finalPrice.toFixed(2));
    });
  
    console.log('--- Finished Calculation ---');
    return products;
  }
  
  // --- 3. Example Usage ---
  
  const productData: PerfumeProduct[] = [
    { id: 101, name: "Midnight Rose", category: 'floral', basePrice: 150.00, finalPrice: 0, isLegacy: true }, // Legacy Floral -> gets surcharge
    { id: 102, name: "Sandalwood Dusk", category: 'woody', basePrice: 180.00, finalPrice: 0, isLegacy: true }, // Legacy Woody -> standard discount
    { id: 201, name: "Ocean Breeze", category: 'citrus', basePrice: 210.00, finalPrice: 0, isLegacy: false }, // New Product -> gets capped
    { id: 202, name: "Spicy Amber", category: 'oriental', basePrice: 90.00, finalPrice: 0, isLegacy: false }, // New Product -> standard discount
  ];
  
  const processedData = processLegacyChange(productData);
  
  console.table(processedData);
  
  productData[2].basePrice = 220.00; // Original: 210 * 0.95 = 199.50. New: 220 * 0.95 = 209.00
  const processedData2 = processLegacyChange(productData);
  console.log('\n--- Result after Capping Demo Fix ---');
  console.table(processedData2);
  
  // Expected Output Details (Final):
  // - Midnight Rose (Floral/Legacy): 150 * 0.95 * 1.15 = 164.03
  // - Sandalwood Dusk (Woody/Legacy): 180 * 0.95 = 171.00
  // - Ocean Breeze (Citrus/New): 220 * 0.95 = 209.00 -> Capped to 200.00
  // - Spicy Amber (Oriental/New): 90 * 0.95 = 85.50