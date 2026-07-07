import axios from "axios";

const ZOHO_URL =
  "https://www.zohoapis.sa/crm/v7/functions/openticket/actions/execute?auth_type=apikey&zapikey=1003.f7b4f0178a80a85a5f15bf62bb3e5ed3.c4cd33eaad0031bda252158f09344023";

export async function sendToZoho(category: string, body: any) {
  try {
    await axios.post(ZOHO_URL, {
      category,
      ...body,
    });

    console.log("Zoho webhook sent");
  } catch (error: any) {
    console.error(
      "Zoho webhook failed:",
      error.response?.data || error.message
    );
  }
}