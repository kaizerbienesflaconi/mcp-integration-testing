/**
 * commercetools Order Custom Fields Script Demo
 *
 * This script demonstrates the required API payloads for:
 * 1. Obtaining an OAuth token.
 * 2. Creating a Type Definition with custom fields for Orders:
 *    - optileRedirectUrl (String)
 *    - optileListUrl (String)
 *    - optileIntegration (String)
 * 3. Setting custom fields on an existing Order.
 *
 * NOTE: This is a simulated script using a placeholder 'apiFetch' function.
 * In a real Node.js application, you would use the official
 * @commercetools/sdk-client-v2 library or a similar HTTP client (like axios/node-fetch).
 */

// --- TYPE DEFINITIONS ---

interface AuthResponse {
    token: string;
}

interface TypeResponse {
    id: string;
    key: string;
    version: number;
}

interface AuthPayload {
    grant_type: string;
    scope: string;
}

interface LocalizedString {
    en: string;
}

interface FieldDefinition {
    name: string;
    label: LocalizedString;
    type: { name: string };
    required: boolean;
    inputHint?: string;
}

interface TypeDraft {
    key: string;
    name: LocalizedString;
    description?: LocalizedString;
    resourceTypeIds: string[];
    fieldDefinitions: FieldDefinition[];
}

interface OrderUpdateAction {
    action: string;
    name?: string;
    value?: string;
    type?: {
        key?: string;
        id?: string;
        typeId?: string;
    };
    fields?: Record<string, any>;
}

interface OrderUpdatePayload {
    version: number;
    actions: OrderUpdateAction[];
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

const TYPE_KEY: string = 'optile-order-fields';
const ORDER_ID: string = 'your-order-id'; // Replace with actual order ID

// --- SIMULATED API FETCH HELPER ---

/**
 * A placeholder function to simulate an authenticated API call to commercetools.
 * In a real app, this is where you'd handle auth token refresh and actual requests.
 */
async function apiFetch(
    url: string,
    method: string,
    token: string | null,
    payload: AuthPayload | TypeDraft | OrderUpdatePayload | null = null
): Promise<AuthResponse | TypeResponse | OrderUpdatePayload | ApiResponse> {
    console.log(`\n--- SIMULATED API CALL ---`);
    console.log(`METHOD: ${method} to ${url}`);

    // Skip auth calls for conciseness
    if (url.includes('oauth/token')) {
        console.log(`[AUTH] Successfully obtained Bearer Token (Simulated).`);
        return { token: 'simulated_access_token' };
    }
    if (url.includes('types')) {
        console.log(`[TYPE] Successfully created/found Type: ${TYPE_KEY} (Simulated).`);
        const typePayload = payload as TypeDraft;
        console.log(`[TYPE] Payload submitted:`);
        console.log(JSON.stringify(payload, null, 2));
        return { id: 'type-id-123', key: TYPE_KEY, version: 1 };
    }
    if (url.includes('orders')) {
        console.log(`[ORDER UPDATE] Submitting Order Update Payload...`);
        console.log(JSON.stringify(payload, null, 2));
        const orderPayload = payload as OrderUpdatePayload;
        console.log(`[ORDER UPDATE] Success! Order updated with version: ${orderPayload.version + 1}`);
        return orderPayload;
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
 * 2. Creates a Type Definition with custom fields for Orders.
 * This Type defines the schema for optileRedirectUrl, optileListUrl, and optileIntegration.
 */
function getTypeCreationPayload(): TypeDraft {
    return {
        key: TYPE_KEY,
        name: {
            en: 'Optile Order Fields'
        },
        description: {
            en: 'Custom fields for Optile payment integration on Orders'
        },
        resourceTypeIds: ['order'], // This Type applies to Orders
        fieldDefinitions: [
            {
                name: 'optileRedirectUrl',
                label: { en: 'Optile Redirect URL' },
                type: { name: 'String' },
                required: false,
                inputHint: 'SingleLine'
            },
            {
                name: 'optileListUrl',
                label: { en: 'Optile List URL' },
                type: { name: 'String' },
                required: false,
                inputHint: 'SingleLine'
            },
            {
                name: 'optileIntegration',
                label: { en: 'Optile Integration' },
                type: { name: 'String' },
                required: false,
                inputHint: 'SingleLine'
            }
        ]
    };
}

/**
 * 3. Sets custom fields on an existing Order.
 * @param token - The Bearer token.
 * @param orderId - The ID of the order to update.
 * @param orderVersion - The current version of the order (required for optimistic locking).
 * @param optileRedirectUrl - The Optile redirect URL value.
 * @param optileListUrl - The Optile list URL value.
 * @param optileIntegration - The Optile integration value.
 */
async function setOrderCustomFields(
    token: string,
    orderId: string,
    orderVersion: number,
    optileRedirectUrl: string,
    optileListUrl: string,
    optileIntegration: string
): Promise<void> {
    const payload: OrderUpdatePayload = {
        version: orderVersion,
        actions: [
            {
                action: 'setCustomField',
                name: 'optileRedirectUrl',
                value: optileRedirectUrl
            },
            {
                action: 'setCustomField',
                name: 'optileListUrl',
                value: optileListUrl
            },
            {
                action: 'setCustomField',
                name: 'optileIntegration',
                value: optileIntegration
            }
        ]
    };

    console.log(`\nAttempting to set custom fields on order: ${orderId}`);
    console.log(`Current order version: ${orderVersion}`);

    const url: string = `${API_URL}/orders/${orderId}`;
    await apiFetch(url, 'POST', token, payload);
}

/**
 * Alternative: Sets custom type on an order (if the order doesn't have the type yet).
 * This associates the Type with the order, allowing custom fields to be set.
 * @param token - The Bearer token.
 * @param orderId - The ID of the order to update.
 * @param orderVersion - The current version of the order.
 */
async function setOrderCustomType(
    token: string,
    orderId: string,
    orderVersion: number
): Promise<void> {
    const payload: OrderUpdatePayload = {
        version: orderVersion,
        actions: [
            {
                action: 'setCustomType',
                type: {
                    key: TYPE_KEY
                },
                fields: {} // Empty fields object - fields will be set separately
            }
        ]
    };

    console.log(`\nAttempting to set custom type on order: ${orderId}`);

    const url: string = `${API_URL}/orders/${orderId}`;
    await apiFetch(url, 'POST', token, payload);
}

// --- MAIN EXECUTION ---
async function main(): Promise<void> {
    try {
        // 1. Get Authentication Token (Simulated)
        const token: string = await getAuthToken();

        // 2. Create Type Definition with custom fields (Simulated)
        // In a real flow, you'd post getTypeCreationPayload() to the /types endpoint.
        console.log('\n=============================================');
        console.log('CREATING TYPE DEFINITION FOR ORDER CUSTOM FIELDS');
        console.log('=============================================');
        await apiFetch(`${API_URL}/types`, 'POST', token, getTypeCreationPayload());

        console.log('\n=============================================');
        console.log('SETTING CUSTOM FIELDS ON ORDER');
        console.log('=============================================');

        // DEMO: Set custom fields on an order
        // NOTE: In a real scenario, you would:
        // 1. First fetch the order to get its current version
        // 2. Optionally set the custom type if not already set
        // 3. Then set the custom field values
        
        const orderVersion: number = 1; // In real usage, fetch this from the order
        await setOrderCustomFields(
            token,
            ORDER_ID,
            orderVersion,
            'https://redirect.optile.com/example',
            'https://list.optile.com/example',
            'optile-payment-integration'
        );

        console.log('\nDemo complete. Inspect the simulated payloads above.');
        console.log('\nNOTE: In production, you must:');
        console.log('1. Fetch the order first to get its current version');
        console.log('2. Ensure the Type is created and associated with the order');
        console.log('3. Use the correct order version for optimistic locking');

    } catch (error: unknown) {
        console.error('An error occurred during the demo:', error);
    }
}

// Execute the main function
main();
