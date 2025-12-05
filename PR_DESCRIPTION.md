# Auto-apply Sale Badges on High Discount Products

## Related Ticket
**KT-1**: [TEST] Auto-apply Sale Badges on high discount prices

## Summary
This PR implements automatic badge assignment for products with high discounts, enabling shoppers to quickly identify deals. The implementation adds a badge system to the product creation logic that automatically applies a "Sale" badge when products meet the 20% discount threshold.

## Requirements Addressed

### ✅ Requirement 1: Check Discount Percentage on Creation
The `createProduct` function now evaluates the discount percentage during product creation. The discount check is performed using a threshold comparison (`discount >= 20`).

**Implementation:**
- Discount validation occurs in the `createProduct` function (line 37)
- Uses a clear threshold check: `if (discount >= 20)`

### ✅ Requirement 2: Append "Sale" Badge for Discounts ≥ 20%
Products with discounts of 20% or higher automatically receive a "Sale" badge with the standard warning red color.

**Implementation:**
- Added `Badge` interface with `label` and `color` properties (lines 17-20)
- Extended `Product` interface to include `badges: Badge[]` array (line 14)
- Badge is conditionally added when discount threshold is met (lines 37-39)
- Badge uses the standard warning red color `#FF0000` as specified in ticket comments

### ✅ Requirement 3: Store Calculated Price
The final price is now properly calculated and stored in the product model with correct rounding.

**Implementation:**
- Final price calculation with proper decimal handling (lines 30-31)
- Uses `toFixed(2)` for currency precision and converts back to number
- Stored in the `finalPrice` field of the returned product object (line 47)

## Code Changes

### New Interfaces
- **`Badge`**: Defines badge structure with `label` (string) and `color` (string) properties
- **`Product`**: Extended to include `badges: Badge[]` array

### Enhanced `createProduct` Function
- Improved price calculation with proper rounding
- Added conditional badge assignment logic
- Maintains backward compatibility with existing product structure

## Testing
The implementation includes test cases covering:
- **Case A**: Low discount (10%) - No badge applied ✅
- **Case B**: High discount (25%) - "Sale" badge applied ✅
- **Case C**: Edge case (exactly 20%) - "Sale" badge applied ✅

## Notes
- The badge label currently uses "Sale" as implemented. There is a comment in the ticket suggesting "HOT DEAL" for increased urgency - this may need to be addressed in a follow-up or confirmed with stakeholders.
- Badge color uses the standard warning red (#FF0000) as specified in ticket comments.

