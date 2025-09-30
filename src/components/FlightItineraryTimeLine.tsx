import { Flex, Text } from '@chakra-ui/react'
import type { Segment } from '../types/flightOffer'
import { formatDateToHours } from '../helpers/utils'

interface Props {
    segment: Segment
}

function FlightItineraryTimeLine({segment}: Props) {

  return (
    <Flex alignItems="center" direction="column" p="12px" borderRadius="md" gap="2" bg="gray.400">
        <Text fontSize="sm" color="gray.800">
            Departs at {formatDateToHours(segment.departure.at)} from {segment.departure.iataCode}
        </Text>
        <Text fontSize="sm" color="gray.800">
            Duration: {segment.duration}
        </Text>
        <Text fontSize="sm" color="gray.800">
            Arrives at {formatDateToHours(segment.arrival.at)} at {segment.arrival.iataCode}
        </Text>
    </Flex>
  )
}

export default FlightItineraryTimeLine;
