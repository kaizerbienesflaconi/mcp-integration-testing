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
    badges: Badge[];
}

interface Badge {
    label: string;
    color: string;
}

// Function to handle the creation logic
function createProduct(
    name: string,
    price: number,
    discount: number
): Product {

    // Requirement #3: Calculate the final price
    const discountAmount = price * (discount / 100);
    const finalPrice = Number((price - discountAmount).toFixed(2));

    // Initialize badges array
    const badges: Badge[] = [];

    // Requirement #1 & #2: Check discount threshold
    if (discount >= 20) {
        badges.push({ label: "HOT DEAL", color: "#FF0000" });
    }

    // Construct the final object
    return {
        id: Math.floor(Math.random() * 1000),
        name,
        originalPrice: price,
        discountPercent: discount,
        finalPrice,
        badges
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