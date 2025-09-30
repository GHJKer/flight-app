import { useState } from 'react'
import { apiClient } from '../services/apiClient'
import type { FlightForm } from '../types/flightForm.ts'
import type { FlightOfferResponse } from '../types/flightOffer.ts'

export function useApp() {
    const [form, setForm] = useState<FlightForm>({
        originLocationCode: "",
        destinationLocationCode: "",
        departureDate: "",
        returnDate: "",
        adults: 1,
    });

    const [response, setRespone] = useState<FlightOfferResponse | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    async function searchFlights() {
        const params: FlightForm = {
                originLocationCode: form.originLocationCode,
                destinationLocationCode: form.destinationLocationCode,
                departureDate: form.departureDate,
                adults: form.adults,
            };

            if (form.returnDate && form.returnDate.length > 0) {
                params.returnDate = form.returnDate;
            }

            try {
                setIsLoading(true);
                const apiResponse = await apiClient.get<FlightOfferResponse>('/v2/shopping/flight-offers', {
                    params,
                });
                setRespone(apiResponse);
            } catch (error) {
                console.error('Error fetching flight offers:', error);
            } finally {
                setIsLoading(false);
            }
    }

    function clearResponse() {
            setRespone(null);
        }

    return {
        searchFlights,
        clearResponse,
        setForm,
        response,
        isLoading,
        form
    }
}
