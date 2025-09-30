import { Flex, Text, Heading, Box } from '@chakra-ui/react'
import type { FlightOffer } from '../types/flightOffer'
import FlightItinerary from './FlightItinerary.tsx'

interface Props {
  offer: FlightOffer;
}

function FlightOfferCard({offer}: Props) {

  return (
    <Box borderWidth="1px" p="12px" borderRadius="sm">
      <Flex direction="column" gap="4">
        <Flex direction="column" gap="1">
          <Heading size="lg">Price</Heading>
          <Flex align="baseline" gap={2}>
            <Text fontSize="sm" color="gray.500">
              base:
            </Text>
            <Text fontSize="sm" fontWeight="semibold" color="green.600">
              {offer.price.base} {offer.price.currency}
            </Text>
          </Flex>
          <Flex  align="baseline" gap={2}>
            <Text fontSize="sm" color="gray.500">
              grandTotal:
            </Text>
            <Text fontSize="sm" fontWeight="semibold" color="green.600">
              {offer.price.grandTotal} {offer.price.currency}
            </Text>
          </Flex>
          <Flex  align="baseline" gap={2}>
            <Text fontSize="sm" color="gray.500">
              total:
            </Text>
            <Text fontSize="sm" fontWeight="semibold" color="green.600">
              {offer.price.total} {offer.price.currency}
            </Text>
          </Flex>
        </Flex>
        <Flex direction="column" gap="1">
          <Heading size="lg">Itineraries</Heading>
            {offer.itineraries.map((itinerary, index) => (
              <FlightItinerary key={index} itinerary={itinerary} />
            ))}
        </Flex>
      </Flex>
    </Box>
  )
}

export default FlightOfferCard;
