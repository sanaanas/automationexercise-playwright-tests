import { test, expect } from "@playwright/test"
test.describe.configure({ mode: 'serial' }); //crashing the email creation because more than 1 worker running at the same time

const email = `jane.${Date.now()}@example.com`;
const password = "Password";

test.beforeAll(async ({ request }) => {
    
     const createAccount = 
    {   "name": "JaneDoe", 
        "email":email, 
        "password" : password, 
        "title": "Miss", 
        "birth_date": "26", 
        "birth_month": "January", 
        "birth_year": "1990", 
        "firstname": "Jane", 
        "lastname": "Doe",
        "company": "Jane Ltd",
        "address1":"27 Street Name",
        "address2":"",
        "country": "UK",
        "zipcode": "M1 1AA",
        "state": "Lancshire",
        "city": "Manchester",
        "mobile_number": "07123456789"
     };
    const res = await request.post("https://automationexercise.com/api/createAccount", { form: createAccount });

    const resbody = await res.json();

    expect(resbody.responseCode).toBe(201);

});

test ("Verify valid user credentials", async ({request}) => 
{
    const loginDetails = { "email":email, "password" : "Password"};
    const res = await request.post("https://automationexercise.com/api/verifyLogin", { form: loginDetails });

    const resbody = await res.json()

    //false pass on status: check responseCode in the body - a status of 200 still give 400 in the body
    expect(res.status()).toBe(200);
    expect(resbody.responseCode).toBe(200);

    expect(resbody.message).toContain("User exists!")
})

test.afterAll(async ({ request }) => {
    
    const deleteAccount = await request.get("https://automationexercise.com/api/getUserDetailByEmail", {params:{email:email}});
    
    const deleteAccountBody = await deleteAccount.json();

});

test ("Missing email parameter", async ({request}) => 
{
    const loginDetails = {"password" : ""};
    const res = await request.post("https://automationexercise.com/api/verifyLogin", { form: loginDetails });

    const resbody = await res.json()

    //false pass on status: check responseCode in the body - a status of 200 still give 400 in the body
    expect(res.status()).toBe(200);
    expect(resbody.responseCode).toBe(400);

    expect(resbody.message).toContain("Bad request, email or password parameter is missing in POST request.")
})

test ("Invalid credentials", async ({request}) => 
{
    const loginDetails = { "email":"email@email.com", "password" : "Password"};
    const res = await request.post("https://automationexercise.com/api/verifyLogin", { form: loginDetails });

    const resbody = await res.json()

    //false pass on status: check responseCode in the body - a status of 200 still give 400 in the body
    expect(res.status()).toBe(200);
    expect(resbody.responseCode).toBe(404);

    expect(resbody.message).toContain("User not found!")
})