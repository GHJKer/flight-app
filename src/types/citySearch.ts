export interface AmadeusLocationsResponse {
  meta: {
    count: number;
    links: {
      self: string;
    };
  };
  data: Location[];
}

export interface Location {
  type: string;
  subType: "CITY" | "AIRPORT";
  name: string;
  detailedName: string;
  id: string;
  self: {
    href: string;
    methods: string[];
  };
  timeZoneOffset: string;
  iataCode: string;
  geoCode: {
    latitude: number;
    longitude: number;
  };
  address: {
    cityName: string;
    cityCode: string;
    countryName: string;
    countryCode: string;
    regionCode: string;
  };
  analytics: {
    travelers: {
      score: number;
    };
  };
}
