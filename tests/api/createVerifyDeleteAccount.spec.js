import { test, expect } from "@playwright/test"


test ("Create, verify and delete account", async ({request}) => 
{
    const uniqueEmail = `jane.${Date.now()}@example.com`;
    const createAccount = 
    {   "name": "JaneDoe", 
        "email":uniqueEmail, 
        "password" : "Password", 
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

    expect(res.status()).toBe(200);
    expect(resbody.responseCode).toBe(201);

    expect(resbody.message).toContain("User created!")

    const resVerify = await request.get("https://automationexercise.com/api/getUserDetailByEmail", {params:{email:uniqueEmail}});

    const resVerifyBody = await resVerify.json();

    expect(resVerify.status()).toBe(200);
    expect(resVerifyBody.responseCode).toBe(200);

    expect(resVerifyBody.user.name).toBe(createAccount.name);
    expect(resVerifyBody.user.email).toBe(createAccount.email);
    expect(resVerifyBody.user.title).toBe(createAccount.title);
    expect(resVerifyBody.user.birth_day).toBe(createAccount.birth_date);
    expect(resVerifyBody.user.birth_month).toBe(createAccount.birth_month);
    expect(resVerifyBody.user.birth_year).toBe(createAccount.birth_year);
    expect(resVerifyBody.user.first_name).toBe(createAccount.firstname);
    expect(resVerifyBody.user.last_name).toBe(createAccount.lastname);
    expect(resVerifyBody.user.company).toBe(createAccount.company);
    expect(resVerifyBody.user.address1).toBe(createAccount.address1);
    expect(resVerifyBody.user.address2).toBe(createAccount.address2);
    expect(resVerifyBody.user.country).toBe(createAccount.country);
    expect(resVerifyBody.user.zipcode).toBe(createAccount.zipcode);
    expect(resVerifyBody.user.state).toBe(createAccount.state);
    expect(resVerifyBody.user.city).toBe(createAccount.city);

    const resDelete = await request.delete("https://automationexercise.com/api/deleteAccount", {form: {email:uniqueEmail, password:"Password"}});

    const resDeleteBody = await resDelete.json();

    expect(resDelete.status()).toBe(200);
    expect(resDeleteBody.responseCode).toBe(200);

    expect(resDeleteBody.message).toContain("Account deleted!")

    const resDeletedacc = await request.get("https://automationexercise.com/api/getUserDetailByEmail", {params:{email:uniqueEmail}});

    const resDeletedaccBody = await resDeletedacc.json();

    expect(resDeletedacc.status()).toBe(200);
    expect(resDeletedaccBody.responseCode).toBe(404);
    expect(resDeletedaccBody.message).toContain("Account not found with this email, try another email!");

})