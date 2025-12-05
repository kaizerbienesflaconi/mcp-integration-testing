/**
 * commercetools Product Creation Script Demo
 *
 * This script demonstrates the required API payloads for:
 * 1. Obtaining an OAuth token.
 * 2. Creating a Product Type with a custom 'exclusive' (boolean) attribute.
 * 3. Creating a Product Draft that sets the 'exclusive' attribute to true or false.
 *
 * NOTE: This is a simulated script using a placeholder 'apiFetch' function.
 * In a real Node.js application, you would use the official
 * @commercetools/sdk-client-v2 library or a similar HTTP client (like axios/node-fetch).
 */

// --- TYPE DEFINITIONS ---

interface AuthResponse {
    token: string;
}

interface ProductTypeResponse {
    id: string;
    key: string;
}

interface AuthPayload {
    grant_type: string;
    scope: string;
}

interface LocalizedString {
    en: string;
}

interface AttributeDefinition {
    name: string;
    label: LocalizedString;
    type: { name: string };
    isRequired: boolean;
    isSearchable: boolean;
}

interface ProductTypePayload {
    key: string;
    name: string;
    description: string;
    attributes: AttributeDefinition[];
}

interface ProductAttribute {
    name: string;
    value: boolean;
}

interface ProductVariant {
    attributes: ProductAttribute[];
}

interface ProductPayload {
    key: string;
    productType: {
        key: string;
    };
    name: LocalizedString;
    slug: LocalizedString;
    masterVariant: ProductVariant;
    publish: boolean;
}

interface ApiResponse {
    success?: boolean;
    message?: string;
    [key: string]: any;
}

// --- CONFIGURATION PLACEHOLDERS ---
const PROJECT_KEY: string = 'your-project-key';
const CLIENT_ID: string = 'your-client-id';
const CLIENT_SECRET: string = 'your-client-secret';
const AUTH_URL: string = 'https://auth.europe-west1.gcp.commercetools.com/oauth/token'; // Adjust region if necessary
const API_URL: string = `https://api.europe-west1.gcp.commercetools.com/${PROJECT_KEY}`; // Adjust region if necessary

const PRODUCT_TYPE_KEY: string = 'demo-exclusive-product-type';
const EXCLUSIVE_ATTRIBUTE_NAME: string = 'exclusive';

// --- SIMULATED API FETCH HELPER ---

/**
 * A placeholder function to simulate an authenticated API call to commercetools.
 * In a real app, this is where you'd handle auth token refresh and actual requests.
 */
async function apiFetch(
    url: string,
    method: string,
    token: string | null,
    payload: AuthPayload | ProductTypePayload | ProductPayload | null = null
): Promise<AuthResponse | ProductTypeResponse | ProductPayload | ApiResponse> {
    console.log(`\n--- SIMULATED API CALL ---`);
    console.log(`METHOD: ${method} to ${url}`);

    // Skip auth and Product Type calls for conciseness, focusing on the Product payload
    if (url.includes('oauth/token')) {
        console.log(`[AUTH] Successfully obtained Bearer Token (Simulated).`);
        return { token: 'simulated_access_token' };
    }
    if (url.includes('product-types')) {
        console.log(`[PRODUCT TYPE] Successfully created/found Product Type: ${PRODUCT_TYPE_KEY} (Simulated).`);
        return { id: 'pt-id-123', key: PRODUCT_TYPE_KEY };
    }
    if (url.includes('products')) {
        console.log(`[PRODUCT DRAFT] Submitting Product Draft Payload...`);
        console.log(JSON.stringify(payload, null, 2));
        const productPayload = payload as ProductPayload;
        console.log(`[PRODUCT CREATION] Success! Product created with key: ${productPayload.key}`);
        return productPayload;
    }

    // Default return for simulation
    return { success: true, message: 'Simulated API call complete.' };
}

// --- CORE FUNCTIONS ---

/**
 * 1. Gets the OAuth token required for all subsequent API calls.
 */
async function getAuthToken(): Promise<string> {
    // Real implementation would make a POST request to AUTH_URL
    const response = await apiFetch(AUTH_URL, 'POST', null, {
        grant_type: 'client_credentials',
        scope: `manage_project:${PROJECT_KEY}`
    }) as AuthResponse;
    return response.token;
}

/**
 * 2. Ensures the Product Type with the 'exclusive' attribute exists.
 * In a real app, you'd check if it exists first.
 */
function getProductTypeCreationPayload(): ProductTypePayload {
    return {
        key: PRODUCT_TYPE_KEY,
        name: 'Demo Exclusive Products',
        description: 'Products that may have an exclusive flag.',
        attributes: [
            {
                name: EXCLUSIVE_ATTRIBUTE_NAME,
                label: { en: 'Exclusive Product' },
                type: { name: 'boolean' },
                isRequired: false,
                isSearchable: true
            }
        ]
    };
}

/**
 * 3. Creates the Product Draft, explicitly setting the 'exclusive' attribute.
 * @param token - The Bearer token.
 * @param productKey - The unique key for the new product.
 * @param isExclusive - The value for the boolean custom field.
 */
async function createProduct(token: string, productKey: string, isExclusive: boolean): Promise<void> {
    const payload: ProductPayload = {
        key: productKey,
        productType: {
            key: PRODUCT_TYPE_KEY // Reference the pre-created Product Type
        },
        name: {
            en: `Demo Product ${productKey} (${isExclusive ? 'Exclusive' : 'Standard'})`
        },
        slug: {
            en: `demo-product-${productKey.toLowerCase()}`
        },
        masterVariant: {
            attributes: [
                // THIS IS THE KEY PART: Setting the custom boolean attribute
                {
                    name: EXCLUSIVE_ATTRIBUTE_NAME,
                    value: isExclusive // The boolean value (true or false)
                }
            ]
        },
        publish: true
    };

    console.log(`\nAttempting to create product: ${productKey} with 'exclusive': ${isExclusive}`);

    const url: string = `${API_URL}/products`;
    await apiFetch(url, 'POST', token, payload);
}

// --- MAIN EXECUTION ---
async function main(): Promise<void> {
    try {
        // 1. Get Authentication Token (Simulated)
        const token: string = await getAuthToken();

        // 2. Ensure Product Type exists (Simulated creation of Product Type payload)
        // In a real flow, you'd post getProductTypeCreationPayload() to the /product-types endpoint.
        await apiFetch(`${API_URL}/product-types`, 'POST', token, getProductTypeCreationPayload());

        console.log('\n=============================================');
        console.log('STARTING PRODUCT CREATION DEMO');
        console.log('=============================================');

        // DEMO 1: Create an Exclusive Product (exclusive: true)
        await createProduct(token, 'PROD-001-EXCL', true);

        // DEMO 2: Create a Standard Product (exclusive: false)
        await createProduct(token, 'PROD-002-STD', false);

        console.log('\nDemo complete. Inspect the simulated payloads above.');

    } catch (error: unknown) {
        console.error('An error occurred during the demo:', error);
    }
}

// Execute the main function
main();