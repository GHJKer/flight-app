import { Flex, Button, Input } from '@chakra-ui/react'
import type { FlightSearchProps } from '../types/flightForm'
import type { LocationData } from '../types/locationsSearch'
import CitySearchCombobox from './CitySearchCombobox'

function FlightSearch({
  form,
  setForm,
  searchFlights,
  clearResponse,
}: FlightSearchProps) {
  const handleChange = (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleDepartureSelect = (city: LocationData | null) => {
    setForm((prev) => ({
      ...prev,
      originLocationCode: city?.iataCode || ''
    }));
  };

  const handleDestinationSelect = (city: LocationData | null) => {
    setForm((prev) => ({
      ...prev,
      destinationLocationCode: city?.iataCode || ''
    }));
  };

  return (
    <Flex direction="column" gap="2">
      <Flex gap="2">
        <CitySearchCombobox
          placeholder="Departure city"
          onCitySelect={handleDepartureSelect}
          value={form.originLocationCode}
        />
        <CitySearchCombobox
          placeholder="Destination city"
          onCitySelect={handleDestinationSelect}
          value={form.destinationLocationCode}
        />
        <Input
          placeholder="Departure date"
          value={form.departureDate}
          onChange={handleChange("departureDate")}
          type="date"
        />
        <Input
          placeholder="Return date"
          value={form.returnDate}
          onChange={handleChange("returnDate")}
          type="date"
        />
        <Button onClick={searchFlights}>Search</Button>
        <Button onClick={clearResponse}>Clear response</Button>
      </Flex>
    </Flex>
  );
}

export default FlightSearch;
