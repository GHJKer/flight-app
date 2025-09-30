import './App.css'
import Header from './components/Header.tsx'
import FlightSearch from './components/FlightSearch.tsx'
import FlightOfferCard from './components/FlightOfferCard.tsx'
import { Container, Flex, Box, Text } from '@chakra-ui/react'
import { useApp } from './hooks/useApp.ts'

function App() {

  const {
    searchFlights,
    clearResponse,
    setForm,
    form,
    response,
    isLoading,
  } = useApp();

  return (
    <Container >
      <Flex direction="column" justifyContent="space-between" gap="6">
        <Header />
        <FlightSearch
          form={form}
          setForm={setForm}
          searchFlights={searchFlights}
          clearResponse={clearResponse}
        />
        {
          isLoading ? (
            <Text>Loading...</Text>
          ) : (null)
        }
        {
          response ? (
            response.data.length > 0 ? (
              <Flex direction="column" gap="4">
                {response.data.map(item => (
                  <Box key={item.id}>
                    <FlightOfferCard key={item.id} offer={item} />
                  </Box>
                ))}
              </Flex>
            ) : (
              <Text>No results yet</Text>)
          ) : (null)
        }
      </Flex>
    </Container>
  )
}

export default App
