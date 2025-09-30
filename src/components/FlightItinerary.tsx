import type { Itinerary } from '../types/flightOffer'
import { Flex, Text } from '@chakra-ui/react'
import { formatDate, formatDateToHours } from '../helpers/utils.ts'
import FlightItineraryTimeLine from './FlightItineraryTimeLine.tsx'

interface Props {
    itinerary: Itinerary
}

function FlightItinerary({itinerary}: Props) {
    return (
        <Flex justifyContent="space-between" gap="2">
            <Flex gap="1" direction="column">
                <Text fontSize="lg" color="green.600">
                    {formatDateToHours(itinerary.segments[0].departure.at)}
                </Text>
                <Text fontSize="sm" color="gray.500">
                    {formatDate(itinerary.segments[0].departure.at)}
                </Text>
            </Flex>
            <Flex gap="2">
                {
                    itinerary.segments.map(segment => (
                        <FlightItineraryTimeLine key={segment.id} segment={segment} />
                    ))
                }
            </Flex>
            <Flex gap="1" direction="column">
                <Text fontSize="lg" color="green.600">
                    {formatDateToHours(itinerary.segments[itinerary.segments.length - 1].arrival.at)}
                </Text>
                <Text fontSize="sm" color="gray.500">
                    {formatDate(itinerary.segments[itinerary.segments.length - 1].arrival.at)}
                </Text>
            </Flex>
        </Flex>
    )
}

export default FlightItinerary;
