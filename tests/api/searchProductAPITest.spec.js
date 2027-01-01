import { test, expect } from "@playwright/test"

test('Make a successful POST call and search for valid product', async ({ request }) => {

    const product = { "search_product": "jean" };
    const res = await request.post("https://automationexercise.com/api/searchProduct", { form: product });

    const resbody = await res.json()

    //false pass on status: check responseCode in the body - a status of 200 still give 400 in the body
    expect(res.status()).toBe(200);
    expect(resbody.responseCode).toBe(200);

    //Verify non-empty products
    expect(resbody.products.length).toBeGreaterThan(0);

    //Loop through the item to ensure id, name, price, brand and category are present
    for (const item of resbody.products) {
        expect(item).toHaveProperty('id');
        expect(item).toHaveProperty('name');
        expect(item).toHaveProperty('price');
        expect(item).toHaveProperty('brand');
        expect(item).toHaveProperty('category');
    }
});

test('Search product without search_product parameter returns 400', async ({ request }) => {

    const res = await request.post("https://automationexercise.com/api/searchProduct");

    const resbody = await res.json()

    //false pass on status: check responseCode in the body - a status of 200 still gives 400 in the body
    expect(res.status()).toBe(200);
    expect(resbody.responseCode).toBe(400);
    expect(resbody.message).toContain("Bad request, search_product parameter is missing in POST request");
});