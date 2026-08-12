export const API_URL =
	process.env.NEXT_PUBLIC_API_URL || "http://192.168.0.238:5104";
export const DEFAULT_PFP_URL = `${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_URL}/default.jpg`;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const CREATE_LISTING_FORM_ID = "create-listing-form";
