import {
  Combobox,
  Portal,
  createListCollection,
  Spinner,
} from "@chakra-ui/react";
import type { CitySearchComboboxProps, mappedCities } from "../types/locationsSearch";
import { groupBy } from "es-toolkit";
import { mapCitiesToSelect } from "../uses/citySearchMap";
import { useCitySearch } from "../hooks/useCitySearch";
import { useEffect, useState } from "react";
import useDebounce from "../helpers/debounce";

function CitySearchCombobox({
  placeholder = "Search city",
  onCitySelect,
  value,
}: CitySearchComboboxProps) {
  const { searchCities, citiesResponse, isCitiesLoading } = useCitySearch();
  const [inputValue, setInputValue] = useState("");
  const debouncedInputValue = useDebounce<string>(inputValue, 500);

  const collection = createListCollection<mappedCities>({
    items: mapCitiesToSelect(citiesResponse?.data || []),
    itemToValue: (item) => item.id,
    itemToString: (item) => item.name,
  });

  const categories = Object.entries(
    groupBy(collection.items, (item: mappedCities) => item.categoryId)
  );

  useEffect(() => {
    if (debouncedInputValue.trim().length > 0) {
      searchCities(debouncedInputValue);
    }
  }, [debouncedInputValue]);

  const handleValueChange = (details: { value: string[] }) => {
    const selectedIata = details.value[0] || null;
    onCitySelect(selectedIata);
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
              <div className="px-2 py-1 text-sm text-muted-foreground">
                Searching cities...
              </div>
            ) : categories.length > 0 ? (
              categories.map(([category, items], index) => (
                <Combobox.ItemGroup key={category + index}>
                  <Combobox.ItemGroupLabel>
                    {items[0]?.name ? `${items[0].name} | ${items[0]?.countryCode}` : "Unknown city"}
                  </Combobox.ItemGroupLabel>
                  {items.map((item) => (
                    <Combobox.Item key={item.categoryId + item.id} item={item}>
                      {item.id}
                      <Combobox.ItemIndicator />
                    </Combobox.Item>
                  ))}
                </Combobox.ItemGroup>
              ))
            ) : (
              <div className="px-2 py-1 text-sm text-muted-foreground">
                No cities found
              </div>
            )}
          </Combobox.Content>
        </Combobox.Positioner>
      </Portal>
    </Combobox.Root>
  );
}

export default CitySearchCombobox;
