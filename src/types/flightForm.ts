
export type FlightForm = {
  originLocationCode: string;
  destinationLocationCode: string;
  departureDate: string;
  returnDate?: string;
  adults: number;
};

export type FlightSearchProps = {
  form: FlightForm;
  setForm: React.Dispatch<React.SetStateAction<FlightForm>>;
  searchFlights: () => void;
  clearResponse: () => void;
};
