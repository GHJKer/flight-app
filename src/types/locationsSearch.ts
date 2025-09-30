export type LocationResponse = {
  data: LocationData[];
  included: {
    airports: Record<
      string,
      {
        name: string;
        iataCode: string;
        subType: string;
      }
    >;
  };
  meta: Meta;
};

type Relationship = {
  id: string;       // например "CDG"
  type: string;     // например "Airport"
  href: string;     // ссылка на ресурс
};

export type LocationData = {
  type: "location";
  subType: "city";
  name: string;      // например "PARIS"
  iataCode: string;  // например "PAR"
  address: {
    countryCode: string;
  };
  geoCode: {
    latitude: string;
    longitude: string;
  };
  relationships: Relationship[];
};

type Meta = {
  count: string;
  links: {
    self: string;
  };
};

export interface CitySearchComboboxProps {
  placeholder?: string;
  onCitySelect: (city: LocationData | null) => void;
  value?: string;
}
