export const SITE_URL = "https://dbrl-digital.com/";
export const CONTACT_EMAIL = "dbrl.digital@gmail.com";

/**
 * Web3Forms pristupni ključ (web3forms.com). Ključ je javni po dizajnu:
 * samo određuje na koji mejl stižu upiti. Dok je prazan, forma se ne
 * prikazuje i umesto nje stoji direktan kontakt.
 */
export const WEB3FORMS_ACCESS_KEY: string = "234e5ddc-9b1a-431e-8d2f-fb4b32b5b454";

export const CONTACT_FORM_ENDPOINT = WEB3FORMS_ACCESS_KEY
  ? "https://api.web3forms.com/submit"
  : "";

/** Opciono: popunite da bi se prikazali u footeru. */
export const CONTACT_PHONE: string = "+381 60 71 00 241";
/** Viber na istom broju; prazno = ne prikazuje se. */
export const VIBER_ENABLED = true;
export const SOCIAL_LINKS: { label: string; href: string }[] = [
  // { label: "Instagram", href: "https://instagram.com/..." },
  // { label: "Facebook", href: "https://facebook.com/..." },
];

/**
 * Podaci o firmi za politiku privatnosti (rukovalac podacima).
 * Polja koja su prazna se ne prikazuju.
 */
export const COMPANY = {
  name: "DBRL DIGITAL", // TODO: pun naziv, npr. „DBRL DIGITAL preduzetnik Ime Prezime“
  address: "", // TODO: adresa sedišta
  pib: "", // TODO
  mb: "", // TODO: matični broj
};
