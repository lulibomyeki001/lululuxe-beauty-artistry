export async function handler(event) {
  try {
    if (event.httpMethod !== "POST") {
      return { statusCode: 405, body: "Method Not Allowed" };
    }

    const data = JSON.parse(event.body);

    const {
      name,
      email,
      phone,
      service,
      price,
      bookingDate,
      bookingTime
    } = data;

    const region = process.env.ZOHO_REGION;
    const orgId = process.env.ZOHO_ORG_ID;

    // 1️⃣ Get access token
    const tokenRes = await fetch(
      `https://accounts.zoho.${region}/oauth/v2/token?refresh_token=${process.env.ZOHO_REFRESH_TOKEN}&client_id=${process.env.ZOHO_CLIENT_ID}&client_secret=${process.env.ZOHO_CLIENT_SECRET}&grant_type=refresh_token`,
      { method: "POST" }
    );

    const tokenData = await tokenRes.json();

    if (!tokenData.access_token) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: "Zoho auth failed", details: tokenData })
      };
    }

    const accessToken = tokenData.access_token;

    // 2️⃣ Create contact
    const contactRes = await fetch(
      `https://www.zohoapis.${region}/invoice/v3/contacts?organization_id=${orgId}`,
      {
        method: "POST",
        headers: {
          Authorization: `Zoho-oauthtoken ${accessToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contact_name: name,
          email,
          phone
        })
      }
    );

    const contactData = await contactRes.json();

    if (!contactData.contact) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: "Contact creation failed", details: contactData })
      };
    }

    const contactId = contactData.contact.contact_id;

    // 3️⃣ Create invoice
    const invoiceRes = await fetch(
      `https://www.zohoapis.${region}/invoice/v3/invoices?organization_id=${orgId}`,
      {
        method: "POST",
        headers: {
          Authorization: `Zoho-oauthtoken ${accessToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          customer_id: contactId,
          currency_code: "ZAR",
          line_items: [
            {
              name: service,
              rate: Number(price),
              quantity: 1
            }
          ],
          notes: `Booking Details:
Service: ${service}
Date: ${bookingDate}
Time: ${bookingTime}
Phone: ${phone}`
        })
      }
    );

    const invoiceData = await invoiceRes.json();

    if (!invoiceData.invoice) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: "Invoice creation failed", details: invoiceData })
      };
    }

    const invoiceId = invoiceData.invoice.invoice_id;

    // 4️⃣ Email invoice to customer
const emailRes = await fetch(
  `https://www.zohoapis.${region}/invoice/v3/invoices/${invoiceId}/email?organization_id=${orgId}`,
  {
    method: "POST",
    headers: {
      Authorization: `Zoho-oauthtoken ${accessToken}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      to_mail_ids: [email]
    })
  }
);

const emailData = await emailRes.json();

if (emailData.code !== 0) {
  return {
    statusCode: 500,
    body: JSON.stringify({ error: "Invoice email failed", details: emailData })
  };
}

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true })
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message })
    };
  }
}