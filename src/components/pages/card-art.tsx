import { SitePhoto } from "./site-photo";

export const cardArt = {
  ecom: (
    <SitePhoto
      name="ecommerce-seller-packing"
      alt="Indian online seller packing handmade products for international export"
      sizes="(max-width: 560px) 100vw, (max-width: 1020px) 50vw, 25vw"
    />
  ),
  express: (
    <SitePhoto
      name="pickup-van-loading"
      alt="Courier team loading express parcels into a pickup van"
      sizes="(max-width: 560px) 100vw, (max-width: 1020px) 50vw, 25vw"
    />
  ),
  air: (
    <SitePhoto
      name="air-freight-night-loading"
      alt="Air cargo pallets being loaded into a freighter aircraft at night"
      sizes="(max-width: 560px) 100vw, (max-width: 1020px) 50vw, 25vw"
    />
  ),
  sea: (
    <SitePhoto
      name="sea-freight-container-ship"
      alt="Container ship docked beneath red gantry cranes at a sea port"
      sizes="(max-width: 560px) 100vw, (max-width: 1020px) 50vw, 25vw"
    />
  ),
  warehouse: (
    <SitePhoto
      name="fba-pallet"
      alt="Export cartons stacked and prepared on a pallet for overseas fulfilment"
      sizes="(max-width: 560px) 100vw, (max-width: 1020px) 50vw, 25vw"
    />
  ),
  advisory: (
    <SitePhoto
      name="export-documents-stamp"
      alt="Export invoice and customs clearance paperwork being stamped"
      sizes="(max-width: 560px) 100vw, (max-width: 1020px) 50vw, 25vw"
    />
  ),
  baggage: (
    <SitePhoto
      name="baggage-student"
      alt="Packed luggage and boxes ready for international student baggage shipping"
      sizes="(max-width: 560px) 100vw, (max-width: 1020px) 50vw, 25vw"
    />
  ),
  help: (
    <SitePhoto
      name="support-agent"
      alt="M5C export desk specialist ready to advise on shipping routes"
      sizes="(max-width: 560px) 100vw, (max-width: 1020px) 50vw, 25vw"
    />
  ),
  shield: (
    <SitePhoto
      name="customs-document-check"
      alt="Customs specialist reviewing export invoices and HS codes"
      sizes="(max-width: 720px) 100vw, 33vw"
    />
  ),
  price: (
    <SitePhoto
      name="pricing-calculator"
      alt="Reviewing shipping weight and international rate calculations"
      sizes="(max-width: 720px) 100vw, 33vw"
    />
  ),
  desk: (
    <SitePhoto
      name="export-desk-team"
      alt="M5C export desk team coordinating international shipments"
      sizes="(max-width: 720px) 100vw, 33vw"
    />
  ),
} as const;

export type CardArtKey = keyof typeof cardArt;
