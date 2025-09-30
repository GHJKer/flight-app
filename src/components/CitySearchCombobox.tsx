import { Combobox, HStack, VStack, Portal, Span, Spinner, useListCollection } from '@chakra-ui/react'
import type { LocationData, CitySearchComboboxProps } from '../types/locationsSearch'
import {useCitySearch} from '../hooks/useCitySearch';
import { useEffect, useState } from "react"
import useDebounce from "../helpers/debounce"
import { v4 as uuidv4 } from 'uuid';

function CitySearchCombobox({
  placeholder = "Search city",
  onCitySelect,
  value,
}: CitySearchComboboxProps) {
  const {searchCities, citiesResponse, isCitiesLoading} = useCitySearch();
  const [inputValue, setInputValue] = useState("");
  const debouncedInputValue = useDebounce<string>(inputValue, 500);

  const { collection, set } = useListCollection<LocationData>({
    initialItems: [],
    itemToString: (item) => item.name,
    itemToValue: (item) => {
      return JSON.stringify({
        name: item.name,
        country: item.address.countryCode,
        lat: item.geoCode.latitude,
        lon: item.geoCode.longitude
      });
    },
  });

  useEffect(() => {
    if (citiesResponse && citiesResponse.data) {
      set(citiesResponse.data);
    }
  }, [citiesResponse, set]);

  useEffect(() => {
    if (debouncedInputValue.trim().length > 0) {
      searchCities(debouncedInputValue)
    }
  }, [debouncedInputValue])

  const handleValueChange = (details: { value: string[] }) => {
    const selectedCity = collection.items.find(
      item => collection.stringifyItem(item) === details.value[0]
    );


    onCitySelect(selectedCity || null);
  };

  return (
    <Combobox.Root
      collection={collection}
      placeholder={placeholder}
      onInputValueChange={(e) => setInputValue(e.inputValue)}
      onValueChange={handleValueChange}
      value={value ? [value] : []}
      positioning={{ sameWidth: false, placement: "bottom-start" }}
    >
      <Combobox.Control>
        <Combobox.Input placeholder={placeholder} />
        <Combobox.IndicatorGroup>
          {isCitiesLoading && <Spinner size="xs" ml="2" />}
          <Combobox.ClearTrigger />
          <Combobox.Trigger />
        </Combobox.IndicatorGroup>
      </Combobox.Control>
      <Portal>
        <Combobox.Positioner>
          <Combobox.Content minW="sm">
            {isCitiesLoading ? (
              <HStack p="2">
                <Spinner size="xs" borderWidth="1px" />
                <Span>Searching airports...</Span>
              </HStack>
            ) : collection.items && collection.items.length > 0 ? (
              collection.items.map((city) => (
                <Combobox.Item key={uuidv4()} item={city}>
                  <VStack justify="space-between" textStyle="sm">
                    <Span fontWeight="medium" truncate>
                      {city.name}
                    </Span>
                    <ul>
                        {city.relationships ? city.relationships.map((rel) => <li key={uuidv4()}>{rel.id}</li>) : '-'}
                    </ul>
                  </VStack>
                  <Combobox.ItemIndicator />
                </Combobox.Item>
              ))
            ) : (
              <Span p="2" color="fg.muted">No cities found</Span>
            )}
          </Combobox.Content>
        </Combobox.Positioner>
      </Portal>
    </Combobox.Root>
  );
}

export default CitySearchCombobox;
