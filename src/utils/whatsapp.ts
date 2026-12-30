import { SITE_CONFIG, WHATSAPP_COUNTRY_CODE, WHATSAPP_NUMBER } from "../config/site";
import type { CartItem } from "../types/saree";

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function buildWhatsAppUrl(message: string): string {
  const digitsOnly = WHATSAPP_NUMBER.replace(/\D/g, "");
  const fullNumber =
    digitsOnly.length === 10 ? `${WHATSAPP_COUNTRY_CODE}${digitsOnly}` : digitsOnly;
  return `https://wa.me/${fullNumber}?text=${encodeURIComponent(message)}`;
}

export function buildDirectWhatsAppUrl(message: string): string {
  return buildWhatsAppUrl(message);
}

export function createCategoryOrderMessage(categoryName: string): string {
  return [
    `Hello ${SITE_CONFIG.name}!`,
    ``,
    `I would like to order ${categoryName}.`,
    ``,
    `Please share the available designs, colours, prices, and delivery details.`,
    ``,
    `Thank you!`,
  ].join("\n");
}

export function createSingleSareeMessage(params: {
  name: string;
  sku?: string;
  colorName: string;
  price: number;
  quantity: number;
  length?: string;
}): string {
  const total = params.price * params.quantity;
  return [
    `Hello ${SITE_CONFIG.name}!`,
    ``,
    `I would like to order this saree.`,
    ``,
    `Saree Name: ${params.name}`,
    ...(params.sku ? [`SKU: ${params.sku}`] : []),
    `Selected Colour: ${params.colorName}`,
    ...(params.length ? [`Length: ${params.length}`] : []),
    `Price: ${formatINR(params.price)}`,
    `Quantity: ${params.quantity}`,
    `Total: ${formatINR(total)}`,
    ``,
    `Please share the ordering and delivery details.`,
    ``,
    `Thank you!`,
  ].join("\n");
}

export function createCartOrderMessage(items: CartItem[]): string {
  const grandTotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemLines = items.map((item, index) => {
    const lineTotal = item.price * item.quantity;
    return [
      `${index + 1}. ${item.name}`,
      `   Selected Colour: ${item.colorName}`,
      `   Unit Price: ${formatINR(item.price)}`,
      `   Quantity: ${item.quantity}`,
      `   Item Total: ${formatINR(lineTotal)}`,
    ].join("\n");
  });

  return [
    `Hello ${SITE_CONFIG.name}!`,
    ``,
    `I would like to place an order enquiry for the following sarees:`,
    ``,
    ...itemLines,
    ``,
    `Grand Total: ${formatINR(grandTotal)}`,
    ``,
    `Please share the ordering and delivery details.`,
    ``,
    `Thank you!`,
  ].join("\n");
}

export function createGeneralEnquiryMessage(subject?: string): string {
  return [
    `Hello ${SITE_CONFIG.name}!`,
    ``,
    subject
      ? `I have an enquiry regarding: ${subject}.`
      : `I would like assistance exploring your saree collection.`,
    ``,
    `Please share more details.`,
    ``,
    `Thank you!`,
  ].join("\n");
}
